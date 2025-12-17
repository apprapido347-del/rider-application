'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, ChevronDown, Tag, Wallet } from 'lucide-react';
import type { Service, Screen } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import VehicleIcon from './VehicleIcon';

type BookingSheetProps = {
  pickup: string;
  destination: string;
  onBack: () => void;
  onBook: (service: Service['id']) => void;
  navigateTo: (screen: Screen) => void;
};

const serviceOptions: Service[] = [
  { id: 'Bike', name: 'Bike', description: 'Quickest way to travel', eta: 5, fare: 75 },
  { id: 'Auto', name: 'Auto', description: 'Economical & spacious', eta: 7, fare: 120 },
  { id: 'Cab', name: 'Cab', description: 'Comfortable & private', eta: 8, fare: 180 },
];

export default function BookingSheet({ pickup, destination, onBack, onBook, navigateTo }: BookingSheetProps) {
  const [selectedService, setSelectedService] = useState<Service['id']>('Bike');
  
  const selectedFare = serviceOptions.find(s => s.id === selectedService)?.fare;

  return (
    <div className="absolute bottom-0 left-0 right-0 z-10">
        <Card className="rounded-t-2xl rounded-b-none shadow-2xl">
            <header className="flex items-center justify-between p-4 border-b">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 ring-2 ring-green-500/30"></div>
                        <p className="font-medium text-sm">{pickup}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500 ring-2 ring-red-500/30"></div>
                        <p className="font-medium text-sm">{destination}</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" onClick={onBack}>
                    <ArrowLeft />
                </Button>
            </header>
            <CardContent className="p-0">
                <div className="p-4 space-y-3">
                    {serviceOptions.map(service => (
                        <Card
                            key={service.id}
                            className={`flex items-center p-3 gap-4 cursor-pointer transition-all ${selectedService === service.id ? 'border-primary ring-2 ring-primary/50' : 'border'}`}
                            onClick={() => setSelectedService(service.id)}
                        >
                            <VehicleIcon service={service.id} className="h-10 w-10 p-1" />
                            <div className="flex-1">
                                <h3 className="font-bold text-lg">{service.name}</h3>
                                <p className="text-sm text-muted-foreground">{service.description}, ~{service.eta} min</p>
                            </div>
                            <p className="font-bold text-lg">₹{service.fare}</p>
                        </Card>
                    ))}
                </div>
                <div className="p-4 border-t space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        <Button variant="outline" className="h-12 justify-between" onClick={() => navigateTo('payments')}>
                            <div className="flex items-center gap-2">
                                <Wallet className="h-5 w-5 text-muted-foreground" />
                                <span>Cash</span>
                            </div>
                            <ChevronDown className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" className="h-12" onClick={() => navigateTo('rewards')}>
                           <Tag className="mr-2 h-5 w-5" />
                           <span>Offers</span>
                        </Button>
                    </div>
                    <Button className="w-full h-14 text-lg" onClick={() => onBook(selectedService)}>
                        Book {selectedService}
                    </Button>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
