'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import type { User, Screen } from '@/lib/types';
import { ArrowLeft } from 'lucide-react';

type LoginPageProps = {
  onLoginSuccess: (user: User) => void;
  navigateTo: (screen: Screen) => void;
};

export default function LoginPage({ onLoginSuccess, navigateTo }: LoginPageProps) {
  const [step, setStep] = useState('phone'); // 'phone', 'otp', 'details'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('details');
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone) {
      onLoginSuccess({ name, email, phone });
    }
  };

  const renderStep = () => {
    switch (step) {
      case 'phone':
        return (
          <form onSubmit={handlePhoneSubmit}>
            <CardHeader className="text-center">
              <CardTitle>Get started</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center p-3 h-14 border rounded-md bg-secondary">
                  <span className="text-base">+91</span>
                </div>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter Mobile Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-14 text-lg"
                  required
                  pattern="\d{10}"
                  title="Please enter a 10-digit phone number"
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full h-14 text-lg" disabled={phone.length !== 10}>
                Next
              </Button>
              <p className="text-xs text-muted-foreground text-center px-4">
                By continuing, you agree to our <a href="#" className="underline">Terms of Service</a> & <a href="#" className="underline">Privacy Policy</a>.
              </p>
            </CardFooter>
          </form>
        );
      case 'otp':
        return (
          <form onSubmit={handleOtpSubmit}>
            <CardHeader className="text-center">
              <CardTitle>Enter OTP</CardTitle>
              <CardDescription>A 4-digit code was sent to +91 {phone}</CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                id="otp"
                type="text"
                placeholder="_ _ _ _"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="h-14 text-center text-2xl tracking-[1em]"
                maxLength={4}
                required
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full h-14 text-lg" disabled={otp.length !== 4}>
                Verify
              </Button>
            </CardFooter>
          </form>
        );
      case 'details':
        return (
          <form onSubmit={handleDetailsSubmit}>
            <CardHeader className="text-center">
              <CardTitle>Almost there!</CardTitle>
              <CardDescription>Let's get you set up.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-14"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email (Optional)</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-14"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full h-14 text-lg" disabled={!name}>
                Complete Profile
              </Button>
            </CardFooter>
          </form>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="flex items-center p-2 bg-primary h-[65px] text-primary-foreground">
        <Button variant="ghost" size="icon" onClick={() => step === 'phone' ? navigateTo('role-selection') : setStep('phone')} className="hover:bg-primary/90">
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-bold ml-4">Rider Login</h1>
      </header>
      <div className="flex-grow flex items-center justify-center p-4">
         <Card className="w-full max-w-md border-none shadow-none">
            {renderStep()}
        </Card>
      </div>
    </div>
  );
}
