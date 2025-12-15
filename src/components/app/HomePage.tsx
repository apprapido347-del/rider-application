'use client';

import { useState } from 'react';
import Map from './Map';
import SearchSheet from './SearchSheet';
import BookingSheet from './BookingSheet';
import FindingCaptainSheet from './FindingCaptainSheet';
import RideStatusSheet from './RideStatusSheet';
import TripSummarySheet from './TripSummarySheet';
import SideMenu from './SideMenu';
import { Button } from '@/components/ui/button';
import { Menu, User } from 'lucide-react';
import type { Ride, Screen, Service, User as UserType } from '@/lib/types';
import { smartDispatchCaptainMatching } from '@/ai/flows/smart-dispatch-captain-matching';
import { useToast } from '@/hooks/use-toast';

type HomePageProps = {
  user: UserType | null;
  onRideComplete: (ride: Ride) => void;
  navigateTo: (screen: Screen) => void;
  handleLogout: () => void;
};

type Stage = 'idle' | 'searching' | 'selecting_service' | 'finding_captain' | 'in_ride' | 'trip_summary';

export default function HomePage({ user, onRideComplete, navigateTo, handleLogout }: HomePageProps) {
  const [stage, setStage] = useState<Stage>('idle');
  const [pickup, setPickup] = useState('Your Current Location');
  const [destination, setDestination] = useState('');
  const [selectedService, setSelectedService] = useState<Service['id'] | null>(null);
  const [lastRide, setLastRide] = useState<Ride | null>(null);
  const { toast } = useToast();

  const handleDestinationSelect = (pickup: string, destination: string) => {
    setPickup(pickup);
    setDestination(destination);
    setStage('selecting_service');
  };

  const handleBook = async (service: Service['id']) => {
    setSelectedService(service);
    setStage('finding_captain');

    try {
        // Dummy coordinates for Bangalore
        const riderLocation = { latitude: 12.9716, longitude: 77.5946 }; 
        const captains = [
            { captainId: 'C101', location: { latitude: 12.9720, longitude: 77.5950 }, vehicleType: service, reliabilityScore: 0.9 },
            { captainId: 'C102', location: { latitude: 12.9710, longitude: 77.5940 }, vehicleType: service, reliabilityScore: 0.85 },
            { captainId: 'C103', location: { latitude: 12.9700, longitude: 77.5960 }, vehicleType: service === 'Bike' ? 'Auto' : 'Bike', reliabilityScore: 0.92 },
        ];

        const match = await smartDispatchCaptainMatching({
            riderLocation,
            serviceType: service,
            captainsAvailable: captains.filter(c => c.vehicleType === service)
        });

        const newRide: Ride = {
            id: new Date().toISOString(),
            captain: {
                name: `Captain ${match.captainId}`,
                vehicle: 'KA-01-AB-1234',
                rating: 4.8,
                image: 'https://picsum.photos/seed/captain/100/100',
            },
            pickup,
            destination,
            fare: service === 'Bike' ? 75 : service === 'Auto' ? 120 : 180,
            service,
            date: new Date().toISOString(),
        };

        setLastRide(newRide);

        setTimeout(() => {
            setStage('in_ride');
        }, 3000);

    } catch (error) {
        console.error("Captain matching failed", error);
        toast({
            variant: "destructive",
            title: "Booking Failed",
            description: "No captains available for the selected service. Please try again.",
        });
        setStage('selecting_service');
    }
  };
  
  const handleCancelSearch = () => {
    setStage('selecting_service');
  };

  const handleRideCompletion = () => {
    if (lastRide) {
      onRideComplete(lastRide);
      setStage('trip_summary');
    }
  };
  
  const handleTripSummaryDone = () => {
    setStage('idle');
    setDestination('');
    setSelectedService(null);
    setLastRide(null);
  };
  
  const resetToIdle = () => {
    setStage('idle');
    setDestination('');
    setSelectedService(null);
  }

  return (
    <div className="h-screen w-screen relative overflow-hidden bg-background">
      <Map stage={stage} />

      {stage !== 'searching' && (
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
        <div className="absolute bottom-0 left-0 right-0 p-4">
            <Button className="w-full h-14 text-lg rounded-xl shadow-lg" onClick={() => setStage('searching')}>
                Where to?
            </Button>
        </div>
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
          onBack={() => setStage('searching')}
          onBook={handleBook}
        />
      )}
      
      {stage === 'finding_captain' && (
         <FindingCaptainSheet onCancel={handleCancelSearch} />
      )}

      {stage === 'in_ride' && lastRide && (
        <RideStatusSheet ride={lastRide} onCancel={resetToIdle} onComplete={handleRideCompletion} />
      )}

      {stage === 'trip_summary' && lastRide && (
        <TripSummarySheet ride={lastRide} onDone={handleTripSummaryDone} />
      )}
    </div>
  );
}
