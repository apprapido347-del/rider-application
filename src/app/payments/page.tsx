'use client';
import Layout from '@/components/app/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Screen } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Wallet, Tag } from 'lucide-react';

type PaymentsPageProps = {
  navigateTo: (screen: Screen) => void;
};

const upiApps = [
    { name: 'GPay', logoId: 'gpay-logo' },
    { name: 'PhonePe', logoId: 'phonepe-logo' },
    { name: 'CRED', logoId: 'cred-logo' },
];

const payLaterApps = [
    { name: 'Simpl', logoId: 'simpl-logo' },
];

export default function PaymentsPage({ navigateTo }: PaymentsPageProps) {
  const getImage = (id: string) => PlaceHolderImages.find(p => p.id === id);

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
                <Image src="https://picsum.photos/seed/amazon/40/40" alt="Amazon Pay" width={40} height={40} />
                <p className="font-semibold">Amazon Pay</p>
              </div>
              <Button variant="outline" size="sm">LINK</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
                <Image src="https://picsum.photos/seed/upi/24/24" alt="UPI" width={24} height={24} />
                <span>Pay by any UPI app</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-4">
            {upiApps.map(app => {
                const logo = getImage(app.logoId);
                return (
                    <div key={app.name} className="flex flex-col items-center justify-center p-3 border rounded-lg gap-2">
                        {logo && <Image src={logo.imageUrl} alt={app.name} width={80} height={30} style={{objectFit: "contain"}} data-ai-hint={logo.imageHint} />}
                    </div>
                )
            })}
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
            {payLaterApps.map(app => {
                const logo = getImage(app.logoId);
                return (
                    <div key={app.name} className="flex items-center justify-between p-3 rounded-lg border">
                        {logo && <Image src={logo.imageUrl} alt={app.name} width={80} height={20} style={{objectFit: "contain"}} data-ai-hint={logo.imageHint} />}
                        <Button variant="outline" size="sm">LINK</Button>
                    </div>
                )
            })}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
