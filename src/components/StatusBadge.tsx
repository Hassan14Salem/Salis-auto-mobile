import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { STAGE_CONFIG } from '../constants/stages';
import { THEME } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';
import type { JobStage } from '../types/jobCard';

interface StatusBadgeProps {
  stage: JobStage;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ stage, size = 'md' }) => {
  const { t, isRTL } = useLocale();
  const config = STAGE_CONFIG[stage] ?? STAGE_CONFIG.CHECKED_IN;
  const stageName = t.stages[stage] ?? stage;

  const sizeStyles = {
    sm: { paddingVertical: 2, paddingHorizontal: 8, fontSize: THEME.typography.sizes.xs },
    md: { paddingVertical: 4, paddingHorizontal: 12, fontSize: THEME.typography.sizes.sm },
    lg: { paddingVertical: 6, paddingHorizontal: 16, fontSize: THEME.typography.sizes.base },
  }[size];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: config.badgeBg,
          borderColor: config.badgeBorder,
          paddingVertical: sizeStyles.paddingVertical,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          flexDirection: isRTL ? 'row-reverse' : 'row',
        },
      ]}
    >
      <View style={[styles.dot, { backgroundColor: config.badgeText }]} />
      <Text
        style={[
          styles.text,
          {
            color: config.badgeText,
            fontSize: sizeStyles.fontSize,
            writingDirection: isRTL ? 'rtl' : 'ltr',
          },
        ]}
        numberOfLines={1}
      >
        {stageName}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: THEME.radii.full,
    borderWidth: 1,
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  text: {
    fontWeight: THEME.typography.weights.semibold,
  },
});
