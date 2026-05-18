import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import Card from '../../components/common/Card';
import GradientButton from '../../components/common/GradientButton';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { formatCurrency, formatDate } from '../../utils/helpers';
import type { Booking } from '../../types';

interface Props {
  booking: Booking;
  onGoToPayment: () => void;
  onGoHome: () => void;
}

export default function BookingConfirmationScreen({ booking, onGoToPayment, onGoHome }: Props) {
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.iconWrap}>
          <Ionicons name="checkmark-circle" size={80} color={COLORS.success} />
        </View>
        <Text style={styles.title}>Booking Confirmed!</Text>
        <Text style={styles.subtitle}>Your appointment has been booked</Text>

        <Card style={styles.idCard} variant="highlighted">
          <Text style={styles.idLabel}>BOOKING ID</Text>
          <Text style={styles.idValue}>{booking.id}</Text>
        </Card>

        <Card style={styles.detailsCard}>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.label}>CUSTOMER</Text>
              <Text style={styles.value}>You</Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.label}>STYLIST</Text>
              <Text style={styles.value}>{booking.stylistName}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.label}>DATE</Text>
              <Text style={styles.value}>{formatDate(booking.date)}</Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.label}>TIME</Text>
              <Text style={styles.value}>{booking.time}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.servicesLabel}>SERVICES BOOKED</Text>
          {booking.services.map((s) => (
            <View key={s.id} style={styles.serviceRow}>
              <Text style={styles.serviceName}>{s.name}</Text>
              <Text style={styles.servicePrice}>{formatCurrency(s.price)}</Text>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatCurrency(booking.totalAmount)}</Text>
          </View>
        </Card>

        <Text style={styles.hint}>
          Please arrive 10 minutes before your scheduled time. Show this booking ID at the reception.
        </Text>

        <GradientButton
          title="Pay Now"
          onPress={onGoToPayment}
          style={styles.btn}
        />
        <GradientButton
          title="Back to Home"
          onPress={onGoHome}
          variant="outline"
          style={styles.btn}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  iconWrap: {
    marginBottom: SPACING.md,
  },
  title: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: SPACING.lg,
  },
  idCard: {
    width: '100%',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  idLabel: {
    fontSize: 11,
    color: COLORS.amberGold,
    letterSpacing: 2,
    marginBottom: 4,
  },
  idValue: {
    fontSize: 28,
    color: COLORS.white,
    fontWeight: FONTS.bold,
    letterSpacing: 2,
  },
  detailsCard: {
    width: '100%',
    marginBottom: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  col: {
    flex: 1,
  },
  label: {
    fontSize: 11,
    color: COLORS.textMuted,
    letterSpacing: 1,
    marginBottom: 4,
  },
  value: {
    fontSize: 15,
    color: COLORS.white,
    fontWeight: FONTS.medium,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginVertical: SPACING.md,
  },
  servicesLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  serviceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  serviceName: {
    fontSize: 15,
    color: COLORS.white,
  },
  servicePrice: {
    fontSize: 15,
    color: COLORS.amberGold,
    fontWeight: FONTS.semiBold,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontSize: 18,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  totalValue: {
    fontSize: 20,
    color: COLORS.amberGold,
    fontWeight: FONTS.bold,
  },
  hint: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: 20,
  },
  btn: {
    width: '100%',
    marginBottom: SPACING.sm,
  },
});
