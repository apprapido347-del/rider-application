'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { LogOut, Shield, Wallet, X, CheckCircle, PhoneCall } from 'lucide-react';
import type { User } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useFirebase } from '@/firebase';
import Map from '@/components/app/Map';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"

type CaptainDashboardPageProps = {
    captain: User | null;
    onLogout: () => void;
};

// Mock data for a ride request
const mockRideRequest = {
    id: 'R12345',
    rider: 'Rahul',
    pickup: 'Koramangala 4th Block',
    destination: 'Indiranagar',
    fare: '₹120',
};

const safetyFeatures = [
    {
        icon: CheckCircle,
        title: "Share your ride",
        description: "Let your loved ones track your ride in real-time for peace of mind."
    },
    {
        icon: Shield,
        title: "Emergency SOS",
        description: "Tap the SOS button anytime during your ride to get emergency assistance."
    },
    {
        icon: PhoneCall,
        title: "24/7 Support",
        description: "Our support team is always available to help you with any issues."
    }
];


export default function CaptainDashboardPage({ captain, onLogout }: CaptainDashboardPageProps) {
    const [isOnline, setIsOnline] = useState(false);
    const [showRequest, setShowRequest] = useState(false);
    const { toast } = useToast();
    const { auth } = useFirebase();

    const handleOnlineToggle = (checked: boolean) => {
        setIsOnline(checked);
        if (checked) {
            toast({ title: "You are now online!", description: "Waiting for ride requests." });
            // Simulate receiving a request after a delay
            setTimeout(() => setShowRequest(true), 5000);
        } else {
            toast({ title: "You are now offline." });
            setShowRequest(false);
        }
    };
    
    const handleLogoutClick = () => {
      if (auth) {
        auth.signOut().then(() => {
          onLogout();
          toast({ title: "Logged out successfully" });
        }).catch((error) => {
          toast({ variant: 'destructive', title: "Logout failed", description: error.message });
        });
      }
    }
    
    const handleAccept = () => {
        toast({ title: "Ride Accepted!", description: `Picking up ${mockRideRequest.rider}.`});
        setShowRequest(false);
    };

    const handleDecline = () => {
        toast({ variant: "destructive", title: "Ride Declined" });
        setShowRequest(false);
    };

    return (
        <Sheet>
            <div className="h-screen w-screen relative overflow-hidden bg-background flex flex-col">
                <Map stage={isOnline ? 'idle' : 'searching'} />

                <header className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start">
                    <Card className="flex items-center gap-3 p-2">
                        <Avatar>
                            <AvatarFallback>{captain?.name?.charAt(0) || 'C'}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{captain?.name}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span className={`h-2 w-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                <span>{isOnline ? 'Online' : 'Offline'}</span>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-2">
                        <div className="flex items-center gap-2">
                            <Switch checked={isOnline} onCheckedChange={handleOnlineToggle} id="online-switch" />
                            <label htmlFor="online-switch" className="text-sm font-medium cursor-pointer">
                                Go Online
                            </label>
                        </div>
                    </Card>
                </header>

                {!isOnline && (
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm">
                        <Card className="text-center p-6">
                            <h2 className="text-2xl font-bold mt-4">You're Offline</h2>
                            <p className="text-slate-400">Go online to start receiving ride requests.</p>
                        </Card>
                    </div>
                )}
                

                {isOnline && showRequest && (
                    <div className="absolute inset-0 bg-black/70 z-10 flex items-end">
                        <Card className="w-full rounded-t-2xl bg-slate-800 border-slate-700 text-white">
                            <CardHeader className="text-center">
                                <CardTitle>New Ride Request!</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="text-left space-y-2">
                                    <p><span className="font-semibold">From:</span> {mockRideRequest.pickup}</p>
                                    <p><span className="font-semibold">To:</span> {mockRideRequest.destination}</p>
                                    <p className="text-center text-3xl font-bold py-2">{mockRideRequest.fare}</p>
                                </div>
                                <div className="flex gap-4">
                                    <Button className="flex-1 h-14" variant="outline" onClick={handleDecline}>Decline</Button>
                                    <Button className="flex-1 h-14 bg-green-600 hover:bg-green-700" onClick={handleAccept}>Accept</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}
                
                <footer className="absolute bottom-0 left-0 right-0 grid grid-cols-3 gap-2 p-2 bg-slate-900 border-t border-slate-700">
                    <SheetTrigger asChild>
                        <Button variant="ghost" className="flex flex-col h-auto p-2 gap-1 text-slate-400 hover:bg-slate-800 hover:text-white" id="earnings-trigger">
                            <Wallet className="h-6 w-6"/>
                            <span className="text-xs">Earnings</span>
                        </Button>
                    </SheetTrigger>
                    <SheetTrigger asChild>
                        <Button variant="ghost" className="flex flex-col h-auto p-2 gap-1 text-slate-400 hover:bg-slate-800 hover:text-white" id="safety-trigger">
                            <Shield className="h-6 w-6"/>
                            <span className="text-xs">Safety</span>
                        </Button>
                    </SheetTrigger>
                    <Button variant="ghost" className="flex flex-col h-auto p-2 gap-1 text-slate-400 hover:bg-slate-800 hover:text-white" onClick={handleLogoutClick}>
                        <LogOut className="h-6 w-6"/>
                        <span className="text-xs">Logout</span>
                    </Button>
                </footer>
            </div>
            
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  document.getElementById('earnings-trigger')?.addEventListener('click', () => {
                    document.getElementById('safety-sheet-content')?.classList.add('hidden');
                    document.getElementById('earnings-sheet-content')?.classList.remove('hidden');
                    document.querySelector('[data-radix-dialog-overlay]')?.setAttribute('data-state', 'open');
                    document.querySelector('[data-radix-dialog-content-wrapper]')?.setAttribute('data-state', 'open');
                  });
                  document.getElementById('safety-trigger')?.addEventListener('click', () => {
                    document.getElementById('earnings-sheet-content')?.classList.add('hidden');
                    document.getElementById('safety-sheet-content')?.classList.remove('hidden');
                    document.querySelector('[data-radix-dialog-overlay]')?.setAttribute('data-state', 'open');
                    document.querySelector('[data-radix-dialog-content-wrapper]')?.setAttribute('data-state', 'open');
                  });
                `,
              }}
            />

            <SheetContent side="bottom" className="rounded-t-2xl">
                <div id="earnings-sheet-content">
                    <SheetHeader>
                        <SheetTitle>Today's Earnings</SheetTitle>
                    </SheetHeader>
                    <div className="py-4">
                        <Card className="bg-primary text-primary-foreground text-center p-6">
                            <p className="text-sm">Total Earnings</p>
                            <p className="text-4xl font-bold">₹ 1,250.00</p>
                        </Card>
                        <div className="grid grid-cols-2 gap-4 mt-4 text-center">
                            <Card className="p-4">
                                <p className="text-muted-foreground">Rides</p>
                                <p className="text-2xl font-bold">12</p>
                            </Card>
                            <Card className="p-4">
                                <p className="text-muted-foreground">Hours Online</p>
                                <p className="text-2xl font-bold">8.5</p>
                            </Card>
                        </div>
                    </div>
                </div>
                 <div id="safety-sheet-content" className="hidden">
                    <SheetHeader>
                        <SheetTitle>Safety Toolkit</SheetTitle>
                    </SheetHeader>
                     <div className="p-4 space-y-4">
                        {safetyFeatures.map((feature, index) => (
                            <Card key={index}>
                                <CardContent className="flex items-start gap-4 p-4">
                                    <feature.icon className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="text-lg font-semibold">{feature.title}</h3>
                                        <p className="text-muted-foreground">{feature.description}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}