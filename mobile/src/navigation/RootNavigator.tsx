import React, { useEffect, useState } from 'react';

import SplashScreen from '../features/onboarding/screens/SplashScreen';
import WelcomeScreen from '../features/onboarding/screens/WelcomeScreen';
import AuthScreen from '../features/auth/screens/AuthScreen';
import RegisterScreen from '../features/auth/screens/RegisterScreen';
import LoginScreen from '../features/auth/screens/LoginScreen';
import DashboardScreen from '../features/dashboard/screens/DashboardScreen';
import { clearAuthSession, getAuthSession } from '../features/auth/services/authSession';
import { API_BASE_URL } from '../config/api';

type AppScreen =
  | 'splash'
  | 'welcome'
  | 'auth'
  | 'register'
  | 'login'
  | 'dashboard';

type RegisteredUser = {
  id?: number;
  full_name: string;
  email: string;
};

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
            fetch(`${API_BASE_URL}/index.php/api/auth/logout`, {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${session.token}`,
                Accept: 'application/json',
              },
            }).catch(() => undefined);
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
