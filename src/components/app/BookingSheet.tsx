'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, ChevronRight, Tag } from 'lucide-react';
import type { Service, Screen } from '@/lib/types';
import VehicleIcon from './VehicleIcon';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { Separator } from '../ui/separator';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { useState } from 'react';
import Image from 'next/image';

const AmazonPayIcon = () => (
    <svg width="40" height="24" viewBox="0 0 49 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.993 21.922h4.153v1.89H5.72V7.16h4.273v14.762z" fill="#000"></path>
        <path d="M21.19 22.06c2.618 0 4.23-1.428 4.23-3.692 0-2.22-1.57-3.623-4.13-3.623h-2.58v7.315h2.48zm-2.48-8.834h2.41c1.55 0 2.617.773 2.617 2.11 0 1.355-1.023 2.132-2.595 2.132h-2.432v-4.242z" fill="#000"></path>
        <path d="M43.08 7.16v16.73h-3.958L34.33 9.475l.182 14.415h-4.04V7.16h3.957l4.774 14.38.18-14.38h3.655v.025z" fill="#000"></path>
        <path d="M43.08 7.16v16.73h-3.958L34.33 9.475l.182 14.415h-4.04V7.16h3.957l4.774 14.38.18-14.38h3.655v.025z" fill="#FF9900"></path>
        <path d="M43.344 23.89c.14-.3.21-.6.21-.93v-1.89h1.76v1.9c0 .8-.26 1.43-.8 1.9-.53.47-1.25.7-2.15.7-.93 0-1.68-.23-2.24-.7-.56-.47-.85-1.1-.85-1.9v-1.9h1.76v1.89c0 .33.07.63.2.89.14.27.35.4.65.4.3 0 .5-.13.62-.4z" fill="#000"></path>
        <path d="M43.344 23.89c.14-.3.21-.6.21-.93v-1.89h1.76v1.9c0 .8-.26 1.43-.8 1.9-.53.47-1.25.7-2.15.7-.93 0-1.68-.23-2.24-.7-.56-.47-.85-1.1-.85-1.9v-1.9h1.76v1.89c0 .33.07.63.2.89.14.27.35.4.65.4.3 0 .5-.13.62-.4z" fill="#FF9900"></path>
    </svg>
)

