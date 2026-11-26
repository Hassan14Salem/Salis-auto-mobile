import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { THEME } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';

export const LanguageToggle: React.FC = () => {
  const { toggleLocale, t, isRTL } = useLocale();

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={t.switchLanguage}
      onPress={toggleLocale}
      style={[styles.button, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
      activeOpacity={0.7}
    >
      <Ionicons name="globe-outline" size={16} color={THEME.colors.primary} />
      <Text style={styles.text} numberOfLines={1}>{t.switchLanguage}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.full,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
  },
  text: {
    fontSize: THEME.typography.sizes.xs,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.primary,
  },
});
