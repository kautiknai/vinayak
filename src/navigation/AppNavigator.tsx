import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../constants/theme';
import HomeScreen from '../screens/home/HomeScreen';
import BookingScreen from '../screens/booking/BookingScreen';
import LoyaltyScreen from '../screens/loyalty/LoyaltyScreen';
import NotificationsScreen from '../screens/notifications/NotificationsScreen';
import type { User, Booking } from '../types';

const Tab = createBottomTabNavigator();

interface Props {
  user: User;
  onNavigateBooking: () => void;
  onNavigateLoyalty: () => void;
  onBookingComplete: (booking: Booking) => void;
}

export default function AppNavigator({
  user,
  onNavigateBooking,
  onNavigateLoyalty,
  onBookingComplete,
}: Props) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.darkSlate,
          borderTopColor: 'rgba(255,255,255,0.05)',
          borderTopWidth: 1,
          height: 80,
          paddingBottom: 16,
          paddingTop: 8,
        },
        tabBarActiveTintColor: COLORS.amberGold,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: FONTS.medium,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';
          switch (route.name) {
            case 'Home': iconName = 'home'; break;
            case 'Book': iconName = 'calendar'; break;
            case 'Rewards': iconName = 'gift'; break;
            case 'Alerts': iconName = 'notifications'; break;
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home">
        {() => (
          <HomeScreen
            user={user}
            onNavigateBooking={onNavigateBooking}
            onNavigateLoyalty={onNavigateLoyalty}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Book">
        {() => (
          <BookingScreen
            user={user}
            onBookingComplete={onBookingComplete}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Rewards">
        {() => <LoyaltyScreen user={user} />}
      </Tab.Screen>
      <Tab.Screen name="Alerts" component={NotificationsScreen} />
    </Tab.Navigator>
  );
}
