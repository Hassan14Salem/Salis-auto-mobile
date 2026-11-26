import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { THEME } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';
import { getApiBaseUrl } from '../services/config';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  isNetworkError?: boolean;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message,
  onRetry,
  isNetworkError,
}) => {
  const { t, isRTL } = useLocale();
  const currentApiUrl = getApiBaseUrl();

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons
          name={isNetworkError ? 'cloud-offline-outline' : 'alert-circle-outline'}
          size={44}
          color={THEME.colors.danger}
        />
      </View>

      <Text
        style={[
          styles.title,
          {
            writingDirection: isRTL ? 'rtl' : 'ltr',
            textAlign: 'center',
          },
        ]}
      >
        {isNetworkError ? t.networkError : t.errorLoadingTitle}
      </Text>

      <Text
        style={[
          styles.message,
          {
            writingDirection: isRTL ? 'rtl' : 'ltr',
            textAlign: 'center',
          },
        ]}
      >
        {message || t.errorLoadingMessage}
      </Text>

      {/* Network / LAN guidance card for physical devices */}
      <View style={styles.lanTipCard}>
        <View
          style={[
            styles.tipHeaderRow,
            {
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          <Ionicons name="information-circle-outline" size={18} color="#1E40AF" />
          <Text style={[styles.tipTitle, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
            {t.networkHelpTitle}
          </Text>
        </View>
        <Text
          style={[
            styles.tipText,
            {
              writingDirection: isRTL ? 'rtl' : 'ltr',
              textAlign: isRTL ? 'right' : 'left',
            },
          ]}
        >
          {t.networkHelpTip}
        </Text>
        <View style={styles.codeSnippet}>
          <Text style={styles.codeText}>Current API: {currentApiUrl}</Text>
        </View>
      </View>

      {onRetry && (
        <TouchableOpacity
          style={[
            styles.retryButton,
            {
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
          onPress={onRetry}
          activeOpacity={0.8}
        >
          <Ionicons name="refresh-outline" size={20} color="#FFFFFF" />
          <Text style={styles.retryButtonText}>{t.retry}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: THEME.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginVertical: THEME.spacing.lg,
    maxWidth: 540,
    width: '100%',
    alignSelf: 'center',
    ...THEME.shadows.card,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: THEME.colors.dangerLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: THEME.spacing.md,
  },
  title: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.xs,
  },
  message: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
    lineHeight: 21,
    marginBottom: THEME.spacing.lg,
  },
  lanTipCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    padding: THEME.spacing.md,
    width: '100%',
    marginBottom: THEME.spacing.lg,
  },
  tipHeaderRow: {
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  tipTitle: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: THEME.typography.weights.bold,
    color: '#1E40AF',
  },
  tipText: {
    fontSize: THEME.typography.sizes.xs,
    color: '#1E3A8A',
    lineHeight: 18,
  },
  codeSnippet: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.radii.sm,
    marginTop: 6,
  },
  codeText: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: '#1E40AF',
  },
  retryButton: {
    backgroundColor: THEME.colors.primary,
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.xxl,
    borderRadius: THEME.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minWidth: 140,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.bold,
  },
});
