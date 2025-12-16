'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import type { User, Screen } from '@/lib/types';
import { ArrowLeft, Shield } from 'lucide-react';
import { useFirebase } from '@/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult, User as FirebaseUser } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { doc } from 'firebase/firestore';


declare global {
  interface Window {
    recaptchaVerifier: RecaptchaVerifier;
    confirmationResult: ConfirmationResult;
  }
}

type CaptainLoginPageProps = {
  onLoginSuccess: (user: User, firebaseUser: FirebaseUser) => void;
  navigateTo: (screen: Screen) => void;
};

export default function CaptainLoginPage({ onLoginSuccess, navigateTo }: CaptainLoginPageProps) {
  const [step, setStep] = useState('phone'); // 'phone', 'otp'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const { auth, firestore, user: firebaseUser } = useFirebase();

   useEffect(() => {
    if (!auth) return;
    // It's possible the container is not visible on this page, handle that.
    let container = document.getElementById('recaptcha-container-captain');
    if (!container) {
      container = document.createElement('div');
      container.id = 'recaptcha-container-captain';
      document.body.appendChild(container);
    }
    
    window.recaptchaVerifier = new RecaptchaVerifier(auth, container, {
      'size': 'invisible',
      'callback': (response: any) => {
        // reCAPTCHA solved, allow signInWithPhoneNumber.
      }
    });

    return () => {
      window.recaptchaVerifier.clear();
      if(container && container.parentElement === document.body) {
        document.body.removeChild(container);
      }
    };
  }, [auth]);

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setIsSubmitting(true);
    try {
      const fullPhoneNumber = `+91${phone}`;
      const confirmationResult = await signInWithPhoneNumber(auth, fullPhoneNumber, window.recaptchaVerifier);
      window.confirmationResult = confirmationResult;
      setStep('otp');
      toast({ title: "OTP Sent", description: "Check your phone for the verification code." });
    } catch (error: any) {
      console.error("Error sending OTP:", error);
      toast({ variant: 'destructive', title: "Failed to send OTP", description: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const result = await window.confirmationResult.confirm(otp);
      const loggedInFirebaseUser = result.user;
      
      // In a real app, you'd verify the captain's details against a database.
      // For now, we'll create a sample captain user.
      const captainUser: User = { name: 'Captain Cool', email: 'captain@riderapp.com', phone };
      
      if (firestore) {
         const captainProfileRef = doc(firestore, "captainProfiles", loggedInFirebaseUser.uid);
         const captainProfileData = {
           id: loggedInFirebaseUser.uid,
           phoneNumber: `+91${phone}`,
           name: 'Captain Cool',
           vehicleType: 'Bike', // default for now
         };
         setDocumentNonBlocking(captainProfileRef, captainProfileData, { merge: true });
      }

      onLoginSuccess(captainUser, loggedInFirebaseUser);

    } catch (error: any) {
      console.error("Error verifying OTP:", error);
      toast({ variant: 'destructive', title: "Invalid OTP", description: "Please check the code and try again." });
    } finally {
      setIsSubmitting(false);
    }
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
                <div className="flex items-center justify-center p-3 h-14 border rounded-md bg-slate-700 text-white">
                  <span className="text-base">+91</span>
                </div>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter Mobile Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-14 text-lg bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  required
                  pattern="\d{10}"
                  title="Please enter a 10-digit phone number"
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full h-14 text-lg" disabled={phone.length !== 10 || isSubmitting}>
                {isSubmitting ? "Sending OTP..." : "Send OTP"}
              </Button>
            </CardFooter>
          </form>
        );
      case 'otp':
        return (
          <form onSubmit={handleOtpSubmit}>
            <CardHeader className="text-center">
              <CardTitle>Enter OTP</CardTitle>
              <CardDescription>A 6-digit code was sent to +91 {phone}</CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                id="otp"
                type="text"
                placeholder="_ _ _ _ _ _"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="h-14 text-center text-2xl tracking-[1em] bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                maxLength={6}
                required
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full h-14 text-lg" disabled={otp.length !== 6 || isSubmitting}>
                {isSubmitting ? "Verifying..." : "Verify & Login"}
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
       <div id="recaptcha-container-captain" className="hidden"></div>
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
