import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { ErrorState } from '../components/ErrorState';
import { LanguageToggle } from '../components/LanguageToggle';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { QuotationBreakdown } from '../components/QuotationBreakdown';
import { StatusBadge } from '../components/StatusBadge';
import { THEME } from '../constants/theme';
import { useJobCard } from '../hooks/useJobCard';
import { useQuoteDecision } from '../hooks/useQuoteDecision';
import { useLocale } from '../i18n/LocaleContext';

export default function QuotationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, isRTL, getLocalizedText } = useLocale();

  const {
    data: jobCard,
    isLoading,
    isError,
    error,
    refetch,
  } = useJobCard(id);

  const quoteDecisionMutation = useQuoteDecision();

  // Confirmation modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [decisionType, setDecisionType] = useState<'approve' | 'reject'>('approve');

  // Trigger modal
  const promptApprove = () => {
    setDecisionType('approve');
    setModalVisible(true);
  };

  const promptReject = () => {
    setDecisionType('reject');
    setModalVisible(true);
  };

  // Perform decision submission
  const handleConfirmDecision = async () => {
    if (!jobCard) return;

    try {
      await quoteDecisionMutation.mutateAsync({
        jobCardId: jobCard.id,
        decision: decisionType,
      });
      setModalVisible(false);
    } catch {
      // Handled by mutation error state
    }
  };

  const isAwaitingApproval = jobCard?.stage === 'AWAITING_APPROVAL';
  const isDecisionSubmitted =
    jobCard?.stage === 'IN_REPAIR' || jobCard?.stage === 'READY_FOR_DELIVERY';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* Top Navigation Bar */}
      <View
        style={[
          styles.topBar,
          {
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel={t.backToHome}
        >
          <Ionicons
            name={isRTL ? 'chevron-forward' : 'chevron-back'}
            size={24}
            color={THEME.colors.text}
          />
        </TouchableOpacity>

        <View style={{ flex: 1, alignItems: isRTL ? 'flex-end' : 'flex-start' }}>
          <Text style={[styles.screenTitle, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
            {t.quotationTitle}
          </Text>
          <Text style={[styles.screenSubtitle, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
            {jobCard?.jobNumber ?? ''}
          </Text>
        </View>

        <LanguageToggle />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {isLoading ? (
          <LoadingSkeleton />
        ) : isError || !jobCard ? (
          <ErrorState
            message={error?.message}
            onRetry={refetch}
          />
        ) : (
          <View style={styles.contentStack}>
            {/* Vehicle & Stage Header Card */}
            <View style={styles.headerCard}>
              <View
                style={[
                  styles.headerRow,
                  {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                  },
                ]}
              >
                <View style={{ flex: 1, alignItems: isRTL ? 'flex-end' : 'flex-start' }}>
                  <Text
                    style={[styles.vehicleName, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}
                  >
                    {getLocalizedText(jobCard.vehicle.make)}{' '}
                    {getLocalizedText(jobCard.vehicle.model)} ({jobCard.vehicle.year})
                  </Text>
                  <Text
                    style={[styles.plateNumber, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}
                  >
                    {getLocalizedText(jobCard.vehicle.plateNumber)}
                  </Text>
                </View>

                <StatusBadge stage={jobCard.stage} size="md" />
              </View>
            </View>

            {/* Success banner if approved or rejected */}
            {quoteDecisionMutation.isSuccess && (
              <View
                style={[
                  styles.statusBanner,
                  styles.statusBannerSuccess,
                  {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                  },
                ]}
              >
                <Ionicons name="checkmark-circle" size={22} color={THEME.colors.success} />
                <Text
                  style={[
                    styles.statusBannerText,
                    {
                      writingDirection: isRTL ? 'rtl' : 'ltr',
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {decisionType === 'approve'
                    ? t.quoteApprovedBanner
                    : t.quoteRejectedBanner}
                </Text>
              </View>
            )}

            {/* Error banner if mutation failed */}
            {quoteDecisionMutation.isError && (
              <View
                style={[
                  styles.statusBanner,
                  styles.statusBannerError,
                  {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                  },
                ]}
              >
                <Ionicons name="alert-circle" size={22} color={THEME.colors.danger} />
                <Text
                  style={[
                    styles.statusBannerTextError,
                    {
                      writingDirection: isRTL ? 'rtl' : 'ltr',
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {quoteDecisionMutation.error?.message || t.quoteActionErrorMessage}
                </Text>
              </View>
            )}

            {/* If stage has already advanced past awaiting approval */}
            {!isAwaitingApproval && !quoteDecisionMutation.isSuccess && (
              <View
                style={[
                  styles.statusBanner,
                  styles.statusBannerNeutral,
                  {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                  },
                ]}
              >
                <Ionicons name="information-circle-outline" size={22} color={THEME.colors.primary} />
                <Text
                  style={[
                    styles.statusBannerTextNeutral,
                    {
                      writingDirection: isRTL ? 'rtl' : 'ltr',
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {t.quoteDecisionMade} ({t.currentStage}: {t.stages[jobCard.stage]})
                </Text>
              </View>
            )}

            {/* Quotation Breakdown (Labour, Parts, Subtotal, VAT 15%, Total) */}
            <QuotationBreakdown serviceLines={jobCard.serviceLines} />

            {/* Action Buttons: Only active when stage is AWAITING_APPROVAL */}
            {isAwaitingApproval && (
              <View style={styles.actionsContainer}>
                <TouchableOpacity
                  style={[styles.actionBtn, styles.approveBtn]}
                  onPress={promptApprove}
                  disabled={quoteDecisionMutation.isPending}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={t.approveQuote}
                >
                  {quoteDecisionMutation.isPending && decisionType === 'approve' ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <>
                      <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
                      <Text style={styles.actionBtnText}>{t.approveQuote}</Text>
                    </>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionBtn, styles.rejectBtn]}
                  onPress={promptReject}
                  disabled={quoteDecisionMutation.isPending}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={t.rejectQuote}
                >
                  {quoteDecisionMutation.isPending && decisionType === 'reject' ? (
                    <ActivityIndicator size="small" color="#DC2626" />
                  ) : (
                    <>
                      <Ionicons name="close-circle-outline" size={20} color="#DC2626" />
                      <Text style={styles.rejectBtnText}>{t.rejectQuote}</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Confirmation Dialog */}
      <ConfirmationModal
        visible={modalVisible}
        type={decisionType}
        isLoading={quoteDecisionMutation.isPending}
        onConfirm={handleConfirmDecision}
        onCancel={() => setModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.surface,
  },
  topBar: {
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.md,
    backgroundColor: THEME.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    padding: 6,
    borderRadius: THEME.radii.full,
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  screenTitle: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
  },
  screenSubtitle: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.primary,
    fontWeight: THEME.typography.weights.semibold,
  },
  scrollContent: {
    padding: THEME.spacing.lg,
    paddingBottom: THEME.spacing.xxxl,
    backgroundColor: THEME.colors.background,
  },
  contentStack: {
    gap: THEME.spacing.lg,
  },
  headerCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    ...THEME.shadows.card,
  },
  headerRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  vehicleName: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
  },
  plateNumber: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  statusBanner: {
    borderRadius: THEME.radii.md,
    padding: THEME.spacing.md,
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
  },
  statusBannerSuccess: {
    backgroundColor: THEME.colors.successLight,
    borderColor: THEME.colors.successBorder,
  },
  statusBannerText: {
    flex: 1,
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.success,
    fontWeight: THEME.typography.weights.semibold,
    lineHeight: 20,
  },
  statusBannerError: {
    backgroundColor: THEME.colors.dangerLight,
    borderColor: THEME.colors.dangerBorder,
  },
  statusBannerTextError: {
    flex: 1,
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.danger,
    fontWeight: THEME.typography.weights.semibold,
    lineHeight: 20,
  },
  statusBannerNeutral: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  statusBannerTextNeutral: {
    flex: 1,
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.primary,
    fontWeight: THEME.typography.weights.semibold,
  },
  actionsContainer: {
    gap: 12,
    marginTop: THEME.spacing.md,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: THEME.spacing.lg,
    borderRadius: THEME.radii.md,
    gap: 8,
    minHeight: 52,
    ...THEME.shadows.card,
  },
  approveBtn: {
    backgroundColor: THEME.colors.success,
  },
  actionBtnText: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.bold,
    color: '#FFFFFF',
  },
  rejectBtn: {
    backgroundColor: THEME.colors.surface,
    borderWidth: 1.5,
    borderColor: THEME.colors.danger,
  },
  rejectBtnText: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.danger,
  },
});
