import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import Card from '../../components/common/Card';
import GradientButton from '../../components/common/GradientButton';
import { COLORS, FONTS, SPACING, RADIUS } from '../../constants/theme';
import { PAYMENT_METHODS, TIP_OPTIONS } from '../../constants/data';
import { PaymentService } from '../../services/payments';
import { formatCurrency } from '../../utils/helpers';
import type { Booking, PaymentTransaction } from '../../types';

interface Props {
  booking: Booking;
  onPaymentComplete: (transaction: PaymentTransaction) => void;
  onCancel: () => void;
}

export default function PaymentScreen({ booking, onPaymentComplete, onCancel }: Props) {
  const [selectedMethod, setSelectedMethod] = useState<string>('upi');
  const [selectedTip, setSelectedTip] = useState<number>(0);
  const [customTip, setCustomTip] = useState('');
  const [showCustomTip, setShowCustomTip] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [transaction, setTransaction] = useState<PaymentTransaction | null>(null);

  const tipAmount = showCustomTip ? (parseInt(customTip) || 0) : selectedTip;
  const totalAmount = booking.totalAmount + tipAmount;

  const handlePayment = async () => {
    setProcessing(true);
    const txn = await PaymentService.processPayment(
      booking.id,
      booking.totalAmount,
      tipAmount,
      selectedMethod
    );
    setProcessing(false);

    if (txn.status === 'success') {
      setTransaction(txn);
      onPaymentComplete(txn);
    } else {
      Alert.alert(
        'Payment Failed',
        'Your payment could not be processed. Please try again.',
        [{ text: 'Retry', onPress: handlePayment }, { text: 'Cancel' }]
      );
    }
  };

  if (transaction) {
    return (
      <ScreenWrapper>
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={80} color={COLORS.success} />
          </View>
          <Text style={styles.successTitle}>Payment Successful!</Text>
          <Text style={styles.successAmount}>{formatCurrency(transaction.totalPaid)}</Text>

          <Card style={styles.receiptCard}>
            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Transaction ID</Text>
              <Text style={styles.receiptValue}>{transaction.id}</Text>
            </View>
            <View style={styles.receiptDivider} />
            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Booking ID</Text>
              <Text style={styles.receiptValue}>{booking.id}</Text>
            </View>
            <View style={styles.receiptDivider} />
            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Payment Method</Text>
              <Text style={styles.receiptValue}>
                {PaymentService.getPaymentMethodLabel(transaction.method)}
              </Text>
            </View>
            <View style={styles.receiptDivider} />
            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Service Amount</Text>
              <Text style={styles.receiptValue}>{formatCurrency(transaction.amount)}</Text>
            </View>
            {transaction.tip > 0 && (
              <>
                <View style={styles.receiptDivider} />
                <View style={styles.receiptRow}>
                  <Text style={styles.receiptLabel}>Stylist Tip</Text>
                  <Text style={styles.receiptValue}>{formatCurrency(transaction.tip)}</Text>
                </View>
              </>
            )}
            <View style={styles.receiptDivider} />
            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabelBold}>Total Paid</Text>
              <Text style={styles.receiptValueBold}>{formatCurrency(transaction.totalPaid)}</Text>
            </View>
          </Card>

          <GradientButton title="Done" onPress={onCancel} style={styles.doneBtn} />
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={onCancel} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={styles.backBtn} />
      </View>

      {/* Order Summary */}
      <Card style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Order Summary</Text>
        {booking.services.map((s) => (
          <View key={s.id} style={styles.summaryRow}>
            <Text style={styles.summaryName}>{s.name}</Text>
            <Text style={styles.summaryPrice}>{formatCurrency(s.price)}</Text>
          </View>
        ))}
        <View style={styles.summaryDivider} />
        <View style={styles.summaryRow}>
          <Text style={styles.subtotalLabel}>Subtotal</Text>
          <Text style={styles.subtotalValue}>{formatCurrency(booking.totalAmount)}</Text>
        </View>
      </Card>

      {/* Tip Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Add a Tip for Your Stylist</Text>
        <View style={styles.tipRow}>
          {TIP_OPTIONS.map((tip) => (
            <TouchableOpacity
              key={tip}
              onPress={() => {
                setSelectedTip(tip);
                setShowCustomTip(false);
              }}
              style={[
                styles.tipChip,
                !showCustomTip && selectedTip === tip && styles.tipChipActive,
              ]}
            >
              <Text
                style={[
                  styles.tipText,
                  !showCustomTip && selectedTip === tip && styles.tipTextActive,
                ]}
              >
                {tip === 0 ? 'No Tip' : formatCurrency(tip)}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            onPress={() => {
              setShowCustomTip(true);
              setSelectedTip(0);
            }}
            style={[styles.tipChip, showCustomTip && styles.tipChipActive]}
          >
            <Text style={[styles.tipText, showCustomTip && styles.tipTextActive]}>Custom</Text>
          </TouchableOpacity>
        </View>
        {showCustomTip && (
          <View style={styles.customTipRow}>
            <Text style={styles.currencySymbol}>{'\u20B9'}</Text>
            <TextInput
              style={styles.customTipInput}
              placeholder="Enter amount"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="number-pad"
              value={customTip}
              onChangeText={setCustomTip}
            />
          </View>
        )}
      </View>

      {/* Payment Methods */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        {PAYMENT_METHODS.map((method) => (
          <TouchableOpacity
            key={method.id}
            onPress={() => setSelectedMethod(method.id)}
            style={[styles.methodCard, selectedMethod === method.id && styles.methodCardActive]}
          >
            <Ionicons
              name={method.icon as keyof typeof Ionicons.glyphMap}
              size={24}
              color={selectedMethod === method.id ? COLORS.amberGold : COLORS.textSecondary}
            />
            <Text style={[styles.methodName, selectedMethod === method.id && styles.methodNameActive]}>
              {method.name}
            </Text>
            <Ionicons
              name={selectedMethod === method.id ? 'radio-button-on' : 'radio-button-off'}
              size={22}
              color={selectedMethod === method.id ? COLORS.amberGold : COLORS.textMuted}
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Pay Button */}
      <View style={styles.paySection}>
        <View style={styles.payTotalRow}>
          <Text style={styles.payTotalLabel}>Total</Text>
          <Text style={styles.payTotalValue}>{formatCurrency(totalAmount)}</Text>
        </View>
        <GradientButton
          title={`Pay ${formatCurrency(totalAmount)}`}
          onPress={handlePayment}
          loading={processing}
          style={styles.payBtn}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.cardBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: FONTS.heading,
    fontSize: 24,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  summaryCard: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  summaryTitle: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: FONTS.bold,
    marginBottom: SPACING.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  summaryName: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  summaryPrice: {
    fontSize: 15,
    color: COLORS.white,
    fontWeight: FONTS.medium,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginVertical: SPACING.sm,
  },
  subtotalLabel: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: FONTS.semiBold,
  },
  subtotalValue: {
    fontSize: 18,
    color: COLORS.amberGold,
    fontWeight: FONTS.bold,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: FONTS.bold,
    marginBottom: SPACING.md,
  },
  tipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  tipChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tipChipActive: {
    backgroundColor: 'rgba(180,83,9,0.15)',
    borderColor: COLORS.amberGold,
  },
  tipText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: FONTS.medium,
  },
  tipTextActive: {
    color: COLORS.amberGold,
  },
  customTipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  currencySymbol: {
    fontSize: 18,
    color: COLORS.textSecondary,
    marginRight: SPACING.sm,
  },
  customTipInput: {
    flex: 1,
    color: COLORS.white,
    fontSize: 16,
    paddingVertical: 14,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  methodCardActive: {
    borderColor: COLORS.amberGold,
  },
  methodName: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: FONTS.medium,
  },
  methodNameActive: {
    color: COLORS.white,
  },
  paySection: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  payTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  payTotalLabel: {
    fontSize: 18,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  payTotalValue: {
    fontSize: 24,
    color: COLORS.amberGold,
    fontWeight: FONTS.bold,
  },
  payBtn: {
    width: '100%',
  },
  successContainer: {
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingTop: 60,
  },
  successIcon: {
    marginBottom: SPACING.lg,
  },
  successTitle: {
    fontSize: 24,
    color: COLORS.white,
    fontWeight: FONTS.bold,
    marginBottom: SPACING.sm,
  },
  successAmount: {
    fontSize: 36,
    color: COLORS.amberGold,
    fontWeight: FONTS.bold,
    marginBottom: SPACING.xl,
  },
  receiptCard: {
    width: '100%',
    marginBottom: SPACING.xl,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  receiptDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  receiptLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  receiptValue: {
    fontSize: 14,
    color: COLORS.white,
    fontWeight: FONTS.medium,
  },
  receiptLabelBold: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  receiptValueBold: {
    fontSize: 18,
    color: COLORS.amberGold,
    fontWeight: FONTS.bold,
  },
  doneBtn: {
    width: '100%',
  },
});
