import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import Card from '../../components/common/Card';
import GradientButton from '../../components/common/GradientButton';
import { COLORS, FONTS, SPACING, RADIUS } from '../../constants/theme';
import { StorageService } from '../../services/storage';
import { NotificationService } from '../../services/notifications';
import type { Notification } from '../../types';

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadNotifications = useCallback(async () => {
    const data = await StorageService.getNotifications();
    setNotifications(data);
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadNotifications();
    setRefreshing(false);
  };

  const markAsRead = async (id: string) => {
    await StorageService.markNotificationRead(id);
    await loadNotifications();
  };

  const sendTestPromo = async () => {
    await NotificationService.sendWeekendPromo();
    await loadNotifications();
  };

  const getIcon = (type: Notification['type']): keyof typeof Ionicons.glyphMap => {
    switch (type) {
      case 'confirmation': return 'checkmark-circle';
      case 'reminder': return 'alarm';
      case 'promotion': return 'pricetag';
    }
  };

  const getIconColor = (type: Notification['type']): string => {
    switch (type) {
      case 'confirmation': return COLORS.success;
      case 'reminder': return COLORS.warning;
      case 'promotion': return COLORS.amberGold;
    }
  };

  const formatTimeAgo = (dateStr: string): string => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
        <GradientButton
          title="Test Promo"
          onPress={sendTestPromo}
          variant="outline"
          style={styles.testBtn}
        />
      </View>

      {notifications.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="notifications-off-outline" size={64} color={COLORS.textMuted} />
          <Text style={styles.emptyTitle}>No notifications yet</Text>
          <Text style={styles.emptyText}>
            Book an appointment to receive confirmation and reminder notifications.
          </Text>
          <GradientButton
            title="Send Test Notification"
            onPress={sendTestPromo}
            style={styles.emptyBtn}
          />
        </View>
      ) : (
        notifications.map((notif) => (
          <TouchableOpacity
            key={notif.id}
            onPress={() => !notif.read && markAsRead(notif.id)}
            style={styles.notifWrapper}
          >
            <Card style={[styles.notifCard, !notif.read && styles.notifUnread]}>
              <View style={styles.notifRow}>
                <View style={[styles.notifIcon, { backgroundColor: getIconColor(notif.type) + '20' }]}>
                  <Ionicons name={getIcon(notif.type)} size={24} color={getIconColor(notif.type)} />
                </View>
                <View style={styles.notifContent}>
                  <View style={styles.notifHeader}>
                    <Text style={styles.notifTitle} numberOfLines={1}>{notif.title}</Text>
                    {!notif.read && <View style={styles.unreadDot} />}
                  </View>
                  <Text style={styles.notifBody} numberOfLines={3}>{notif.body}</Text>
                  <Text style={styles.notifTime}>{formatTimeAgo(notif.createdAt)}</Text>
                </View>
              </View>
            </Card>
          </TouchableOpacity>
        ))
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  headerTitle: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  testBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minHeight: 36,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: SPACING.xl,
    gap: SPACING.md,
  },
  emptyTitle: {
    fontSize: 20,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  emptyBtn: {
    marginTop: SPACING.md,
  },
  notifWrapper: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  notifCard: {
    padding: SPACING.md,
  },
  notifUnread: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.amberGold,
  },
  notifRow: {
    flexDirection: 'row',
    gap: 12,
  },
  notifIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifContent: {
    flex: 1,
  },
  notifHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  notifTitle: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: FONTS.semiBold,
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.amberGold,
  },
  notifBody: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginTop: 4,
  },
  notifTime: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 6,
  },
});
