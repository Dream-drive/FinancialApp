import React, { useEffect, useState } from 'react';

import SplashScreen from '../features/onboarding/screens/SplashScreen';
import WelcomeScreen from '../features/onboarding/screens/WelcomeScreen';
import AuthScreen from '../features/auth/screens/AuthScreen';
import RegisterScreen from '../features/auth/screens/RegisterScreen';
import LoginScreen from '../features/auth/screens/LoginScreen';
import DashboardScreen from '../features/dashboard/screens/DashboardScreen';
import { clearAuthSession, getAuthSession } from '../features/auth/store/authStore';
import { logout } from '../features/auth/services/authApi';
import type { AppScreen, RegisteredUser } from '../types/navigation';

export default function RootNavigator() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('splash');
  const [user, setUser] = useState<RegisteredUser | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      getAuthSession()
        .then((session) => {
          if (session) {
            setUser(session.user);
            setCurrentScreen('dashboard');
          } else {
            setCurrentScreen('welcome');
          }
        })
        .catch((error) => {
          console.log('Unable to restore authentication session:', error);
          setCurrentScreen('welcome');
        });
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (currentScreen === 'splash') return <SplashScreen />;

  if (currentScreen === 'welcome') {
    return <WelcomeScreen onGetStarted={() => setCurrentScreen('auth')} />;
  }

  if (currentScreen === 'register') {
    return (
      <RegisterScreen
        onBack={() => setCurrentScreen('auth')}
        onRegistered={(registeredUser) => {
          setUser(registeredUser);
          setCurrentScreen('dashboard');
        }}
      />
    );
  }

  if (currentScreen === 'login') {
    return (
      <LoginScreen
        onBack={() => setCurrentScreen('auth')}
        onLoggedIn={(loggedInUser) => {
          setUser(loggedInUser);
          setCurrentScreen('dashboard');
        }}
      />
    );
  }

  if (currentScreen === 'dashboard') {
    return (
      <DashboardScreen
        userName={user?.full_name || 'there'}
        onLogout={async () => {
          const session = await getAuthSession();

          if (session) {
            void logout(session.token).catch((error: unknown) => {
              console.warn('Unable to revoke authentication session:', error);
            });
          }

          await clearAuthSession();
          setUser(null);
          setCurrentScreen('auth');
        }}
      />
    );
  }

  return (
    <AuthScreen
      onSignUp={() => setCurrentScreen('register')}
      onLogin={() => setCurrentScreen('login')}
    />
  );
}
