'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ArrowLeft, LayoutDashboard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Screen } from '@/lib/types';
import { signInAnonymously, signInWithEmailAndPassword } from 'firebase/auth';
import { useFirebase } from '@/firebase';

type AdminLoginPageProps = {
  navigateTo: (screen: Screen) => void;
};

export default function AdminLoginPage({ navigateTo }: AdminLoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { auth } = useFirebase();

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) {
      toast({ variant: 'destructive', title: "Error", description: "Authentication service not available." });
      return;
    }
    setIsSubmitting(true);
    try {
      // In a real app, you would check if the user is in the 'admins' collection in Firestore.
      await signInWithEmailAndPassword(auth, email, password);
      
      toast({
        title: "Login Successful",
        description: "Redirecting to the admin dashboard...",
      });
      // This is where you would navigate to the admin dashboard
      // navigateTo('admin-dashboard');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: "Invalid credentials. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGuestLogin = async () => {
    if (!auth) {
      toast({ variant: 'destructive', title: "Error", description: "Authentication service not available." });
      return;
    }
    setIsSubmitting(true);
    try {
      await signInAnonymously(auth);
      toast({
        title: "Guest Login Successful",
        description: "Redirecting to the admin dashboard...",
      });
       // navigateTo('admin-dashboard');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Guest Login Failed',
        description: "Could not log in as guest. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-secondary/30 p-4">
      <Card className="w-full max-w-sm shadow-2xl">
        <form onSubmit={handleAdminLogin}>
          <CardHeader className="relative items-center text-center pt-10">
            <Button variant="ghost" size="icon" onClick={() => navigateTo('role-selection')} className="absolute top-4 left-4">
                <ArrowLeft />
            </Button>
            <div className="p-3 bg-primary/10 rounded-full w-fit">
              <LayoutDashboard className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="pt-2">Admin Login</CardTitle>
            <CardDescription>Access the management dashboard</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 px-6 pb-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 p-6">
            <Button type="submit" className="w-full h-12 text-base" disabled={isSubmitting}>
              {isSubmitting ? 'Logging in...' : 'Login'}
            </Button>
            <div className="relative w-full flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or</span>
              </div>
            </div>
            <Button variant="outline" className="w-full h-12 text-base" onClick={handleGuestLogin} disabled={isSubmitting}>
              {isSubmitting ? "Logging in..." : "Continue as Guest"}
            </Button>
            <Button variant="link" className="text-sm">
              Forgot Password?
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
