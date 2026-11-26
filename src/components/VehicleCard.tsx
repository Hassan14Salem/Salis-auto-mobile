import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { THEME } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';
import type { JobCardDetail } from '../types/jobCard';
import { StatusBadge } from './StatusBadge';

interface VehicleCardProps {
  jobCard: JobCardDetail;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ jobCard }) => {
  const { t, isRTL, getLocalizedText } = useLocale();

  const vehicleName = `${getLocalizedText(jobCard.vehicle.make)} ${getLocalizedText(
    jobCard.vehicle.model,
  )}`;
  const plateText = getLocalizedText(jobCard.vehicle.plateNumber);
  const customerName = getLocalizedText(jobCard.customerName);

  return (
    <View style={styles.card}>
      {/* Header with Job Number & Status Badge */}
      <View style={[styles.topRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <View style={{ alignItems: isRTL ? 'flex-end' : 'flex-start', flexShrink: 1 }}>
          <Text style={[styles.label, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
            {t.jobNumber}
          </Text>
          <Text
            style={[styles.jobNumber, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}
            numberOfLines={1}
          >
            {jobCard.jobNumber}
          </Text>
        </View>
        <StatusBadge stage={jobCard.stage} size="md" />
      </View>

      <View style={styles.divider} />

      {/* Vehicle Big Banner */}
      <View
        style={[
          styles.vehicleRow,
          {
            flexDirection: isRTL ? 'row-reverse' : 'row',
            justifyContent: 'space-between',
          },
        ]}
      >
        <View style={{ flex: 1, minWidth: 140, alignItems: isRTL ? 'flex-end' : 'flex-start' }}>
          <Text
            style={[styles.vehicleTitle, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}
            numberOfLines={2}
          >
            {vehicleName}
          </Text>
          <Text style={[styles.vehicleYear, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
            {t.vehicleYear}: {jobCard.vehicle.year}
          </Text>
        </View>

        {/* Plate Number Plate-Style Badge */}
        <View style={styles.plateContainer}>
          <View style={styles.plateHeader}>
            <Text style={styles.plateKsa}>KSA 🇸🇦</Text>
          </View>
          <Text style={styles.plateText} numberOfLines={1}>{plateText}</Text>
        </View>
      </View>

      {/* Customer Info row */}
      <View
        style={[
          styles.metaRow,
          {
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <Ionicons name="person-circle-outline" size={18} color={THEME.colors.textMuted} />
        <Text style={[styles.metaLabel, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
          {t.customer}:
        </Text>
        <Text
          style={[
            styles.metaValue,
            {
              writingDirection: isRTL ? 'rtl' : 'ltr',
              flex: 1,
              textAlign: isRTL ? 'right' : 'left',
            },
          ]}
          numberOfLines={1}
        >
          {customerName}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    ...THEME.shadows.card,
  },
  topRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  label: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
    fontWeight: THEME.typography.weights.medium,
  },
  jobNumber: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.primary,
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: THEME.colors.borderLight,
    marginVertical: THEME.spacing.md,
  },
  vehicleRow: {
    alignItems: 'center',
    gap: 12,
    marginBottom: THEME.spacing.md,
    flexWrap: 'wrap',
  },
  vehicleTitle: {
    fontSize: THEME.typography.sizes.xl,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
  },
  vehicleYear: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  plateContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: THEME.radii.sm,
    borderWidth: 1.5,
    borderColor: THEME.colors.text,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignItems: 'center',
    minWidth: 90,
    flexShrink: 0,
  },
  plateHeader: {
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    width: '100%',
    alignItems: 'center',
    paddingBottom: 2,
    marginBottom: 2,
  },
  plateKsa: {
    fontSize: 9,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.textMuted,
    letterSpacing: 1,
  },
  plateText: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
    textAlign: 'center',
  },
  metaRow: {
    alignItems: 'center',
    gap: 6,
    paddingTop: THEME.spacing.xs,
    flexWrap: 'wrap',
  },
  metaLabel: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
  },
  metaValue: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.text,
  },
});
