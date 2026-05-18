import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import Card from '../../components/common/Card';
import GradientButton from '../../components/common/GradientButton';
import { COLORS, FONTS, SPACING, RADIUS } from '../../constants/theme';
import { SERVICES, SERVICE_CATEGORIES, STYLISTS, TIME_SLOTS } from '../../constants/data';
import { StorageService } from '../../services/storage';
import { NotificationService } from '../../services/notifications';
import {
  generateBookingId,
  formatCurrency,
  getNext14Days,
  formatDate,
} from '../../utils/helpers';
import type { User, Booking, BookingService } from '../../types';

interface Props {
  user: User;
  onBookingComplete: (booking: Booking) => void;
}

const STEPS = ['Services', 'Stylist', 'Date & Time', 'Confirm'];

export default function BookingScreen({ user, onBookingComplete }: Props) {
  const [step, setStep] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>(SERVICE_CATEGORIES[0]);
  const [selectedServices, setSelectedServices] = useState<BookingService[]>([]);
  const [selectedStylist, setSelectedStylist] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [loading, setLoading] = useState(false);

  const days = useMemo(() => getNext14Days(), []);
  const filteredServices = SERVICES.filter((s) => s.category === selectedCategory);
  const totalAmount = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const toggleService = (service: BookingService) => {
    setSelectedServices((prev) => {
      const exists = prev.find((s) => s.id === service.id);
      if (exists) return prev.filter((s) => s.id !== service.id);
      return [...prev, service];
    });
  };

  const isStepValid = (): boolean => {
    switch (step) {
      case 0: return selectedServices.length > 0;
      case 1: return selectedStylist !== null;
      case 2: return selectedDate !== '' && selectedTime !== '';
      case 3: return true;
      default: return false;
    }
  };

  const handleNext = async () => {
    if (!isStepValid()) return;
    if (step < 3) {
      setStep(step + 1);
    } else {
      await confirmBooking();
    }
  };

  const confirmBooking = async () => {
    setLoading(true);
    const stylist = STYLISTS.find((s) => s.id === selectedStylist);
    const booking: Booking = {
      id: generateBookingId(),
      userId: user.id,
      services: selectedServices,
      stylistId: selectedStylist!,
      stylistName: stylist ? `${stylist.name} - ${stylist.role}` : '',
      date: selectedDate,
      time: selectedTime,
      totalAmount,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    await StorageService.saveBooking(booking);
    await NotificationService.sendBookingConfirmation(booking);
    setLoading(false);
    onBookingComplete(booking);
  };

  const renderStepIndicator = () => (
    <View style={styles.stepRow}>
      {STEPS.map((label, idx) => (
        <View key={label} style={styles.stepItem}>
          <View
            style={[
              styles.stepCircle,
              idx < step && styles.stepDone,
              idx === step && styles.stepActive,
            ]}
          >
            {idx < step ? (
              <Ionicons name="checkmark" size={16} color={COLORS.white} />
            ) : (
              <Text style={[styles.stepNum, idx === step && styles.stepNumActive]}>
                {idx + 1}
              </Text>
            )}
          </View>
          <Text style={[styles.stepLabel, idx === step && styles.stepLabelActive]}>
            {label}
          </Text>
        </View>
      ))}
    </View>
  );

  const renderStep0 = () => (
    <View>
      <View style={styles.categoryRow}>
        {SERVICE_CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setSelectedCategory(cat)}
            style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]}
          >
            <Text style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {filteredServices.map((service) => {
        const isSelected = selectedServices.some((s) => s.id === service.id);
        return (
          <TouchableOpacity
            key={service.id}
            onPress={() => toggleService(service)}
            style={[styles.serviceItem, isSelected && styles.serviceItemSelected]}
          >
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceItemName}>{service.name}</Text>
              <Text style={styles.serviceItemDesc}>{service.description}</Text>
              <Text style={styles.serviceItemDur}>{service.duration}</Text>
            </View>
            <View style={styles.serviceRight}>
              <Text style={styles.serviceItemPrice}>{formatCurrency(service.price)}</Text>
              <Ionicons
                name={isSelected ? 'checkmark-circle' : 'add-circle-outline'}
                size={24}
                color={isSelected ? COLORS.amberGold : COLORS.textMuted}
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stylistGrid}>
      {STYLISTS.map((stylist) => {
        const isSelected = selectedStylist === stylist.id;
        return (
          <TouchableOpacity
            key={stylist.id}
            onPress={() => setSelectedStylist(stylist.id)}
            style={[styles.stylistCard, isSelected && styles.stylistCardActive]}
          >
            <View style={styles.stylistAvatar}>
              <Ionicons name="person" size={36} color={COLORS.amberGold} />
            </View>
            <Text style={styles.stylistName}>{stylist.name}</Text>
            <Text style={styles.stylistRole}>{stylist.role}</Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color={COLORS.amberGold} />
              <Text style={styles.ratingText}>{stylist.rating}</Text>
            </View>
            <Text style={styles.stylistExp}>{stylist.experience}</Text>
            {isSelected && (
              <View style={styles.checkBadge}>
                <Ionicons name="checkmark-circle" size={24} color={COLORS.amberGold} />
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );

  const renderStep2 = () => (
    <View>
      <Text style={styles.stepTitle}>Select Date</Text>
      <FlatList
        data={days}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.dateStr}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setSelectedDate(item.dateStr)}
            style={[styles.dateChip, selectedDate === item.dateStr && styles.dateChipActive]}
          >
            <Text style={[styles.dateDayName, selectedDate === item.dateStr && styles.dateTextActive]}>
              {item.dayName}
            </Text>
            <Text style={[styles.dateDayNum, selectedDate === item.dateStr && styles.dateTextActive]}>
              {item.dayNum}
            </Text>
            <Text style={[styles.dateMonth, selectedDate === item.dateStr && styles.dateTextActive]}>
              {item.month}
            </Text>
          </TouchableOpacity>
        )}
        style={styles.dateList}
      />

      {selectedDate !== '' && (
        <>
          <Text style={[styles.stepTitle, { marginTop: SPACING.lg }]}>Select Time</Text>
          <View style={styles.timeGrid}>
            {TIME_SLOTS.map((slot) => {
              const isBooked = Math.random() < 0.1; // Mock 10% booked
              return (
                <TouchableOpacity
                  key={slot}
                  onPress={() => !isBooked && setSelectedTime(slot)}
                  disabled={isBooked}
                  style={[
                    styles.timeChip,
                    selectedTime === slot && styles.timeChipActive,
                    isBooked && styles.timeChipBooked,
                  ]}
                >
                  <Text
                    style={[
                      styles.timeText,
                      selectedTime === slot && styles.timeTextActive,
                      isBooked && styles.timeTextBooked,
                    ]}
                  >
                    {slot}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </>
      )}
    </View>
  );

  const renderStep3 = () => {
    const stylist = STYLISTS.find((s) => s.id === selectedStylist);
    return (
      <View>
        <Text style={styles.stepTitle}>Booking Summary</Text>
        <Card style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Ionicons name="person-outline" size={20} color={COLORS.amberGold} />
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryLabel}>Stylist</Text>
              <Text style={styles.summaryValue}>
                {stylist ? `${stylist.name} - ${stylist.role}` : ''}
              </Text>
            </View>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <Ionicons name="calendar-outline" size={20} color={COLORS.amberGold} />
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryLabel}>Date & Time</Text>
              <Text style={styles.summaryValue}>
                {formatDate(selectedDate)} at {selectedTime}
              </Text>
            </View>
          </View>
          <View style={styles.summaryDivider} />
          <Text style={styles.servicesHeader}>Services</Text>
          {selectedServices.map((s) => (
            <View key={s.id} style={styles.serviceSummaryRow}>
              <Text style={styles.serviceSummaryName}>{s.name}</Text>
              <Text style={styles.serviceSummaryPrice}>{formatCurrency(s.price)}</Text>
            </View>
          ))}
          <View style={styles.summaryDivider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatCurrency(totalAmount)}</Text>
          </View>
        </Card>
      </View>
    );
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Book Appointment</Text>
      </View>

      {renderStepIndicator()}

      <View style={styles.content}>
        {step === 0 && renderStep0()}
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </View>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        {step > 0 && (
          <GradientButton
            title="Back"
            onPress={() => setStep(step - 1)}
            variant="outline"
            style={styles.backBtn}
          />
        )}
        <View style={styles.bottomRight}>
          {selectedServices.length > 0 && (
            <Text style={styles.totalPreview}>
              {selectedServices.length} service{selectedServices.length > 1 ? 's' : ''} · {formatCurrency(totalAmount)}
            </Text>
          )}
          <GradientButton
            title={step === 3 ? 'Confirm Booking' : 'Next'}
            onPress={handleNext}
            disabled={!isStepValid()}
            loading={loading}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  headerTitle: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  stepRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  stepItem: {
    alignItems: 'center',
    gap: 4,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDone: {
    backgroundColor: COLORS.amberGold,
    borderColor: COLORS.amberGold,
  },
  stepActive: {
    borderColor: COLORS.amberGold,
    backgroundColor: 'rgba(180,83,9,0.15)',
  },
  stepNum: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontWeight: FONTS.semiBold,
  },
  stepNumActive: {
    color: COLORS.amberGold,
  },
  stepLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  stepLabelActive: {
    color: COLORS.amberGold,
    fontWeight: FONTS.semiBold,
  },
  content: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 120,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryChipActive: {
    backgroundColor: 'rgba(180,83,9,0.15)',
    borderColor: COLORS.amberGold,
  },
  categoryText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: FONTS.medium,
  },
  categoryTextActive: {
    color: COLORS.amberGold,
  },
  serviceItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  serviceItemSelected: {
    borderColor: COLORS.amberGold,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceItemName: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: FONTS.semiBold,
  },
  serviceItemDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  serviceItemDur: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  serviceRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  serviceItemPrice: {
    fontSize: 16,
    color: COLORS.amberGold,
    fontWeight: FONTS.bold,
  },
  stylistGrid: {
    gap: SPACING.md,
  },
  stylistCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.05)',
    position: 'relative',
  },
  stylistCardActive: {
    borderColor: COLORS.amberGold,
  },
  stylistAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(180,83,9,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  stylistName: {
    fontSize: 18,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  stylistRole: {
    fontSize: 14,
    color: COLORS.amberGold,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: SPACING.xs,
  },
  ratingText: {
    fontSize: 14,
    color: COLORS.white,
    fontWeight: FONTS.medium,
  },
  stylistExp: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  checkBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  stepTitle: {
    fontSize: 18,
    color: COLORS.white,
    fontWeight: FONTS.bold,
    marginBottom: SPACING.md,
  },
  dateList: {
    marginBottom: SPACING.sm,
  },
  dateChip: {
    width: 68,
    paddingVertical: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.cardBg,
    alignItems: 'center',
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  dateChipActive: {
    backgroundColor: 'rgba(180,83,9,0.15)',
    borderColor: COLORS.amberGold,
  },
  dateDayName: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: FONTS.medium,
  },
  dateDayNum: {
    fontSize: 22,
    color: COLORS.white,
    fontWeight: FONTS.bold,
    marginVertical: 2,
  },
  dateMonth: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  dateTextActive: {
    color: COLORS.amberGold,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  timeChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  timeChipActive: {
    backgroundColor: 'rgba(180,83,9,0.15)',
    borderColor: COLORS.amberGold,
  },
  timeChipBooked: {
    opacity: 0.4,
  },
  timeText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: FONTS.medium,
  },
  timeTextActive: {
    color: COLORS.amberGold,
  },
  timeTextBooked: {
    textDecorationLine: 'line-through',
  },
  summaryCard: {
    marginTop: SPACING.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: SPACING.sm,
  },
  summaryInfo: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  summaryValue: {
    fontSize: 15,
    color: COLORS.white,
    fontWeight: FONTS.medium,
    marginTop: 2,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginVertical: SPACING.xs,
  },
  servicesHeader: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontWeight: FONTS.semiBold,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  serviceSummaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  serviceSummaryName: {
    fontSize: 15,
    color: COLORS.white,
  },
  serviceSummaryPrice: {
    fontSize: 15,
    color: COLORS.amberGold,
    fontWeight: FONTS.semiBold,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: SPACING.sm,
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
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  backBtn: {
    paddingHorizontal: SPACING.lg,
  },
  bottomRight: {
    flex: 1,
    alignItems: 'flex-end',
    gap: SPACING.xs,
  },
  totalPreview: {
    fontSize: 13,
    color: COLORS.amberGold,
    fontWeight: FONTS.medium,
  },
});
