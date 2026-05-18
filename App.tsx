import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import OnboardingScreen from './src/screens/auth/OnboardingScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import AppNavigator from './src/navigation/AppNavigator';
import BookingConfirmationScreen from './src/screens/booking/BookingConfirmationScreen';
import PaymentScreen from './src/screens/payments/PaymentScreen';
import { StorageService } from './src/services/storage';
import type { User, Booking } from './src/types';

type AppScreen = 'onboarding' | 'login' | 'main' | 'confirmation' | 'payment';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('onboarding');
  const [user, setUser] = useState<User | null>(null);
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const isOnboarded = await StorageService.isOnboarded();
    const savedUser = await StorageService.getUser();
    if (savedUser) {
      setUser(savedUser);
      setScreen('main');
    } else if (isOnboarded) {
      setScreen('login');
    } else {
      setScreen('onboarding');
    }
    setLoading(false);
  };

  const handleOnboardingComplete = async () => {
    await StorageService.setOnboarded();
    setScreen('login');
  };

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setScreen('main');
  };

  const handleBookingComplete = (booking: Booking) => {
    setCurrentBooking(booking);
    setScreen('confirmation');
  };

  const handleGoToPayment = () => {
    setScreen('payment');
  };

  const handleGoHome = () => {
    setCurrentBooking(null);
    setScreen('main');
  };

  const handlePaymentComplete = () => {
    // Payment done - PaymentScreen handles its own success state
  };

  if (loading) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        {screen === 'onboarding' && (
          <OnboardingScreen onComplete={handleOnboardingComplete} />
        )}
        {screen === 'login' && (
          <LoginScreen onLogin={handleLogin} />
        )}
        {screen === 'main' && user && (
          <AppNavigator
            user={user}
            onNavigateBooking={() => {}}
            onNavigateLoyalty={() => {}}
            onBookingComplete={handleBookingComplete}
          />
        )}
        {screen === 'confirmation' && currentBooking && (
          <BookingConfirmationScreen
            booking={currentBooking}
            onGoToPayment={handleGoToPayment}
            onGoHome={handleGoHome}
          />
        )}
        {screen === 'payment' && currentBooking && (
          <PaymentScreen
            booking={currentBooking}
            onPaymentComplete={handlePaymentComplete}
            onCancel={handleGoHome}
          />
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
