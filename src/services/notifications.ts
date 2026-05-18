import type { Notification, Booking } from '../types';
import { StorageService } from './storage';

function generateId(): string {
  return 'notif-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export const NotificationService = {
  async sendBookingConfirmation(booking: Booking): Promise<Notification> {
    const notification: Notification = {
      id: generateId(),
      title: 'Booking Confirmed!',
      body: `Your appointment with ${booking.stylistName} on ${booking.date} at ${booking.time} has been confirmed. Booking ID: ${booking.id}`,
      type: 'confirmation',
      read: false,
      createdAt: new Date().toISOString(),
      bookingId: booking.id,
    };
    await StorageService.addNotification(notification);
    return notification;
  },

  async sendReminder(booking: Booking): Promise<Notification> {
    const notification: Notification = {
      id: generateId(),
      title: 'Appointment Reminder',
      body: `Your appointment with ${booking.stylistName} is in 2 hours! Don't forget to arrive 10 minutes early.`,
      type: 'reminder',
      read: false,
      createdAt: new Date().toISOString(),
      bookingId: booking.id,
    };
    await StorageService.addNotification(notification);
    return notification;
  },

  async sendWeekendPromo(): Promise<Notification> {
    const promos = [
      {
        title: 'Weekend Special!',
        body: 'Get 20% off on all Royal Combo Packs this weekend! Use code WEEKEND20 at checkout.',
      },
      {
        title: 'Saturday Deals!',
        body: 'Free beard trim with any haircut this Saturday! Limited slots available.',
      },
      {
        title: 'Sunday Funday!',
        body: 'Bring a friend and both get 15% off on any service. Valid only on Sundays!',
      },
    ];
    const promo = promos[Math.floor(Math.random() * promos.length)];
    const notification: Notification = {
      id: generateId(),
      title: promo.title,
      body: promo.body,
      type: 'promotion',
      read: false,
      createdAt: new Date().toISOString(),
    };
    await StorageService.addNotification(notification);
    return notification;
  },

  async getUnreadCount(): Promise<number> {
    const notifications = await StorageService.getNotifications();
    return notifications.filter((n) => !n.read).length;
  },
};
