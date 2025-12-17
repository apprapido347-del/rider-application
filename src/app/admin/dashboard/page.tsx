'use client';

import type { User } from '@/lib/types';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Users, Bike, Car, DollarSign, Activity } from 'lucide-react';

type AdminDashboardPageProps = {
  user: User | null;
  onLogout: () => void;
};

const kpis = [
    { title: 'Total Users', value: '1,250', icon: Users, color: 'text-blue-500' },
    { title: 'Online Captains', value: '78', icon: Bike, color: 'text-green-500' },
    { title: 'Active Rides', value: '42', icon: Car, color: 'text-yellow-500' },
    { title: 'Today\'s Revenue', value: '₹8,400', icon: DollarSign, color: 'text-purple-500' },
];

const recentRides = [
    { id: 'RIDE789', rider: 'Priya Sharma', captain: 'Anil Kumar', status: 'Completed', fare: '₹150' },
    { id: 'RIDE790', rider: 'Vikram Singh', captain: 'Sunita Devi', status: 'In Progress', fare: '₹220' },
    { id: 'RIDE791', rider: 'Neha Reddy', captain: 'Ravi Teja', status: 'Cancelled', fare: '₹0' },
];

const recentUsers = [
    { name: 'Sameer Khan', date: '2024-05-28 10:00 AM' },
    { name: 'Divya Iyer', date: '2024-05-28 09:45 AM' },
];


export default function AdminDashboardPage({ user, onLogout }: AdminDashboardPageProps) {
  return (
    <AdminLayout user={user} onLogout={onLogout}>
      <div className="p-4 md:p-8 space-y-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <Card key={kpi.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                <kpi.icon className={`h-5 w-5 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Live Map</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-md flex items-center justify-center">
                        <p className="text-muted-foreground">Map placeholder</p>
                    </div>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="text-md font-semibold mb-2">Recent Rides</h3>
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Rider</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Fare</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentRides.map(ride => (
                                    <TableRow key={ride.id}>
                                        <TableCell>{ride.rider}</TableCell>
                                        <TableCell>
                                            <Badge variant={
                                                ride.status === 'Completed' ? 'default' : ride.status === 'In Progress' ? 'secondary' : 'destructive'
                                            } className={
                                                ride.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                                                ride.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-red-100 text-red-800'
                                            }>{ride.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">{ride.fare}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                    <div>
                        <h3 className="text-md font-semibold mb-2">New Users</h3>
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead className="text-right">Join Date</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentUsers.map(user => (
                                    <TableRow key={user.name}>
                                        <TableCell>{user.name}</TableCell>
                                        <TableCell className="text-right">{user.date}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
