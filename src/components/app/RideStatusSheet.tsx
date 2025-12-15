'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Phone, MessageCircle, ShieldAlert, Star } from 'lucide-react';
import type { Ride } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type RideStatusSheetProps = {
  ride: Ride;
  onCancel: () => void;
  onComplete: () => void; // Temporary for simulation
};

export default function RideStatusSheet({ ride, onCancel, onComplete }: RideStatusSheetProps) {
    const captainPhoto = PlaceHolderImages.find(img => img.id === 'captain-photo');
    return (
        <div className="absolute bottom-0 left-0 right-0 z-10">
            <Card className="rounded-t-2xl rounded-b-none shadow-2xl">
                <CardHeader className="text-center bg-secondary/30 rounded-t-2xl">
                    <CardTitle>Captain is arriving in ~5 min</CardTitle>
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
                            {captainPhoto && <AvatarImage src={captainPhoto.imageUrl} alt="Captain" data-ai-hint={captainPhoto.imageHint} />}
                            <AvatarFallback>{ride.captain.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </div>

                    <div className="text-center p-4 bg-primary/10 rounded-lg border border-primary/20">
                        <p className="text-sm text-muted-foreground">Your verification PIN</p>
                        <p className="text-4xl font-bold tracking-widest text-primary">1234</p>
                    </div>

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

                    {/* Temporary button for simulation */}
                    <Button className="w-full" onClick={onComplete}>Simulate Ride Complete</Button>
                </CardContent>
            </Card>
        </div>
    );
}
