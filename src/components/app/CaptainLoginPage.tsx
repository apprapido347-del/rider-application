'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { User, Screen } from '@/lib/types';
import { ArrowLeft, Shield } from 'lucide-react';
import { useFirebase } from '@/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult, User as FirebaseUser, signInAnonymously } from 'firebase/auth';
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
  
  const { auth, firestore } = useFirebase();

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
      
      const captainUser: User = { name: 'Captain Cool', email: 'captain@riderapp.com', phone };
      
      if (firestore) {
         const captainProfileRef = doc(firestore, "captainProfiles", loggedInFirebaseUser.uid);
         const captainProfileData = {
           id: loggedInFirebaseUser.uid,
           phoneNumber: `+91${phone}`,
           name: 'Captain Cool',
           vehicleType: 'Bike',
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
  
  const handleGuestLogin = async () => {
    if (!auth) return;
    setIsSubmitting(true);
    try {
      const userCredential = await signInAnonymously(auth);
      const guestUser: User = { name: 'Guest Captain', email: '', phone: '' };

      if (firestore) {
        const captainProfileRef = doc(firestore, "captainProfiles", userCredential.user.uid);
        const captainProfileData = {
          id: userCredential.user.uid,
          name: 'Guest Captain',
          vehicleType: 'Bike', // Default vehicle type for guest
        };
        setDocumentNonBlocking(captainProfileRef, captainProfileData, { merge: true });
      }

      onLoginSuccess(guestUser, userCredential.user);

    } catch (error: any) {
      console.error("Error with guest login:", error);
      toast({ variant: 'destructive', title: "Guest login failed", description: "Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };


  const renderPhoneStep = () => (
     <form onSubmit={handlePhoneSubmit}>
        <CardHeader className="relative items-center text-center pt-10">
          <Button variant="ghost" size="icon" onClick={() => navigateTo('role-selection')} className="absolute top-4 left-4">
              <ArrowLeft />
          </Button>
          <div className="p-2 border-2 border-primary rounded-full w-fit">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="pt-2">Captain Login</CardTitle>
          <CardDescription>Manage your rides and earnings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-6 pb-2">
            <p className="text-sm text-muted-foreground">Enter your registered mobile number</p>
            <div className="flex items-center gap-2">
            <div className="flex items-center justify-center p-3 h-12 w-16 border rounded-md bg-secondary">
                <span className="text-base">+91</span>
            </div>
            <Input
                id="phone"
                type="tel"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-12 text-base"
                required
                pattern="\d{10}"
                title="Please enter a 10-digit phone number"
            />
            </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 p-6">
            <Button type="submit" className="w-full h-12 text-base" disabled={phone.length !== 10 || isSubmitting}>
                {isSubmitting && step === 'phone' ? "Sending OTP..." : "Send OTP"}
            </Button>
             <div className="relative w-full flex items-center justify-center my-2">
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
            <p className="text-xs text-muted-foreground text-center px-4 pt-2">
                By continuing, you agree to our <a href="#" className="underline">Terms of Service</a> & <a href="#" className="underline">Privacy Policy</a>.
            </p>
        </CardFooter>
    </form>
  );

  const renderOtpStep = () => (
     <form onSubmit={handleOtpSubmit}>
        <CardHeader className="relative items-center text-center pt-10">
          <Button variant="ghost" size="icon" onClick={() => setStep('phone')} className="absolute top-4 left-4">
              <ArrowLeft />
          </Button>
          <CardTitle>Enter OTP</CardTitle>
          <CardDescription>A 6-digit code was sent to +91 {phone}</CardDescription>
        </CardHeader>
        <CardContent className="px-6">
            <Input
            id="otp"
            type="text"
            placeholder="_ _ _ _ _ _"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="h-14 text-center text-2xl tracking-[1em]"
            maxLength={6}
            required
            />
        </CardContent>
        <CardFooter className="p-6">
            <Button type="submit" className="w-full h-12 text-base" disabled={otp.length !== 6 || isSubmitting}>
            {isSubmitting ? "Verifying..." : "Verify & Login"}
            </Button>
        </CardFooter>
    </form>
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-secondary/30 p-4">
       <div id="recaptcha-container-captain" className="hidden"></div>
       <Card className="w-full max-w-sm shadow-2xl">
            {step === 'phone' ? renderPhoneStep() : renderOtpStep()}
        </Card>
    </div>
  );
}
