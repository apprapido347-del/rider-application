'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bell, LogOut, Shield, Wallet } from 'lucide-react';
import type { User } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useFirebase } from '@/firebase';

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
        <div className="min-h-screen bg-slate-900 text-white flex flex-col">
            <header className="flex items-center justify-between p-4 border-b border-slate-700">
                <div className="flex items-center gap-3">
                    <Avatar>
                        <AvatarFallback>{captain?.name?.charAt(0) || 'C'}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">{captain?.name}</p>
                        <div className="flex items-center gap-2 text-sm">
                            <span className={`h-2 w-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></span>
                            <span>{isOnline ? 'Online' : 'Offline'}</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Switch checked={isOnline} onCheckedChange={handleOnlineToggle} id="online-switch" />
                    <label htmlFor="online-switch" className="text-sm font-medium cursor-pointer">
                        Go Online
                    </label>
                </div>
            </header>

            <main className="flex-1 p-4 flex flex-col items-center justify-center text-center">
                {isOnline ? (
                    <div>
                        <Bell className="h-16 w-16 mx-auto text-slate-500" />
                        <h2 className="text-2xl font-bold mt-4">You're Online</h2>
                        <p className="text-slate-400">Waiting for rides...</p>
                    </div>
                ) : (
                    <div>
                        <Bell className="h-16 w-16 mx-auto text-slate-600" />
                        <h2 className="text-2xl font-bold mt-4">You're Offline</h2>
                        <p className="text-slate-400">Go online to start receiving ride requests.</p>
                    </div>
                )}
            </main>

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
            
            <footer className="grid grid-cols-3 gap-2 p-2 border-t border-slate-700 sticky bottom-0 bg-slate-900">
                <Button variant="ghost" className="flex flex-col h-auto p-2 gap-1 text-slate-400 hover:bg-slate-800 hover:text-white">
                    <Wallet className="h-6 w-6"/>
                    <span className="text-xs">Earnings</span>
                </Button>
                <Button variant="ghost" className="flex flex-col h-auto p-2 gap-1 text-slate-400 hover:bg-slate-800 hover:text-white">
                    <Shield className="h-6 w-6"/>
                    <span className="text-xs">Safety</span>
                </Button>
                <Button variant="ghost" className="flex flex-col h-auto p-2 gap-1 text-slate-400 hover:bg-slate-800 hover:text-white" onClick={handleLogoutClick}>
                    <LogOut className="h-6 w-6"/>
                    <span className="text-xs">Logout</span>
                </Button>
            </footer>
        </div>
    );
}
