import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import GradientButton from '../../components/common/GradientButton';
import { COLORS, FONTS, SPACING, RADIUS } from '../../constants/theme';
import { StorageService } from '../../services/storage';
import type { User } from '../../types';

interface Props {
  onLogin: (user: User) => void;
}

export default function LoginScreen({ onLogin }: Props) {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [showNameInput, setShowNameInput] = useState(false);

  const handleSendOtp = () => {
    if (phone.length < 10) {
      Alert.alert('Invalid Phone', 'Please enter a valid 10-digit phone number.');
      return;
    }
    setOtpSent(true);
    // Mock OTP sent
    Alert.alert('OTP Sent', 'A mock OTP has been sent. Enter 1234 to login.');
  };

  const handleVerifyOtp = () => {
    if (otp !== '1234') {
      Alert.alert('Invalid OTP', 'Please enter the correct OTP (hint: 1234).');
      return;
    }
    setShowNameInput(true);
  };

  const handleLogin = async () => {
    if (!name.trim()) {
      Alert.alert('Name Required', 'Please enter your name.');
      return;
    }
    setLoading(true);
    const user: User = {
      id: 'user-' + Date.now().toString(36),
      name: name.trim(),
      phone: '+91' + phone,
      email: '',
      avatar: undefined,
      loyaltyPoints: 150,
      tier: 'Bronze',
      stampCount: 2,
      joinedDate: new Date().toISOString(),
    };
    await StorageService.saveUser(user);
    setLoading(false);
    onLogin(user);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoSection}>
          <Image
            source={require('../../assets/images/logo.jpg')}
            style={styles.logo}
          />
          <Text style={styles.brandName}>Vinayak</Text>
          <Text style={styles.brandSub}>HAIR SALON</Text>
          <Text style={styles.tagline}>Premium Grooming Since 2023</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.formTitle}>
            {showNameInput ? 'Almost There!' : otpSent ? 'Verify OTP' : 'Sign In'}
          </Text>
          <Text style={styles.formSubtitle}>
            {showNameInput
              ? 'Enter your name to complete sign up'
              : otpSent
              ? 'Enter the OTP sent to your phone'
              : 'Enter your mobile number to continue'}
          </Text>

          {!otpSent && (
            <View style={styles.inputRow}>
              <Text style={styles.prefix}>+91</Text>
              <TextInput
                style={styles.input}
                placeholder="Mobile Number"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="phone-pad"
                maxLength={10}
                value={phone}
                onChangeText={setPhone}
              />
            </View>
          )}

          {otpSent && !showNameInput && (
            <TextInput
              style={[styles.input, styles.otpInput]}
              placeholder="Enter OTP"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="number-pad"
              maxLength={4}
              value={otp}
              onChangeText={setOtp}
            />
          )}

          {showNameInput && (
            <TextInput
              style={[styles.input, styles.nameInput]}
              placeholder="Your Full Name"
              placeholderTextColor={COLORS.textMuted}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          )}

          <GradientButton
            title={showNameInput ? 'Start Grooming' : otpSent ? 'Verify OTP' : 'Send OTP'}
            onPress={showNameInput ? handleLogin : otpSent ? handleVerifyOtp : handleSendOtp}
            loading={loading}
            style={styles.button}
          />

          <View style={styles.socialDivider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.socialRow}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => Alert.alert('Mock', 'Google sign-in would be triggered here.')}
            >
              <Ionicons name="logo-google" size={24} color={COLORS.white} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => Alert.alert('Mock', 'Apple sign-in would be triggered here.')}
            >
              <Ionicons name="logo-apple" size={24} color={COLORS.white} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => Alert.alert('Mock', 'Facebook sign-in would be triggered here.')}
            >
              <Ionicons name="logo-facebook" size={24} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.darkSlate,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: SPACING.md,
  },
  brandName: {
    fontFamily: FONTS.heading,
    fontSize: 32,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  brandSub: {
    fontSize: 12,
    color: COLORS.amberGold,
    letterSpacing: 4,
    marginTop: -4,
  },
  tagline: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
  },
  form: {
    gap: SPACING.md,
  },
  formTitle: {
    fontFamily: FONTS.heading,
    fontSize: 24,
    color: COLORS.white,
    fontWeight: FONTS.bold,
    textAlign: 'center',
  },
  formSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  prefix: {
    color: COLORS.textSecondary,
    fontSize: 16,
    paddingLeft: SPACING.md,
    paddingRight: SPACING.sm,
    fontWeight: FONTS.medium,
  },
  input: {
    flex: 1,
    color: COLORS.white,
    fontSize: 16,
    paddingVertical: 16,
    paddingHorizontal: SPACING.md,
  },
  otpInput: {
    backgroundColor: COLORS.inputBg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    textAlign: 'center',
    letterSpacing: 8,
    fontSize: 24,
  },
  nameInput: {
    backgroundColor: COLORS.inputBg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  button: {
    marginTop: SPACING.sm,
  },
  socialDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    color: COLORS.textMuted,
    fontSize: 12,
    paddingHorizontal: SPACING.md,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.lg,
  },
  socialButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.cardBg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});
