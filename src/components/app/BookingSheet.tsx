'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, ChevronDown, Tag, Wallet } from 'lucide-react';
import type { Service } from '@/lib/types';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ScrollArea } from '@/components/ui/scroll-area';

type BookingSheetProps = {
  pickup: string;
  destination: string;
  onBack: () => void;
  onBook: (service: Service['id']) => void;
};

const serviceOptions: Service[] = [
  { id: 'Bike', name: 'Bike', description: 'Quickest way to travel', eta: 5, fare: 75, image: PlaceHolderImages.find(img => img.id === 'service-bike')?.imageUrl || '' },
  { id: 'Auto', name: 'Auto', description: 'Economical & spacious', eta: 7, fare: 120, image: PlaceHolderImages.find(img => img.id === 'service-auto')?.imageUrl || ''},
  { id: 'Cab', name: 'Cab', description: 'Comfortable & private', eta: 8, fare: 180, image: PlaceHolderImages.find(img => img.id === 'service-cab')?.imageUrl || '' },
];

export default function BookingSheet({ pickup, destination, onBack, onBook }: BookingSheetProps) {
  const [selectedService, setSelectedService] = useState<Service['id']>('Bike');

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
                <ScrollArea className="h-[250px] w-full">
                    <div className="p-4 space-y-3">
                        {serviceOptions.map(service => (
                            <Card
                                key={service.id}
                                className={`flex items-center p-3 gap-4 cursor-pointer transition-all ${selectedService === service.id ? 'border-primary ring-2 ring-primary' : 'border-transparent'}`}
                                onClick={() => setSelectedService(service.id)}
                            >
                                {service.image && (
                                    <Image src={service.image} alt={service.name} width={80} height={60} className="rounded-md" data-ai-hint="vehicle ride" />
                                )}
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg">{service.name}</h3>
                                    <p className="text-sm text-muted-foreground">{service.description}, ~{service.eta} min</p>
                                </div>
                                <p className="font-bold text-lg">₹{service.fare}</p>
                            </Card>
                        ))}
                    </div>
                </ScrollArea>
                <div className="p-4 border-t space-y-4 bg-secondary/30">
                    <div className="flex justify-between gap-4">
                        <Button variant="outline" className="flex-1 h-12 bg-background">
                            <Wallet className="mr-2 h-5 w-5" />
                            <span>Cash</span>
                            <ChevronDown className="ml-auto h-4 w-4" />
                        </Button>
                        <Button variant="outline" className="flex-1 h-12 bg-background">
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
