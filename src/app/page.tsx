'use client';
import React, { useState, useEffect, useCallback } from 'react';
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


export default function AppController() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [user, setUser] = useState<User | null>(null);
  const [rideHistory, setRideHistory] = useState<Ride[]>([]);

  useEffect(() => {
    let storedUser = null;
    let storedHistory = null;
    if (typeof window !== "undefined") {
      try {
        storedUser = localStorage.getItem('rider-app-user');
        storedHistory = localStorage.getItem('rider-app-ride-history');
      } catch (e) {
        console.error("Failed to access localStorage", e);
      }
    }

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    if (storedHistory) {
      setRideHistory(JSON.parse(storedHistory));
    }

    const timer = setTimeout(() => {
      if (currentScreen === 'splash') {
        setCurrentScreen(storedUser ? 'home' : 'role-selection');
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleRoleSelection = useCallback((role: 'rider' | 'captain' | 'admin') => {
    if (role === 'captain') {
      setCurrentScreen('captain-login');
    } else {
      // Rider and Admin go to the same login for now
      setCurrentScreen('login');
    }
  }, []);

  const handleLoginSuccess = useCallback((loggedInUser: User) => {
    setUser(loggedInUser);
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
    if (typeof window !== "undefined") {
        try {
          localStorage.removeItem('rider-app-user');
          localStorage.removeItem('rider-app-ride-history');
        } catch (e) {
          console.error("Failed to remove from localStorage", e);
        }
    }
    setUser(null);
    setRideHistory([]);
    setCurrentScreen('login');
  }, []);

  const handleUserUpdate = useCallback((updatedUser: User) => {
    setUser(updatedUser);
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
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'role-selection':
        return <RoleSelectionPage onRoleSelect={handleRoleSelection} />;
      case 'login':
        return <LoginPage onLoginSuccess={handleLoginSuccess} navigateTo={navigateTo} />;
      case 'captain-login':
        return <CaptainLoginPage onLoginSuccess={handleLoginSuccess} navigateTo={navigateTo} />;
      case 'permissions':
        return <PermissionsPage onPermissionsGranted={handlePermissionsGranted} />;
      case 'home':
        return <HomePage user={user} onRideComplete={handleRideComplete} navigateTo={navigateTo} handleLogout={handleLogout} />;
      case 'ride-history':
        return <RideHistoryPage navigateTo={navigateTo} rides={rideHistory} />;
      case 'wallet':
        return <WalletPage navigateTo={navigateTo} />;
      case 'profile':
        return <ProfilePage user={user} navigateTo={navigateTo} onUserUpdate={handleUserUpdate} onLogout={onLogout}/>;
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
        return <HomePage user={user} onRideComplete={handleRideComplete} navigateTo={navigateTo} handleLogout={handleLogout} />;
    }
  };

  return <div className="font-body">{renderScreen()}</div>;
}
