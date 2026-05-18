import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import Card from '../../components/common/Card';
import { COLORS, FONTS, SPACING, RADIUS } from '../../constants/theme';
import { LOYALTY_TIERS } from '../../constants/data';
import { pointsToNextTier } from '../../utils/helpers';
import type { User } from '../../types';

interface Props {
  user: User;
}

export default function LoyaltyScreen({ user }: Props) {
  const nextTierInfo = pointsToNextTier(user.loyaltyPoints);
  const currentTier = LOYALTY_TIERS.find((t) => t.name === user.tier);
  const currentTierIndex = LOYALTY_TIERS.findIndex((t) => t.name === user.tier);
  const nextTier = LOYALTY_TIERS[currentTierIndex + 1];
  const progress = nextTier
    ? ((user.loyaltyPoints - (LOYALTY_TIERS[currentTierIndex]?.minPoints ?? 0)) /
        (nextTier.minPoints - (LOYALTY_TIERS[currentTierIndex]?.minPoints ?? 0))) *
      100
    : 100;

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Loyalty & Rewards</Text>
        <Text style={styles.headerSub}>Earn points with every visit</Text>
      </View>

      {/* Tier Card */}
      <Card style={styles.tierCard} variant="highlighted">
        <View style={styles.tierRow}>
          <View style={[styles.tierBadge, { backgroundColor: currentTier?.color + '25' }]}>
            <Ionicons name="shield-checkmark" size={32} color={currentTier?.color ?? COLORS.amberGold} />
          </View>
          <View style={styles.tierInfo}>
            <Text style={styles.tierName}>{user.tier} Member</Text>
            <Text style={styles.tierPoints}>{user.loyaltyPoints} Points</Text>
          </View>
        </View>

        {nextTier && (
          <View style={styles.progressSection}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${Math.min(progress, 100)}%` }]} />
            </View>
            <Text style={styles.progressText}>
              {nextTierInfo.pointsNeeded} points to {nextTierInfo.nextTier}
            </Text>
          </View>
        )}
      </Card>

      {/* Digital Punch Card */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Digital Punch Card</Text>
        <Card>
          <Text style={styles.punchTitle}>
            Get 5 haircuts, get 1 FREE service!
          </Text>
          <View style={styles.stampRow}>
            {[1, 2, 3, 4, 5].map((i) => (
              <View
                key={i}
                style={[
                  styles.stamp,
                  i <= user.stampCount && styles.stampFilled,
                ]}
              >
                {i <= user.stampCount ? (
                  <Ionicons name="cut" size={24} color={COLORS.amberGold} />
                ) : (
                  <Ionicons name="cut-outline" size={24} color={COLORS.border} />
                )}
                <Text style={[styles.stampNum, i <= user.stampCount && styles.stampNumFilled]}>
                  {i}
                </Text>
              </View>
            ))}
          </View>
          <View style={styles.freeRewardRow}>
            <View style={[styles.stamp, user.stampCount >= 5 && styles.stampFilled, styles.rewardStamp]}>
              <Ionicons
                name={user.stampCount >= 5 ? 'gift' : 'gift-outline'}
                size={28}
                color={user.stampCount >= 5 ? COLORS.success : COLORS.border}
              />
            </View>
            <Text style={styles.rewardText}>
              {user.stampCount >= 5
                ? 'Congratulations! Claim your FREE service!'
                : `${5 - user.stampCount} more visit${5 - user.stampCount !== 1 ? 's' : ''} to unlock your free service`}
            </Text>
          </View>
        </Card>
      </View>

      {/* Membership Tiers */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Membership Tiers</Text>
        {LOYALTY_TIERS.map((tier, idx) => {
          const isCurrentTier = tier.name === user.tier;
          const isUnlocked = user.loyaltyPoints >= tier.minPoints;
          return (
            <Card
              key={tier.name}
              style={[styles.memberCard, isCurrentTier && styles.memberCardActive]}
              variant={isCurrentTier ? 'highlighted' : 'default'}
            >
              <View style={styles.memberRow}>
                <View style={[styles.memberBadge, { backgroundColor: tier.color + '25' }]}>
                  <Ionicons
                    name={isUnlocked ? 'shield-checkmark' : 'shield-outline'}
                    size={24}
                    color={tier.color}
                  />
                </View>
                <View style={styles.memberInfo}>
                  <View style={styles.memberHeader}>
                    <Text style={[styles.memberName, { color: tier.color }]}>{tier.name}</Text>
                    {isCurrentTier && (
                      <View style={styles.currentBadge}>
                        <Text style={styles.currentText}>Current</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.memberMin}>{tier.minPoints}+ points</Text>
                </View>
              </View>
              <View style={styles.perksList}>
                {tier.perks.map((perk, perkIdx) => (
                  <View key={perkIdx} style={styles.perkRow}>
                    <Ionicons name="checkmark-circle" size={16} color={isUnlocked ? COLORS.success : COLORS.textMuted} />
                    <Text style={[styles.perkText, !isUnlocked && styles.perkLocked]}>{perk}</Text>
                  </View>
                ))}
              </View>
            </Card>
          );
        })}
      </View>

      {/* How to Earn */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How to Earn Points</Text>
        <Card>
          {[
            { icon: 'cut-outline' as const, label: 'Every haircut', points: '+50 pts' },
            { icon: 'color-palette-outline' as const, label: 'Hair coloring service', points: '+100 pts' },
            { icon: 'sparkles-outline' as const, label: 'Spa treatment', points: '+75 pts' },
            { icon: 'people-outline' as const, label: 'Refer a friend', points: '+200 pts' },
            { icon: 'star-outline' as const, label: 'Leave a review', points: '+25 pts' },
          ].map((item, idx) => (
            <View key={idx} style={[styles.earnRow, idx > 0 && styles.earnBorder]}>
              <Ionicons name={item.icon} size={22} color={COLORS.amberGold} />
              <Text style={styles.earnLabel}>{item.label}</Text>
              <Text style={styles.earnPoints}>{item.points}</Text>
            </View>
          ))}
        </Card>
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
  headerSub: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  tierCard: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  tierBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierInfo: {
    flex: 1,
  },
  tierName: {
    fontSize: 20,
    color: COLORS.white,
    fontWeight: FONTS.bold,
  },
  tierPoints: {
    fontSize: 28,
    color: COLORS.amberGold,
    fontWeight: FONTS.bold,
  },
  progressSection: {
    gap: SPACING.sm,
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.inputBg,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.amberGold,
    borderRadius: 4,
  },
  progressText: {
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
    marginBottom: SPACING.md,
  },
  punchTitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  stampRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING.lg,
  },
  stamp: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stampFilled: {
    borderColor: COLORS.amberGold,
    backgroundColor: 'rgba(180,83,9,0.1)',
  },
  stampNum: {
    fontSize: 10,
    color: COLORS.textMuted,
    position: 'absolute',
    bottom: -16,
  },
  stampNumFilled: {
    color: COLORS.amberGold,
  },
  freeRewardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  rewardStamp: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  rewardText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  memberCard: {
    marginBottom: SPACING.sm,
  },
  memberCardActive: {},
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.sm,
  },
  memberBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberInfo: {
    flex: 1,
  },
  memberHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  memberName: {
    fontSize: 18,
    fontWeight: FONTS.bold,
  },
  currentBadge: {
    backgroundColor: 'rgba(180,83,9,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  currentText: {
    fontSize: 11,
    color: COLORS.amberGold,
    fontWeight: FONTS.semiBold,
  },
  memberMin: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  perksList: {
    gap: SPACING.xs,
    marginLeft: 64,
  },
  perkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  perkText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  perkLocked: {
    color: COLORS.textMuted,
  },
  earnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  earnBorder: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  earnLabel: {
    flex: 1,
    fontSize: 15,
    color: COLORS.white,
  },
  earnPoints: {
    fontSize: 14,
    color: COLORS.amberGold,
    fontWeight: FONTS.bold,
  },
});
