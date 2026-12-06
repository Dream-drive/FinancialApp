
import React, { useEffect, useState } from 'react';

import SplashScreen from './src/screens/SplashScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';

type AppScreen = 'splash' | 'welcome';

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<AppScreen>('splash');

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScreen('welcome');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (currentScreen === 'splash') {
    return <SplashScreen />;
  }

  return (
    <WelcomeScreen
      onGetStarted={() => {
        // Registration and login navigation will be connected here.
      }}
    />
  );
}
