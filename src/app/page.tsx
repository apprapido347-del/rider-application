'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { FirebaseClientProvider, useUser } from '@/firebase';
import SplashScreen from '@/components/app/SplashScreen';
import RoleSelectionPage from '@/components/app/RoleSelectionPage';
import LoginPage from '@/components/app/LoginPage';
import CaptainLoginPage from '@/components/app/CaptainLoginPage';
import PermissionsPage from '@/components/app/PermissionsPage';
import HomePage from '@/components/app/HomePage';
import RideHistoryPage from '@/app/ride-history/page';
import WalletPage from '@/app/wallet/page';
import ProfilePage from '@/app/profile/page';
import HelpPage from '@/app/help/page';
import SafetyPage from '@/app/safety/page';
import ReferPage from '@/app/refer/page';
import MyRewardsPage from '@/app/rewards/page';
import PowerPassPage from '@/app/power-pass/page';
import RiderAppCoinsPage from '@/app/coins/page';
import NotificationsPage from '@/app/notifications/page';
import PaymentsPage from '@/app/payments/page';
import ClaimsPage from '@/app/claims/page';
import SettingsPage from '@/app/settings/page';
import MyRatingPage from '@/app/my-rating/page';

import type { User, Ride, Screen } from '@/lib/types';
import type { User as FirebaseUser } from 'firebase/auth';


function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [appUser, setAppUser] = useState<User | null>(null);
  const [rideHistory, setRideHistory] = useState<Ride[]>([]);

  const { user: firebaseUser, isUserLoading } = useUser();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentScreen === 'splash') {
        if (isUserLoading) {
          // Stay on splash while checking auth
          return;
        }
        if (firebaseUser) {
           // If user is logged in via Firebase, try to load app user data
           let storedUser = null;
           if(typeof window !== "undefined") {
              try {
                storedUser = localStorage.getItem('rider-app-user');
              } catch(e) { console.error(e) }
           }
           if (storedUser) {
             setAppUser(JSON.parse(storedUser));
             setCurrentScreen('home');
           } else {
             // This case might happen if local storage is cleared but Firebase session persists
             setCurrentScreen('login'); 
           }
        } else {
          setCurrentScreen('role-selection');
        }
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [currentScreen, firebaseUser, isUserLoading]);
  
  useEffect(() => {
    if (firebaseUser && !appUser) {
       // If we have a firebase user but no app user profile,
       // it means they've just completed OTP and need to enter details.
       if(currentScreen === 'otp-verified') {
         setCurrentScreen('details');
       }
    }
  }, [firebaseUser, appUser, currentScreen]);


  const handleRoleSelection = useCallback((role: 'rider' | 'captain' | 'admin') => {
    if (role === 'captain') {
      setCurrentScreen('captain-login');
    } else {
      setCurrentScreen('login');
    }
  }, []);

  const handleOtpVerified = () => {
    setCurrentScreen('otp-verified');
  }

  const handleLoginSuccess = useCallback((loggedInUser: User, firebaseUser: FirebaseUser) => {
    setAppUser(loggedInUser);
     if (typeof window !== "undefined") {
        try {
          localStorage.setItem('rider-app-user', JSON.stringify(loggedInUser));
        } catch (e) {
          console.error("Failed to write to localStorage", e);
        }
     }
    setCurrentScreen('permissions');
  }, []);

  const handlePermissionsGranted = useCallback(() => {
    setCurrentScreen('home');
  }, []);

  const handleRideComplete = useCallback((ride: Ride) => {
    const newHistory = [ride, ...rideHistory];
    setRideHistory(newHistory);
     if (typeof window !== "undefined") {
        try {
          localStorage.setItem('rider-app-ride-history', JSON.stringify(newHistory));
        } catch (e) {
          console.error("Failed to write to localStorage", e);
        }
     }
  }, [rideHistory]);
  
  const handleLogout = useCallback(() => {
    // Firebase logout will be handled by the Settings page directly.
    // The onAuthStateChanged listener will then clear the user state.
    if (typeof window !== "undefined") {
        try {
          localStorage.removeItem('rider-app-user');
          localStorage.removeItem('rider-app-ride-history');
        } catch (e) {
          console.error("Failed to remove from localStorage", e);
        }
    }
    setAppUser(null);
    setRideHistory([]);
    setCurrentScreen('login');
  }, []);

  const handleUserUpdate = useCallback((updatedUser: User) => {
    setAppUser(updatedUser);
    if (typeof window !== "undefined") {
        try {
          localStorage.setItem('rider-app-user', JSON.stringify(updatedUser));
        } catch (e) {
          console.error("Failed to write to localStorage", e);
        }
    }
  }, []);

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };
  
  const renderScreen = () => {
    if (isUserLoading || currentScreen === 'splash') {
      return <SplashScreen />;
    }

    switch (currentScreen) {
      case 'role-selection':
        return <RoleSelectionPage onRoleSelect={handleRoleSelection} />;
      case 'login':
        return <LoginPage onOtpVerified={handleOtpVerified} navigateTo={navigateTo} onLoginSuccess={handleLoginSuccess} />;
      case 'captain-login':
        return <CaptainLoginPage onLoginSuccess={handleLoginSuccess} navigateTo={navigateTo} />;
      case 'permissions':
        return <PermissionsPage onPermissionsGranted={handlePermissionsGranted} />;
      case 'home':
        return <HomePage user={appUser} onRideComplete={handleRideComplete} navigateTo={navigateTo} handleLogout={handleLogout} />;
      case 'ride-history':
        return <RideHistoryPage navigateTo={navigateTo} rides={rideHistory} />;
      case 'wallet':
        return <WalletPage navigateTo={navigateTo} />;
      case 'profile':
        return <ProfilePage user={appUser} navigateTo={navigateTo} onUserUpdate={handleUserUpdate} onLogout={handleLogout}/>;
      case 'help':
        return <HelpPage navigateTo={navigateTo} />;
      case 'safety':
        return <SafetyPage navigateTo={navigateTo} />;
      case 'refer':
        return <ReferPage navigateTo={navigateTo} />;
      case 'rewards':
        return <MyRewardsPage navigateTo={navigateTo} />;
      case 'power-pass':
        return <PowerPassPage navigateTo={navigateTo} />;
      case 'coins':
        return <RiderAppCoinsPage navigateTo={navigateTo} />;
      case 'notifications':
        return <NotificationsPage navigateTo={navigateTo} />;
      case 'payments':
        return <PaymentsPage navigateTo={navigateTo} />;
      case 'claims':
        return <ClaimsPage navigateTo={navigateTo} />;
      case 'settings':
        return <SettingsPage navigateTo={navigateTo} onLogout={handleLogout} />;
      case 'my-rating':
        return <MyRatingPage navigateTo={navigateTo} />;
      default:
         if (firebaseUser) {
          return <HomePage user={appUser} onRideComplete={handleRideComplete} navigateTo={navigateTo} handleLogout={handleLogout} />;
        }
        return <RoleSelectionPage onRoleSelect={handleRoleSelection} />;
    }
  };

  return <div className="font-body">{renderScreen()}</div>;
}


export default function AppController() {
  return (
    <FirebaseClientProvider>
      <App />
    </FirebaseClientProvider>
  );
}
