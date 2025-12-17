'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Phone, MessageCircle, ShieldAlert, Star } from 'lucide-react';
import type { Ride } from '@/lib/types';
import { useEffect, useState } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { useFirebase } from '@/firebase';

type RideStatusSheetProps = {
  ride: Ride;
  onCancel: () => void;
};

export default function RideStatusSheet({ ride, onCancel }: RideStatusSheetProps) {
    const { firestore } = useFirebase();
    const [headerText, setHeaderText] = useState("Captain is arriving in ~5 min");
    const [pin, setPin] = useState("1234");
    
    useEffect(() => {
        if (ride.status === 'ARRIVED') {
            setHeaderText("Captain has arrived at your pickup location");
        } else if (ride.status === 'STARTED') {
            setHeaderText("You are on your way to the destination");
        } else if (ride.status === 'ACCEPTED') {
             setHeaderText("Captain is arriving in ~5 min");
        }
    }, [ride.status]);

    const handleSimulateArrival = async () => {
        if (!firestore) return;
        const rideRef = doc(firestore, 'rides', ride.id);
        await updateDoc(rideRef, { status: 'ARRIVED' });
    }

    const handleSimulateStartTrip = async () => {
         if (!firestore) return;
         const rideRef = doc(firestore, 'rides', ride.id);
         await updateDoc(rideRef, { status: 'STARTED' });
    }
    
    const handleSimulateEndTrip = async () => {
        if (!firestore) return;
        const rideRef = doc(firestore, 'rides', ride.id);
        await updateDoc(rideRef, { status: 'ENDED' });
    }

    return (
        <div className="absolute bottom-0 left-0 right-0 z-10">
            <Card className="rounded-t-2xl rounded-b-none shadow-2xl">
                <CardHeader className="text-center bg-secondary/30 rounded-t-2xl">
                    <CardTitle>{headerText}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-4">
                    <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                        <div>
                            <p className="font-bold text-lg">{ride.captain.name}</p>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Star className="w-4 h-4 text-primary fill-primary"/>
                                <span>{ride.captain.rating}</span>
                                <span className="mx-1">•</span>
                                <span>{ride.captain.vehicle}</span>
                            </div>
                        </div>
                        <Avatar className="h-16 w-16">
                            <AvatarFallback>{ride.captain.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </div>

                    {ride.status !== 'STARTED' && (
                        <div className="text-center p-4 bg-primary/10 rounded-lg border border-primary/20">
                            <p className="text-sm text-muted-foreground">Your verification PIN</p>
                            <p className="text-4xl font-bold tracking-widest text-primary">{pin}</p>
                        </div>
                    )}


                    <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline" className="h-14 text-base">
                            <Phone className="mr-2" /> Call
                        </Button>
                        <Button variant="outline" className="h-14 text-base">
                            <MessageCircle className="mr-2" /> Chat
                        </Button>
                    </div>
                    
                    <div className="flex justify-between items-center pt-2">
                        <Button variant="destructive" onClick={onCancel}>Cancel Ride</Button>
                        <Button variant="outline" className="border-accent text-accent hover:bg-accent/10">
                            <ShieldAlert className="mr-2" /> SOS
                        </Button>
                    </div>

                    {/* Temporary buttons for simulation */}
                    <div className='flex gap-2 flex-wrap'>
                     {ride.status === 'ACCEPTED' && <Button className="w-full" onClick={handleSimulateArrival}>Simulate Arrival</Button>}
                     {ride.status === 'ARRIVED' && <Button className="w-full" onClick={handleSimulateStartTrip}>Simulate Start Trip (OTP Match)</Button>}
                     {ride.status === 'STARTED' && <Button className="w-full" onClick={handleSimulateEndTrip}>Simulate End Trip</Button>}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
