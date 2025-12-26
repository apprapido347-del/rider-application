
'use client';
import type { User, Screen } from '@/lib/types';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type AdminRidesPageProps = {
  user: User | null;
  onLogout: () => void;
  navigateTo: (screen: Screen) => void;
  currentScreen: Screen;
};

export default function AdminRidesPage({ user, onLogout, navigateTo, currentScreen }: AdminRidesPageProps) {
  return (
    <AdminLayout user={user} onLogout={onLogout} navigateTo={navigateTo} currentScreen={currentScreen}>
      <div className="p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Rides</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Ride history and monitoring interface will be here.</p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
