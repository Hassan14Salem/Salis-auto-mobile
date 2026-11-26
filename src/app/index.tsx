import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { ErrorState } from '../components/ErrorState';
import { JobProgressTracker } from '../components/JobProgressTracker';
import { LanguageToggle } from '../components/LanguageToggle';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { QuotationBreakdown } from '../components/QuotationBreakdown';
import { VehicleCard } from '../components/VehicleCard';
import { WorkshopInfoCard } from '../components/WorkshopInfoCard';
import { DEMO_JOB_CARD_ID } from '../constants/stages';
import { THEME } from '../constants/theme';
import { useJobCard } from '../hooks/useJobCard';
import { useQuoteDecision } from '../hooks/useQuoteDecision';
import { useResetJobCard } from '../hooks/useResetJobCard';
import { useLocale } from '../i18n/LocaleContext';

export default function TrackMyRepairScreen() {
  const { t, isRTL, formatMoney } = useLocale();
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 360;

  // Fetch the seeded demo Job Card (jc-103)
  const {
    data: jobCard,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useJobCard(DEMO_JOB_CARD_ID);

  const quoteDecisionMutation = useQuoteDecision();
  const resetMutation = useResetJobCard();

  // Confirmation modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [decisionType, setDecisionType] = useState<'approve' | 'reject'>('approve');
  const [actionError, setActionError] = useState<string | null>(null);
  const [showQuotationDetails, setShowQuotationDetails] = useState(false);

  const handleOpenApproveModal = () => {
    setActionError(null);
    setDecisionType('approve');
    setModalVisible(true);
  };

  const handleOpenRejectModal = () => {
    setActionError(null);
    setDecisionType('reject');
    setModalVisible(true);
  };

  const handleConfirmDecision = async () => {
    if (!jobCard) return;

    try {
      setActionError(null);
      await quoteDecisionMutation.mutateAsync({
        jobCardId: jobCard.id,
        decision: decisionType,
      });
      setModalVisible(false);
    } catch (err: unknown) {
      setModalVisible(false);
      const message =
        err instanceof Error ? err.message : t.quoteActionErrorMessage;
      setActionError(message);
    }
  };

  const isAwaitingApproval = jobCard?.stage === 'AWAITING_APPROVAL';
  const isInRepair = jobCard?.stage === 'IN_REPAIR';
  const isReadyForDelivery = jobCard?.stage === 'READY_FOR_DELIVERY';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <View
          style={[
            styles.topBarInner,
            {
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          <View
            style={[
              styles.brandContainer,
              {
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <View style={styles.brandIconWrapper}>
              <Ionicons name="car-sport" size={22} color={THEME.colors.primary} />
            </View>
            <View style={{ flex: 1, minWidth: 0, alignItems: isRTL ? 'flex-end' : 'flex-start' }}>
              <Text
                style={[styles.brandTitle, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}
                numberOfLines={1}
              >
                {t.appName}
              </Text>
              <Text
                style={[styles.brandSubtitle, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {t.trackMyRepair}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.headerActions,
              {
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <TouchableOpacity
              style={styles.refreshIconButton}
              onPress={() => refetch()}
              disabled={isLoading || isRefetching}
              accessibilityRole="button"
              accessibilityLabel={t.refresh}
            >
              <Ionicons
                name="refresh-outline"
                size={20}
                color={THEME.colors.textMuted}
              />
            </TouchableOpacity>
            <LanguageToggle />
          </View>
        </View>
      </View>

      {/* Screen Body */}
      {isLoading ? (
        <LoadingSkeleton />
      ) : isError || !jobCard ? (
        <ErrorState
          message={error?.message}
          onRetry={() => {
            refetch();
          }}
        />
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={() => {
                refetch();
              }}
              colors={[THEME.colors.primary]}
              tintColor={THEME.colors.primary}
            />
          }
        >
          {/* Action Error Banner */}
          {actionError && (
            <View
              style={[
                styles.errorAlertBanner,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <Ionicons name="alert-circle" size={20} color={THEME.colors.danger} />
              <Text
                style={[
                  styles.errorAlertText,
                  {
                    writingDirection: isRTL ? 'rtl' : 'ltr',
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              >
                {actionError}
              </Text>
            </View>
          )}

          {/* 1. Vehicle and Job Summary Card */}
          <VehicleCard jobCard={jobCard} />

          {/* 2. Quotation Decision Section (Prominent when AWAITING_APPROVAL) */}
          {isAwaitingApproval && (
            <View style={styles.quotationDecisionSection}>
              {/* Service Lines & Pricing Breakdown */}
              <QuotationBreakdown serviceLines={jobCard.serviceLines} />

              {/* Approve & Reject Buttons */}
              <View
                style={[
                  styles.actionButtonsRow,
                  {
                    flexDirection: isSmallScreen
                      ? 'column'
                      : isRTL
                        ? 'row-reverse'
                        : 'row',
                  },
                ]}
              >
                <TouchableOpacity
                  style={[
                    styles.decisionBtn,
                    styles.approveBtn,
                    quoteDecisionMutation.isPending && styles.btnDisabled,
                  ]}
                  onPress={handleOpenApproveModal}
                  disabled={quoteDecisionMutation.isPending}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={t.approveQuote}
                >
                  {quoteDecisionMutation.isPending && decisionType === 'approve' ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <>
                      <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" />
                      <Text
                        style={styles.approveBtnText}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.85}
                      >
                        {t.approveQuote}
                      </Text>
                    </>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.decisionBtn,
                    styles.rejectBtn,
                    quoteDecisionMutation.isPending && styles.btnDisabled,
                  ]}
                  onPress={handleOpenRejectModal}
                  disabled={quoteDecisionMutation.isPending}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={t.rejectQuote}
                >
                  {quoteDecisionMutation.isPending && decisionType === 'reject' ? (
                    <ActivityIndicator size="small" color={THEME.colors.danger} />
                  ) : (
                    <>
                      <Ionicons name="close-circle" size={18} color={THEME.colors.danger} />
                      <Text
                        style={styles.rejectBtnText}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.85}
                      >
                        {t.rejectQuote}
                      </Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Approved Status Banner */}
          {isInRepair && (
            <View style={styles.approvedBanner}>
              <View
                style={[
                  styles.statusBannerRow,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <Ionicons name="checkmark-done-circle" size={24} color={THEME.colors.success} />
                <View style={{ flex: 1, alignItems: isRTL ? 'flex-end' : 'flex-start' }}>
                  <Text
                    style={[
                      styles.statusBannerTitle,
                      { writingDirection: isRTL ? 'rtl' : 'ltr' },
                    ]}
                  >
                    {t.quoteApprovedBanner}
                  </Text>
                  <Text
                    style={[
                      styles.statusBannerDesc,
                      { writingDirection: isRTL ? 'rtl' : 'ltr' },
                    ]}
                  >
                    {t.stageDescriptions.IN_REPAIR}
                  </Text>
                </View>
              </View>

              {/* Toggle quotation details */}
              <TouchableOpacity
                style={[
                  styles.toggleDetailsBtn,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
                onPress={() => setShowQuotationDetails(!showQuotationDetails)}
              >
                <Text style={styles.toggleDetailsText}>
                  {showQuotationDetails ? t.close : t.quotationTitle} (
                  {formatMoney(jobCard.totalHalalas)})
                </Text>
                <Ionicons
                  name={showQuotationDetails ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color={THEME.colors.primary}
                />
              </TouchableOpacity>

              {showQuotationDetails && (
                <View style={{ marginTop: THEME.spacing.md }}>
                  <QuotationBreakdown serviceLines={jobCard.serviceLines} />
                </View>
              )}

              {/* Reset Demo State Button */}
              <TouchableOpacity
                style={[
                  styles.resetDemoBtn,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                  resetMutation.isPending && styles.btnDisabled,
                ]}
                onPress={() => resetMutation.mutate(jobCard.id)}
                disabled={resetMutation.isPending}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel={t.resetDemoAction}
              >
                {resetMutation.isPending ? (
                  <ActivityIndicator size="small" color={THEME.colors.primary} />
                ) : (
                  <>
                    <Ionicons name="reload-circle-outline" size={18} color={THEME.colors.primary} />
                    <Text style={styles.resetDemoBtnText}>{t.resetDemoAction}</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          )}

          {/* Ready For Delivery Banner */}
          {isReadyForDelivery && (
            <View style={styles.readyBanner}>
              <View
                style={[
                  styles.statusBannerRow,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <Ionicons name="flag" size={24} color="#047857" />
                <View style={{ flex: 1, alignItems: isRTL ? 'flex-end' : 'flex-start' }}>
                  <Text
                    style={[
                      styles.statusBannerTitle,
                      { writingDirection: isRTL ? 'rtl' : 'ltr', color: '#047857' },
                    ]}
                  >
                    {t.stages.READY_FOR_DELIVERY}
                  </Text>
                  <Text
                    style={[
                      styles.statusBannerDesc,
                      { writingDirection: isRTL ? 'rtl' : 'ltr' },
                    ]}
                  >
                    {t.stageDescriptions.READY_FOR_DELIVERY}
                  </Text>
                </View>
              </View>

              {/* Toggle quotation details */}
              <TouchableOpacity
                style={[
                  styles.toggleDetailsBtn,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
                onPress={() => setShowQuotationDetails(!showQuotationDetails)}
              >
                <Text style={styles.toggleDetailsText}>
                  {showQuotationDetails ? t.close : t.quotationTitle} (
                  {formatMoney(jobCard.totalHalalas)})
                </Text>
                <Ionicons
                  name={showQuotationDetails ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color={THEME.colors.primary}
                />
              </TouchableOpacity>

              {showQuotationDetails && (
                <View style={{ marginTop: THEME.spacing.md }}>
                  <QuotationBreakdown serviceLines={jobCard.serviceLines} />
                </View>
              )}

              {/* Reset Demo State Button */}
              <TouchableOpacity
                style={[
                  styles.resetDemoBtn,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                  resetMutation.isPending && styles.btnDisabled,
                ]}
                onPress={() => resetMutation.mutate(jobCard.id)}
                disabled={resetMutation.isPending}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel={t.resetDemoAction}
              >
                {resetMutation.isPending ? (
                  <ActivityIndicator size="small" color={THEME.colors.primary} />
                ) : (
                  <>
                    <Ionicons name="reload-circle-outline" size={18} color={THEME.colors.primary} />
                    <Text style={styles.resetDemoBtnText}>{t.resetDemoAction}</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          )}

          {/* 3. Six-Stage Vertical Progress Tracker */}
          <JobProgressTracker jobCard={jobCard} />

          {/* 4. Workshop and Technician Information */}
          <WorkshopInfoCard
            technicianName={jobCard.technicianName}
            notes={jobCard.notes}
          />
        </ScrollView>
      )}

      {/* Confirmation Modal */}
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
    backgroundColor: THEME.colors.background,
  },
  topBar: {
    backgroundColor: THEME.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    ...THEME.shadows.card,
  },
  topBarInner: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.md,
    maxWidth: 680,
    width: '100%',
    alignSelf: 'center',
  },
  brandContainer: {
    alignItems: 'center',
    gap: THEME.spacing.sm,
  },
  brandIconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: THEME.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  brandTitle: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
  },
  brandSubtitle: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
  },
  headerActions: {
    alignItems: 'center',
    gap: THEME.spacing.sm,
    flexShrink: 0,
  },
  refreshIconButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: THEME.colors.surface,
    flexShrink: 0,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: THEME.spacing.lg,
    gap: THEME.spacing.lg,
    paddingBottom: THEME.spacing.xxl * 2,
    maxWidth: 680,
    width: '100%',
    alignSelf: 'center',
  },
  errorAlertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
    backgroundColor: THEME.colors.dangerLight,
    borderColor: THEME.colors.dangerBorder,
    borderWidth: 1,
    padding: THEME.spacing.md,
    borderRadius: THEME.radii.md,
  },
  errorAlertText: {
    flex: 1,
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.danger,
    fontWeight: THEME.typography.weights.medium,
  },
  quotationDecisionSection: {
    gap: THEME.spacing.md,
  },
  actionButtonsRow: {
    gap: THEME.spacing.md,
  },
  decisionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: THEME.spacing.xs,
    paddingVertical: 12,
    paddingHorizontal: THEME.spacing.md,
    borderRadius: THEME.radii.md,
    minHeight: 46,
  },
  approveBtn: {
    backgroundColor: THEME.colors.success,
  },
  approveBtnText: {
    color: '#FFFFFF',
    fontWeight: THEME.typography.weights.bold,
    fontSize: THEME.typography.sizes.sm,
  },
  rejectBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: THEME.colors.danger,
  },
  rejectBtnText: {
    color: THEME.colors.danger,
    fontWeight: THEME.typography.weights.bold,
    fontSize: THEME.typography.sizes.sm,
  },
  btnDisabled: {
    opacity: 0.6,
  },
  approvedBanner: {
    backgroundColor: THEME.colors.successLight,
    borderWidth: 1,
    borderColor: THEME.colors.successBorder,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.lg,
    gap: THEME.spacing.sm,
  },
  readyBanner: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.lg,
    gap: THEME.spacing.sm,
  },
  statusBannerRow: {
    alignItems: 'center',
    gap: THEME.spacing.md,
  },
  statusBannerTitle: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.success,
  },
  statusBannerDesc: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  toggleDetailsBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: THEME.spacing.xs,
    paddingTop: THEME.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.05)',
  },
  toggleDetailsText: {
    fontSize: THEME.typography.sizes.xs,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.primary,
  },
  resetDemoBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: THEME.spacing.xs,
    paddingVertical: 10,
    paddingHorizontal: THEME.spacing.md,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.primaryLight,
    backgroundColor: THEME.colors.surface,
    marginTop: THEME.spacing.xs,
  },
  resetDemoBtnText: {
    fontSize: THEME.typography.sizes.xs,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.primary,
  },
});
