'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import type { User } from '@/lib/types';
import { Separator } from '../ui/separator';
import { Chrome, Facebook } from 'lucide-react';

type LoginPageProps = {
  onLoginSuccess: (user: User) => void;
};

export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [step, setStep] = useState('phone'); // 'phone', 'otp', 'details'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending OTP
    setStep('otp');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate OTP verification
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
            <CardHeader>
              <CardTitle>Enter your mobile number</CardTitle>
              <CardDescription>We will send you a confirmation code</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-foreground">+91</span>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pl-12 h-14 text-lg"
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
              <div className="flex items-center w-full">
                <Separator className="flex-1" />
                <span className="px-4 text-muted-foreground text-sm">or</span>
                <Separator className="flex-1" />
              </div>
              <div className="flex gap-4 w-full">
                <Button variant="outline" className="w-full h-14 text-lg">
                    <Chrome className="mr-2 h-5 w-5"/> Google
                </Button>
                <Button variant="outline" className="w-full h-14 text-lg">
                    <Facebook className="mr-2 h-5 w-5"/> Facebook
                </Button>
              </div>
            </CardFooter>
          </form>
        );
      case 'otp':
        return (
          <form onSubmit={handleOtpSubmit}>
            <CardHeader>
              <CardTitle>Enter OTP</CardTitle>
              <CardDescription>A 4-digit code was sent to {phone}</CardDescription>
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
            <CardHeader>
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
    <div className="min-h-screen flex flex-col justify-end bg-background">
      <div className="flex-grow flex items-center justify-center">
         {/* Placeholder for a larger logo or illustration if desired */}
      </div>
      <Card className="rounded-t-2xl rounded-b-none border-none shadow-2xl">
        {renderStep()}
      </Card>
    </div>
  );
}
