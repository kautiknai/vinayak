export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar?: string;
  loyaltyPoints: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  stampCount: number;
  joinedDate: string;
}

export interface Booking {
  id: string;
  userId: string;
  services: BookingService[];
  stylistId: string;
  stylistName: string;
  date: string;
  time: string;
  totalAmount: number;
  status: 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
  tipAmount?: number;
  paymentMethod?: string;
}

export interface BookingService {
  id: string;
  name: string;
  price: number;
  duration: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: 'confirmation' | 'reminder' | 'promotion';
  read: boolean;
  createdAt: string;
  bookingId?: string;
}

export interface PaymentTransaction {
  id: string;
  bookingId: string;
  amount: number;
  tip: number;
  totalPaid: number;
  method: string;
  status: 'pending' | 'success' | 'failed';
  timestamp: string;
}

export type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  MainTabs: undefined;
  BookingFlow: undefined;
  PaymentScreen: { bookingId: string; amount: number };
  NotificationDetail: { notificationId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Booking: undefined;
  Loyalty: undefined;
  Notifications: undefined;
  Profile: undefined;
};