const UpiIcon = () => (
    <svg width="40" height="24" viewBox="0 0 62 21" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.775 20.354V.948h5.922c1.871 0 3.327.429 4.368 1.287 1.04 0.858 1.56 2.052 1.56 3.582 0 1.23-.332 2.274-.994 3.132-0.662 0.858-1.576 1.47-2.742 1.836v.156c1.47.312 2.613 1.002 3.429 2.07 0.816 1.068 1.224 2.418 1.224 4.05 0 1.704-.546 3.036-1.638 3.996-1.092 0.96-2.613 1.44-4.563 1.44H3.775zm3.831-10.98c1.326 0 2.28-.195 2.862-.585 0.582-0.39 0.873-1.03 0.873-1.92 0-0.874-.273-1.524-.819-1.95-.546-0.429-1.443-0.643-2.691-0.643H6.42v5.1H7.606zm.063 8.19c1.625 0 2.829-.273 3.612-.819 0.783-0.546 1.175-1.411 1.175-2.583 0-1.14-.383-1.998-1.149-2.574-0.767-0.576-1.892-0.864-3.375-0.864H6.42v6.84h1.311v-0.001zM28.098 1.04h3.64V20.4H28.1V1.04zM36.19 1.04h15.933v3.024H39.83V9.22h11.4v3.023H39.83v5.254h12.3V20.4H36.19V1.04z" fill="url(#paint0_linear_1_2)"></path>
        <path d="M28.098 1.04h3.64V20.4H28.1V1.04z" fill="url(#paint1_linear_1_2)"></path>
        <path d="M36.19 1.04h15.933v3.024H39.83V9.22h11.4v3.023H39.83v5.254h12.3V20.4H36.19V1.04z" fill="url(#paint2_linear_1_2)"></path>
        <defs>
            <linearGradient id="paint0_linear_1_2" x1="32.595" y1="10.676" x2="32.595" y2="20.4" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F58721"></stop><stop offset="1" stopColor="#FCAF19"></stop>
            </linearGradient>
            <linearGradient id="paint1_linear_1_2" x1="29.918" y1="10.72" x2="29.918" y2="20.4" gradientUnits="userSpaceOnUse">
                <stop stopColor="#254390"></stop><stop offset="1" stopColor="#0E9445"></stop>
            </linearGradient>
            <linearGradient id="paint2_linear_1_2" x1="44.156" y1="10.72" x2="44.156" y2="20.4" gradientUnits="userSpaceOnUse">
                <stop stopColor="#254390"></stop><stop offset="1" stopColor="#0E9445"></stop>
            </linearGradient>
        </defs>
    </svg>
)

const PaytmIcon = () => (
    <svg width="60" height="20" viewBox="0 0 91 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M90.87 23.366V8.625h-5.91L75.39 20.36v-11.72h-6.04V23.37h5.91L84.81 11.64v11.73h6.06z" fill="#002E6E"></path>
        <path d="M48.273 23.366h6.35c4.7 0 7.82-2.3 7.82-5.98 0-3.67-3.13-5.97-7.82-5.97h-6.35v11.95zm6.05-1.95h.3c2.72 0 4.1-1.22 4.1-4.02 0-2.8-1.38-4.02-4.1-4.02h-.3v8.04z" fill="#00B9F1"></path>
        <path d="M31.64 8.625h13.23v2.85H37.6v11.9h-5.96V8.625zM17.76 8.625h10.9v2.85h-4.94v3.13h4.42v2.84h-4.42v3.07h4.94v2.85h-10.9V8.625z" fill="#002E6E"></path>
        <path d="M.48 8.625h6.34c4.7 0 7.82 2.3 7.82 5.97s-3.13 5.97-7.82 5.97H.48V8.625zm6.05 11.9c2.72 0 4.1-1.21 4.1-4.01 0-2.8-1.38-4.02-4.1-4.02h-.3v8.03h.3z" fill="#00B9F1"></path>
    </svg>
)

type BookingSheetProps = {
  pickup: string;
  destination: string;
  selectedService: Service['id'];
  onServiceSelect: (serviceId: Service['id']) => void;
  onBack: () => void;
  onBook: (service: Service['id']) => void;
  navigateTo: (screen: Screen) => void;
};

const serviceOptions: Service[] = [
  { id: 'Bike', name: 'Bike', description: 'Quickest way to travel', eta: 5, fare: 75 },
  { id: 'Auto', name: 'Auto', description: 'Economical & spacious', eta: 7, fare: 120 },
  { id: 'Cab', name: 'Cab', description: 'Comfortable & private', eta: 8, fare: 180 },
];

const paymentMethods = [
    { id: 'cash', name: 'Cash' },
    { id: 'wallet', name: 'RIDER APP Wallet', balance: 150 },
    { id: 'gpay', name: 'GPay' },
];

const offers = [
    { code: 'RIDE50', description: 'Get 50% off up to ₹40 on your next ride.' },
    { code: 'NEWYEAR', description: 'Flat ₹25 off on all rides.' },
];

export default function BookingSheet({ pickup, destination, selectedService, onServiceSelect, onBack, onBook, navigateTo }: BookingSheetProps) {
  const [selectedPayment, setSelectedPayment] = useState('cash');
  const [appliedOffer, setAppliedOffer] = useState<string | null>(null);

  const selectedFare = serviceOptions.find(s => s.id === selectedService)?.fare;
  const paymentMethodName = paymentMethods.find(p => p.id === selectedPayment)?.name || 'Cash';

  return (
    <Sheet>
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
                                onClick={() => onServiceSelect(service.id)}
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
                           <SheetTrigger asChild>
                                <Button variant="outline" className="h-12 justify-between">
                                    <div className="flex items-center gap-2">
                                        <Image src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" width={40} height={12} alt="UPI" />
                                        <span>{paymentMethodName}</span>
                                    </div>
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </SheetTrigger>
                           <SheetTrigger asChild>
                                <Button variant="outline" className="h-12" data-sheet-trigger="offers">
                                <Tag className="mr-2 h-5 w-5" />
                                <span>{appliedOffer ? appliedOffer : 'Offers'}</span>
                                </Button>
                            </SheetTrigger>
                        </div>
                        <Button className="w-full h-14 text-lg" onClick={() => onBook(selectedService)}>
                            Book {selectedService} (₹{selectedFare})
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>

        <SheetContent side="bottom" className="rounded-t-2xl">
            <SheetHeader>
                <SheetTitle>Select a payment method</SheetTitle>
            </SheetHeader>
            <div className="py-4">
                <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment} className="space-y-3">
                    {paymentMethods.map(method => (
                        <Label key={method.id} htmlFor={method.id} className="flex items-center p-4 border rounded-md cursor-pointer has-[:checked]:border-primary has-[:checked]:ring-1 has-[:checked]:ring-primary">
                            <RadioGroupItem value={method.id} id={method.id} />
                            <span className="ml-4 font-medium">{method.name}</span>
                            {method.balance !== undefined && <span className="ml-auto text-sm text-muted-foreground">₹{method.balance}</span>}
                        </Label>
                    ))}
                </RadioGroup>
                <SheetClose asChild>
                    <Button className="w-full mt-6 h-12">Confirm</Button>
                </SheetClose>
            </div>
        </SheetContent>

        <Sheet id="offers-sheet">
             <SheetContent side="bottom" className="rounded-t-2xl">
                <SheetHeader>
                    <SheetTitle>Apply Coupon</SheetTitle>
                </SheetHeader>
                <div className="py-4 space-y-4">
                    <div className="flex gap-2">
                        <Input placeholder="Enter coupon code" className="h-12"/>
                        <Button className="h-12">Apply</Button>
                    </div>
                    <Separator/>
                    {offers.map(offer => (
                        <Card key={offer.code} className="p-4">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-bold text-primary">{offer.code}</p>
                                    <p className="text-sm text-muted-foreground">{offer.description}</p>
                                </div>
                                <SheetClose asChild>
                                    <Button variant="link" onClick={() => setAppliedOffer(offer.code)}>Apply</Button>
                                </SheetClose>
                            </div>
                        </Card>
                    ))}
                </div>
            </SheetContent>
        </Sheet>
    </Sheet>
  );
}

// Dirty hack to allow multiple sheet triggers
// This should be solved properly in a real app
if (typeof window !== 'undefined') {
    document.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        const trigger = target.closest('[data-sheet-trigger="offers"]');
        if (trigger) {
            const offersSheetTrigger = document.querySelector('#offers-sheet > button');
            if (offersSheetTrigger) {
                (offersSheetTrigger as HTMLElement).click();
            }
        }
    });
}
