'use client';

import { useState, useEffect } from 'react';
import Map from './Map';
import SearchSheet from './SearchSheet';
import BookingSheet from './BookingSheet';
import FindingCaptainSheet from './FindingCaptainSheet';
import RideStatusSheet from './RideStatusSheet';
import TripSummarySheet from './TripSummarySheet';
import SideMenu from './SideMenu';
import { Button } from '@/components/ui/button';
import { Menu, User, Crosshair } from 'lucide-react';
import type { Ride, Screen, Service, User as UserType } from '@/lib/types';
import { smartDispatchCaptainMatching } from '@/ai/flows/smart-dispatch-captain-matching';
import { useToast } from '@/hooks/use-toast';
import { useFirebase, useDoc, useMemoFirebase } from '@/firebase';
import { addDoc, collection, doc, serverTimestamp, updateDoc } from 'firebase/firestore';

type Stage = 'idle' | 'searching' | 'selecting_service' | 'finding_captain' | 'in_ride' | 'trip_summary';

export default function HomePage({ user, onRideComplete, navigateTo, handleLogout }: HomePageProps) {
  const [stage, setStage] = useState<Stage>('idle');
  const [pickup, setPickup] = useState('Your Current Location');
  const [destination, setDestination] = useState('');
  const [activeRideId, setActiveRideId] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<Service['id']>('Bike');
  const [mapCenter, setMapCenter] = useState<google.maps.LatLngLiteral | null>(null);
  
  const { toast } = useToast();
  const { firestore, user: firebaseUser } = useFirebase();

  const rideDocRef = useMemoFirebase(() => 
    firestore && activeRideId ? doc(firestore, 'rides', activeRideId) : null,
  [firestore, activeRideId]);
  
  const { data: rideData, isLoading: isRideLoading } = useDoc(rideDocRef);

  useEffect(() => {
    if (!isRideLoading && rideData) {
      switch (rideData.status) {
        case 'SEARCHING':
          setStage('finding_captain');
          break;
        case 'ACCEPTED':
        case 'ARRIVED':
        case 'STARTED':
          setStage('in_ride');
          break;
        case 'ENDED':
          setStage('trip_summary');
          break;
        case 'PAID':
        case 'CANCELLED':
          resetToIdle();
          break;
      }
    }
  }, [rideData, isRideLoading]);


  const handleDestinationSelect = (pickup: string, destination: string) => {
    setPickup(pickup);
    setDestination(destination);
    setStage('selecting_service');
  };

  const handleBook = async (service: Service['id']) => {
    if (!firestore || !firebaseUser) {
        toast({ variant: "destructive", title: "Error", description: "You must be logged in to book a ride." });
        return;
    }

    setStage('finding_captain');

    try {
        const ridePayload = {
            riderId: firebaseUser.uid,
            pickupLocation: pickup,
            dropLocation: destination,
            status: 'SEARCHING',
            service: service,
            estimatedFare: service === 'Bike' ? 75 : service === 'Auto' ? 120 : 180,
            createdAt: serverTimestamp(),
            paymentMethod: 'Cash',
        };

        const ridesCollection = collection(firestore, "rides");
        const docRef = await addDoc(ridesCollection, ridePayload);
        setActiveRideId(docRef.id);
        
        // Simulate finding and assigning a captain
        setTimeout(async () => {
            if (!firestore) return;
            const currentRideRef = doc(firestore, "rides", docRef.id);
             await updateDoc(currentRideRef, { 
                status: 'ACCEPTED',
                captainId: 'C101',
             });
        }, 5000);


    } catch (error: any) {
        console.error("Booking process failed", error);
        toast({
            variant: "destructive",
            title: "Booking Failed",
            description: error.message || "Could not create a ride request. Please try again.",
        });
        setStage('selecting_service');
    }
  };
  
  const handleCancelSearch = async () => {
     if (!firestore || !activeRideId) return;
     const rideRef = doc(firestore, 'rides', activeRideId);
     await updateDoc(rideRef, { status: 'CANCELLED' });
     resetToIdle();
  };

  const handleRideCompletion = async () => {
    if (rideData && activeRideId && firestore) {
      const finalRide: Ride = {
          id: activeRideId,
          captain: {
              name: `Captain ${rideData.captainId || 'N/A'}`,
              vehicle: 'KA-01-AB-1234',
              rating: 4.8,
              image: 'https://picsum.photos/seed/captain/100/100',
          },
          pickup: rideData.pickupLocation,
          destination: rideData.dropLocation,
          fare: rideData.estimatedFare,
          service: rideData.service,
          date: new Date().toISOString(),
      };
      onRideComplete(finalRide);

      const rideRef = doc(firestore, 'rides', activeRideId);
      await updateDoc(rideRef, { status: 'PAID' }); // Assuming payment is done
      
      resetToIdle();
    }
  };
  
  const resetToIdle = () => {
    setStage('idle');
    setDestination('');
    setActiveRideId(null);
  }

  const getRideForSheet = (): Ride | null => {
    if (!rideData) return null;
    return {
        id: activeRideId || '',
        captain: {
            name: `Captain ${rideData.captainId || 'N/A'}`,
            vehicle: 'KA-01-AB-1234',
            rating: 4.8,
            image: 'https://picsum.photos/seed/captain/100/100',
        },
        pickup: rideData.pickupLocation,
        destination: rideData.dropLocation,
        fare: rideData.estimatedFare,
        service: rideData.service,
        date: new Date().toISOString(),
        status: rideData.status,
    }
  }

  const handleCenterMap = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMapCenter({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          toast({ title: 'Location centered!' });
        },
        () => {
          toast({
            variant: 'destructive',
            title: 'Could not get location',
            description: 'Please enable location services.',
          });
        }
      );
    }
  };


  const rideForSheet = getRideForSheet();

  return (
    <div className="h-screen w-screen relative overflow-hidden bg-background">
      <Map stage={stage} activeRide={rideForSheet} selectedService={selectedService} center={mapCenter} onCenterChange={() => setMapCenter(null)}/>

      {stage !== 'searching' && stage !== 'selecting_service' && (
        <header className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center">
            <SideMenu user={user} navigateTo={navigateTo} onLogout={handleLogout}>
              <Button variant="ghost" size="icon" className="h-12 w-12 bg-card rounded-full shadow-lg">
                <Menu />
              </Button>
            </SideMenu>
            <Button variant="ghost" size="icon" className="h-12 w-12 bg-card rounded-full shadow-lg" onClick={() => navigateTo('profile')}>
                <User />
            </Button>
        </header>
      )}

      {stage === 'idle' && (
         <>
            <div className="absolute bottom-28 right-4 z-10">
                <Button variant="ghost" size="icon" className="h-14 w-14 bg-card rounded-full shadow-lg" onClick={handleCenterMap}>
                    <Crosshair className="h-7 w-7" />
                </Button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
                <Button className="w-full h-14 text-lg rounded-xl shadow-lg" onClick={() => setStage('searching')}>
                    Where to?
                </Button>
            </div>
        </>
      )}

      {stage === 'searching' && (
        <SearchSheet 
            onClose={resetToIdle} 
            onDestinationSelect={handleDestinationSelect} 
        />
      )}

      {stage === 'selecting_service' && (
        <BookingSheet
          pickup={pickup}
          destination={destination}
          selectedService={selectedService}
          onServiceSelect={setSelectedService}
          onBack={() => setStage('searching')}
          onBook={handleBook}
          navigateTo={navigateTo}
        />
      )}
      
      {stage === 'finding_captain' && (
         <FindingCaptainSheet onCancel={handleCancelSearch} />
      )}

      {stage === 'in_ride' && rideForSheet && (
        <RideStatusSheet ride={rideForSheet} onCancel={handleCancelSearch} />
      )}

      {stage === 'trip_summary' && rideForSheet && (
        <TripSummarySheet ride={rideForSheet} onDone={handleRideCompletion} />
      )}
    </div>
  );
}
