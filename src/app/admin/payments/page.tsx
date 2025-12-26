'use client';
import type { User, Screen, Ride } from '@/lib/types';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, query, where, orderBy } from 'firebase/firestore';
import { useFirebase, useMemoFirebase } from '@/firebase';
import { format } from 'date-fns';

type AdminPaymentsPageProps = {
  user: User | null;
  onLogout: () => void;
  navigateTo: (screen: Screen) => void;
  currentScreen: Screen;
};

export default function AdminPaymentsPage({ user, onLogout, navigateTo, currentScreen }: AdminPaymentsPageProps) {
  const { firestore } = useFirebase();

  const paymentsQuery = useMemoFirebase(() =>
    firestore 
      ? query(
          collection(firestore, 'rides'), 
          where('status', 'in', ['ENDED', 'PAID']),
          orderBy('createdAt', 'desc')
        ) 
      : null,
    [firestore]
  );
  const { data: rides, isLoading: paymentsLoading } = useCollection<Ride>(paymentsQuery);

  const getStatusVariant = (status?: string) => {
    return status === 'PAID' ? 'default' : 'secondary';
  };
  
  const getStatusClass = (status?: string) => {
    return status === 'PAID' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800';
  };

  return (
    <AdminLayout user={user} onLogout={onLogout} navigateTo={navigateTo} currentScreen={currentScreen}>
      <div className="p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Payment Monitoring</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rider</TableHead>
                  <TableHead>Captain</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paymentsLoading && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">Loading payment data...</TableCell>
                  </TableRow>
                )}
                {rides && rides.map((ride) => (
                  <TableRow key={ride.id}>
                    <TableCell className="font-medium">{ride.riderName || 'N/A'}</TableCell>
                    <TableCell>{ride.captainName || 'N/A'}</TableCell>
                    <TableCell>{ride.paymentMethod || 'Cash'}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(ride.status)} className={getStatusClass(ride.status)}>
                        {ride.status === 'PAID' ? 'Paid' : 'Pending'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {ride.createdAt?.toDate ? format(ride.createdAt.toDate(), 'PPpp') : 'N/A'}
                    </TableCell>
                    <TableCell className="text-right font-bold">₹{ride.estimatedFare?.toFixed(2) ?? '0.00'}</TableCell>
                  </TableRow>
                ))}
                {!paymentsLoading && rides?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center h-24 text-muted-foreground">
                      No payment data found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
