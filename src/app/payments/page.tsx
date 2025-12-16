'use client';
import Layout from '@/components/app/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Screen } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Wallet, Tag, CreditCard, Landmark, Smartphone } from 'lucide-react';


type PaymentsPageProps = {
  navigateTo: (screen: Screen) => void;
};

const upiApps = [
    { name: 'GPay', icon: Smartphone },
    { name: 'PhonePe', icon: Smartphone },
    { name: 'Paytm', icon: Smartphone },
];


export default function PaymentsPage({ navigateTo }: PaymentsPageProps) {

  return (
    <Layout title="Payments" navigateTo={navigateTo}>
      <div className="p-4 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Wallet className="h-6 w-6 text-primary" />
              <span>Wallets</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg border">
              <div>
                <p className="font-semibold">RIDER APP Wallet</p>
                <p className="text-sm text-destructive">Low balance: ₹25.50</p>
              </div>
              <Button size="sm" onClick={() => navigateTo('wallet')}>Add Money</Button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center gap-3">
                <Smartphone className="h-6 w-6"/>
                <p className="font-semibold">Paytm Wallet</p>
              </div>
              <Button variant="outline" size="sm">LINK</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
                <Landmark className="h-6 w-6 text-primary" />
                <span>Pay by any UPI app</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-4">
            {upiApps.map(app => {
                return (
                    <div key={app.name} className="flex flex-col items-center justify-center p-3 border rounded-lg gap-2 cursor-pointer hover:bg-secondary">
                        <app.icon className="h-8 w-8" />
                    </div>
                )
            })}
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <CreditCard className="h-6 w-6 text-primary" />
              <span>Cards</span>
            </CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            <div className="flex items-center justify-between p-3 rounded-lg border">
                <p className="font-semibold">**** **** **** 1234</p>
                <p className="text-sm text-muted-foreground">VISA</p>
             </div>
             <Button variant="outline" className='w-full'>Add Debit/Credit Card</Button>
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Tag className="h-6 w-6 text-primary" />
              <span>Pay Later</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center justify-between p-3 rounded-lg border">
                <p className="font-semibold">Pay at drop</p>
                <p className="text-sm text-muted-foreground">Cash</p>
             </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
