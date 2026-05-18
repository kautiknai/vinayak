import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import Card from '../../components/common/Card';
import GradientButton from '../../components/common/GradientButton';
import { COLORS, FONTS, SPACING, RADIUS } from '../../constants/theme';
import { SERVICES, STYLISTS } from '../../constants/data';
import { StorageService } from '../../services/storage';
import { getGreeting, formatCurrency, formatDate } from '../../utils/helpers';
import type { User, Booking } from '../../types';

interface Props {
  user: User;
  onNavigateBooking: () => void;
  onNavigateLoyalty: () => void;
}

const FACE_SHAPES = ['Oval', 'Round', 'Square', 'Heart', 'Oblong'] as const;
const STYLE_RECOMMENDATIONS: Record<string, string[]> = {
  Oval: ['Classic Side Part', 'Textured Crop', 'Slick Back'],
  Round: ['High Fade', 'Pompadour', 'Quiff'],
  Square: ['Buzz Cut', 'Crew Cut', 'French Crop'],
  Heart: ['Medium Length Layers', 'Side Swept', 'Fringe'],
  Oblong: ['Short Sides Long Top', 'Curtain Bangs', 'Caesar Cut'],
};

export default function HomeScreen({ user, onNavigateBooking, onNavigateLoyalty }: Props) {
  const [upcomingBookings, setUpcomingBookings] = useState<Booking[]>([]);
  const [selectedFaceShape, setSelectedFaceShape] = useState<string>('Oval');

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    const bookings = await StorageService.getBookings();
    const upcoming = bookings.filter((b) => b.status === 'confirmed');
    setUpcomingBookings(upcoming.slice(0, 3));
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={require('../../assets/images/logo.jpg')}
            style={styles.logo}
          />
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{user.name}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Ionicons name="notifications-outline" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionCard} onPress={onNavigateBooking}>
          <View style={[styles.actionIcon, { backgroundColor: 'rgba(180,83,9,0.15)' }]}>
            <Ionicons name="calendar-outline" size={28} color={COLORS.amberGold} />
          </View>
          <Text style={styles.actionLabel}>Book Now</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionCard} onPress={onNavigateLoyalty}>
          <View style={[styles.actionIcon, { backgroundColor: 'rgba(34,197,94,0.15)' }]}>
            <Ionicons name="gift-outline" size={28} color={COLORS.success} />
          </View>
          <Text style={styles.actionLabel}>Rewards</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionCard}>
          <View style={[styles.actionIcon, { backgroundColor: 'rgba(59,130,246,0.15)' }]}>
            <Ionicons name="time-outline" size={28} color="#3B82F6" />
          </View>
          <Text style={styles.actionLabel}>History</Text>
        </TouchableOpacity>
      </View>

      {/* Loyalty Summary */}
      <Card style={styles.loyaltyCard} variant="highlighted">
        <View style={styles.loyaltyRow}>
          <View>
            <Text style={styles.loyaltyLabel}>Loyalty Points</Text>
            <Text style={styles.loyaltyPoints}>{user.loyaltyPoints}</Text>
          </View>
          <View style={styles.loyaltyBadge}>
            <Ionicons name="shield-checkmark" size={20} color={COLORS.amberGold} />
            <Text style={styles.tierText}>{user.tier}</Text>
          </View>
        </View>
        <View style={styles.stampRow}>
          {[1, 2, 3, 4, 5].map((i) => (
            <View
              key={i}
              style={[
                styles.stamp,
                i <= user.stampCount && styles.stampFilled,
              ]}
            >
              <Ionicons
                name={i <= user.stampCount ? 'checkmark-circle' : 'ellipse-outline'}
                size={28}
                color={i <= user.stampCount ? COLORS.amberGold : COLORS.border}
              />
            </View>
          ))}
        </View>
        <Text style={styles.stampHint}>
          {5 - user.stampCount} more visit{5 - user.stampCount !== 1 ? 's' : ''} for a FREE service!
        </Text>
      </Card>

      {/* Upcoming Appointments */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
        {upcomingBookings.length > 0 ? (
          upcomingBookings.map((booking) => (
            <Card key={booking.id} style={styles.bookingCard}>
              <View style={styles.bookingRow}>
                <View>
                  <Text style={styles.bookingId}>{booking.id}</Text>
                  <Text style={styles.bookingDetail}>
                    {booking.stylistName} · {booking.time}
                  </Text>
                  <Text style={styles.bookingDate}>{formatDate(booking.date)}</Text>
                </View>
                <Text style={styles.bookingAmount}>{formatCurrency(booking.totalAmount)}</Text>
              </View>
            </Card>
          ))
        ) : (
          <Card>
            <View style={styles.emptyBooking}>
              <Ionicons name="calendar-outline" size={48} color={COLORS.textMuted} />
              <Text style={styles.emptyText}>No upcoming appointments</Text>
              <GradientButton
                title="Book Now"
                onPress={onNavigateBooking}
                style={styles.emptyButton}
              />
            </View>
          </Card>
        )}
      </View>

      {/* Face Shape Recommendations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Style Recommendations</Text>
        <Text style={styles.sectionSubtitle}>Select your face shape for personalized suggestions</Text>
        <View style={styles.faceShapeRow}>
          {FACE_SHAPES.map((shape) => (
            <TouchableOpacity
              key={shape}
              onPress={() => setSelectedFaceShape(shape)}
              style={[
                styles.faceShapeChip,
                selectedFaceShape === shape && styles.faceShapeChipActive,
              ]}
            >
              <Text
                style={[
                  styles.faceShapeText,
                  selectedFaceShape === shape && styles.faceShapeTextActive,
                ]}
              >
                {shape}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Card>
          {STYLE_RECOMMENDATIONS[selectedFaceShape].map((style, idx) => (
            <View key={style} style={[styles.recoRow, idx > 0 && styles.recoBorder]}>
              <Ionicons name="cut-outline" size={20} color={COLORS.amberGold} />
              <Text style={styles.recoText}>{style}</Text>
              <TouchableOpacity onPress={onNavigateBooking}>
                <Text style={styles.recoBook}>Book</Text>
              </TouchableOpacity>
            </View>
          ))}
        </Card>
      </View>

      {/* Popular Services */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Services</Text>
        <FlatList
          data={SERVICES.slice(0, 5)}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.serviceCard} onPress={onNavigateBooking}>
              <View style={styles.serviceIconWrap}>
                <Ionicons name="cut-outline" size={24} color={COLORS.amberGold} />
              </View>
              <Text style={styles.serviceName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.servicePrice}>{formatCurrency(item.price)}</Text>
              <Text style={styles.serviceDuration}>{item.duration}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  greeting: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  userName: {
    fontSize: 20,
    color: COLORS.white,
    fontWeight: FONTS.bold,
    fontFamily: FONTS.heading,
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.cardBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  actionCard: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  actionIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: FONTS.medium,
  },
  loyaltyCard: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  loyaltyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  loyaltyLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  loyaltyPoints: {
    fontSize: 28,
    color: COLORS.amberGold,
    fontWeight: FONTS.bold,
  },
  loyaltyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(180,83,9,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
  },
  tierText: {
    color: COLORS.amberGold,
    fontWeight: FONTS.semiBold,
    fontSize: 14,
  },
  stampRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING.sm,
  },
  stamp: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stampFilled: {
    borderColor: COLORS.amberGold,
    backgroundColor: 'rgba(180,83,9,0.1)',
  },
  stampHint: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontFamily: FONTS.heading,
    fontSize: 20,
    color: COLORS.white,
    fontWeight: FONTS.bold,
    marginBottom: SPACING.sm,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  bookingCard: {
    marginBottom: SPACING.sm,
  },
  bookingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookingId: {
    fontSize: 14,
    color: COLORS.amberGold,
    fontWeight: FONTS.semiBold,
  },
  bookingDetail: {
    fontSize: 15,
    color: COLORS.white,
    fontWeight: FONTS.medium,
    marginTop: 2,
  },
  bookingDate: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  bookingAmount: {
    fontSize: 18,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  emptyBooking: {
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    gap: SPACING.md,
  },
  emptyText: {
    fontSize: 15,
    color: COLORS.textMuted,
  },
  emptyButton: {
    paddingHorizontal: SPACING.xl,
  },
  faceShapeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  faceShapeChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  faceShapeChipActive: {
    backgroundColor: 'rgba(180,83,9,0.15)',
    borderColor: COLORS.amberGold,
  },
  faceShapeText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: FONTS.medium,
  },
  faceShapeTextActive: {
    color: COLORS.amberGold,
  },
  recoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  recoBorder: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  recoText: {
    flex: 1,
    fontSize: 15,
    color: COLORS.white,
    fontWeight: FONTS.medium,
  },
  recoBook: {
    fontSize: 13,
    color: COLORS.amberGold,
    fontWeight: FONTS.semiBold,
  },
  serviceCard: {
    width: 140,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginRight: SPACING.md,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  serviceIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(180,83,9,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },
  serviceName: {
    fontSize: 14,
    color: COLORS.white,
    fontWeight: FONTS.medium,
    textAlign: 'center',
  },
  servicePrice: {
    fontSize: 16,
    color: COLORS.amberGold,
    fontWeight: FONTS.bold,
  },
  serviceDuration: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
});
