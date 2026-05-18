import AsyncStorage from '@react-native-async-storage/async-storage';
import type { User, Booking, Notification } from '../types';

const KEYS = {
  USER: '@vinayak_user',
  BOOKINGS: '@vinayak_bookings',
  NOTIFICATIONS: '@vinayak_notifications',
  ONBOARDED: '@vinayak_onboarded',
} as const;

export const StorageService = {
  async getUser(): Promise<User | null> {
    const data = await AsyncStorage.getItem(KEYS.USER);
    return data ? JSON.parse(data) : null;
  },

  async saveUser(user: User): Promise<void> {
    await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
  },

  async getBookings(): Promise<Booking[]> {
    const data = await AsyncStorage.getItem(KEYS.BOOKINGS);
    return data ? JSON.parse(data) : [];
  },

  async saveBooking(booking: Booking): Promise<void> {
    const bookings = await this.getBookings();
    bookings.unshift(booking);
    await AsyncStorage.setItem(KEYS.BOOKINGS, JSON.stringify(bookings));
  },

  async getNotifications(): Promise<Notification[]> {
    const data = await AsyncStorage.getItem(KEYS.NOTIFICATIONS);
    return data ? JSON.parse(data) : [];
  },

  async addNotification(notification: Notification): Promise<void> {
    const notifications = await this.getNotifications();
    notifications.unshift(notification);
    await AsyncStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  },

  async markNotificationRead(id: string): Promise<void> {
    const notifications = await this.getNotifications();
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    await AsyncStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(updated));
  },

  async isOnboarded(): Promise<boolean> {
    const data = await AsyncStorage.getItem(KEYS.ONBOARDED);
    return data === 'true';
  },

  async setOnboarded(): Promise<void> {
    await AsyncStorage.setItem(KEYS.ONBOARDED, 'true');
  },

  async clearAll(): Promise<void> {
    await AsyncStorage.multiRemove(Object.values(KEYS));
  },
};
