import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { THEME } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';

export const LoadingSkeleton: React.FC = () => {
  const { t, isRTL } = useLocale();

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={THEME.colors.primary} />
      <Text
        style={[
          styles.text,
          {
            writingDirection: isRTL ? 'rtl' : 'ltr',
          },
        ]}
      >
        {t.loadingJob}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: THEME.spacing.xxxl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: THEME.spacing.md,
    minHeight: 280,
  },
  text: {
    fontSize: THEME.typography.sizes.base,
    color: THEME.colors.textMuted,
    fontWeight: THEME.typography.weights.medium,
  },
});
