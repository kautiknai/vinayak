export const COLORS = {
  darkSlate: '#0F172A',
  slateGray: '#64748B',
  amberGold: '#B45309',
  amberGoldLight: '#D97706',
  cream: '#FAF9F6',
  white: '#FFFFFF',
  black: '#000000',
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
  cardBg: '#1E293B',
  inputBg: '#334155',
  border: '#475569',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  overlay: 'rgba(15, 23, 42, 0.8)',
} as const;

export const FONTS = {
  heading: 'serif',
  body: 'System',
  bold: '700' as const,
  semiBold: '600' as const,
  medium: '500' as const,
  regular: '400' as const,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
} as const;
