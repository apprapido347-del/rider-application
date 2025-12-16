'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import type { User, Screen } from '@/lib/types';
import { ArrowLeft, Shield } from 'lucide-react';

type CaptainLoginPageProps = {
  onLoginSuccess: (user: User) => void;
  navigateTo: (screen: Screen) => void;
};

export default function CaptainLoginPage({ onLoginSuccess, navigateTo }: CaptainLoginPageProps) {
  const [step, setStep] = useState('phone'); // 'phone', 'otp'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  
  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd verify the captain's details against a database.
    // For now, we'll create a sample captain user.
    onLoginSuccess({ name: 'Captain Cool', email: 'captain@riderapp.com', phone });
  };

  const renderStep = () => {
    switch (step) {
      case 'phone':
        return (
          <form onSubmit={handlePhoneSubmit}>
            <CardHeader className="text-center">
              <CardTitle>Captain Login</CardTitle>
               <CardDescription>Enter your registered mobile number.</CardDescription>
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
                Send OTP
              </Button>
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
                Verify & Login
              </Button>
            </CardFooter>
          </form>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white">
       <header className="flex items-center p-2 h-[65px]">
        <Button variant="ghost" size="icon" onClick={() => step === 'phone' ? navigateTo('role-selection') : setStep('phone')} className="hover:bg-slate-800">
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-bold ml-4 flex items-center gap-2"><Shield /> Captain Portal</h1>
      </header>
      <div className="flex-grow flex items-center justify-center p-4">
         <Card className="w-full max-w-md border-slate-700 bg-slate-800 text-white shadow-lg">
            {renderStep()}
        </Card>
      </div>
    </div>
  );
}
