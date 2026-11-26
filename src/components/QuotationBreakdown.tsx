import { Ionicons } from '@expo/vector-icons';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { THEME } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';
import type { ServiceLine } from '../types/jobCard';
import { calculateJobTotals, calculateLineTotalHalalas } from '../utils/money';

interface QuotationBreakdownProps {
  serviceLines: ReadonlyArray<ServiceLine>;
}

export const QuotationBreakdown: React.FC<QuotationBreakdownProps> = ({ serviceLines }) => {
  const { t, isRTL, getLocalizedText, formatMoney } = useLocale();

  const totals = useMemo(() => calculateJobTotals(serviceLines), [serviceLines]);

  const labourLines = useMemo(
    () => serviceLines.filter((line) => line.category === 'labor'),
    [serviceLines],
  );

  const partsLines = useMemo(
    () => serviceLines.filter((line) => line.category === 'parts'),
    [serviceLines],
  );

  const diagnosticsLines = useMemo(
    () => serviceLines.filter((line) => line.category === 'diagnostics'),
    [serviceLines],
  );

  const renderSection = (
    title: string,
    icon: keyof typeof Ionicons.glyphMap,
    lines: ReadonlyArray<ServiceLine>,
    emptyMessage: string,
  ) => (
    <View style={styles.section}>
      <View
        style={[
          styles.sectionHeader,
          {
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <Ionicons name={icon} size={18} color={THEME.colors.primary} />
        <Text style={[styles.sectionTitle, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
          {title} ({lines.length})
        </Text>
      </View>

      {lines.length === 0 ? (
        <Text style={[styles.emptyText, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
          {emptyMessage}
        </Text>
      ) : (
        <View style={styles.linesList}>
          {lines.map((line, index) => {
            const lineTotal = calculateLineTotalHalalas(line);
            return (
              <View
                key={line.id || index}
                style={[
                  styles.lineCard,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                  },
                ]}
              >
                <View
                  style={[
                    styles.lineMainRow,
                    {
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.lineName,
                      {
                        textAlign: isRTL ? 'right' : 'left',
                        writingDirection: isRTL ? 'rtl' : 'ltr',
                      },
                    ]}
                  >
                    {getLocalizedText(line.name)}
                  </Text>
                  <Text style={styles.lineTotalText}>{formatMoney(lineTotal)}</Text>
                </View>

                {/* Sub details: Qty x Unit Price */}
                <View
                  style={[
                    styles.lineSubRow,
                    {
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                >
                  <Text style={[styles.lineDetailText, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
                    {t.qty}: {line.quantity} × {formatMoney(line.unitPriceHalalas)}
                  </Text>
                  <View style={styles.categoryChip}>
                    <Text style={styles.categoryChipText}>{t.categories[line.category]}</Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* 1. Labour Items */}
      {renderSection(t.labourItemsTitle, 'construct-outline', labourLines, t.noLabourItems)}

      {/* 2. Parts Items */}
      {renderSection(t.partsItemsTitle, 'cube-outline', partsLines, t.noPartsItems)}

      {/* 3. Diagnostics Items (if present) */}
      {diagnosticsLines.length > 0 &&
        renderSection(
          t.diagnosticsItemsTitle,
          'speedometer-outline',
          diagnosticsLines,
          '—',
        )}

      {/* Financial Summary Box */}
      <View style={styles.summaryCard}>
        {/* Subtotal */}
        <View
          style={[
            styles.summaryRow,
            {
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          <Text style={[styles.summaryLabel, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
            {t.subtotal}
          </Text>
          <Text style={styles.summaryValue}>{formatMoney(totals.subtotalHalalas)}</Text>
        </View>

        {/* VAT 15% */}
        <View
          style={[
            styles.summaryRow,
            {
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          <Text style={[styles.summaryLabel, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
            {t.vatLabel}
          </Text>
          <Text style={styles.summaryValue}>{formatMoney(totals.vatHalalas)}</Text>
        </View>

        <View style={styles.summaryDivider} />

        {/* Grand Total */}
        <View
          style={[
            styles.grandTotalRow,
            {
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          <View style={{ flexShrink: 1, alignItems: isRTL ? 'flex-end' : 'flex-start' }}>
            <Text style={[styles.grandTotalLabel, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
              {t.grandTotal}
            </Text>
            <Text style={styles.vatNote}>
              {isRTL ? 'شامل ضريبة القيمة المضافة 15%' : 'Includes 15% VAT'}
            </Text>
          </View>
          <Text style={styles.grandTotalAmount}>{formatMoney(totals.totalHalalas)}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: THEME.spacing.lg,
  },
  section: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    ...THEME.shadows.card,
  },
  sectionHeader: {
    alignItems: 'center',
    gap: 8,
    marginBottom: THEME.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
    paddingBottom: THEME.spacing.sm,
  },
  sectionTitle: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
  },
  emptyText: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
    fontStyle: 'italic',
    paddingVertical: THEME.spacing.sm,
  },
  linesList: {
    gap: THEME.spacing.md,
  },
  lineCard: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.md,
    padding: THEME.spacing.md,
    borderWidth: 1,
    borderColor: THEME.colors.borderLight,
    width: '100%',
  },
  lineMainRow: {
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%',
    gap: 12,
  },
  lineName: {
    flex: 1,
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.text,
  },
  lineTotalText: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.primary,
  },
  lineSubRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: 6,
    gap: 8,
    flexWrap: 'wrap',
    rowGap: 4,
  },
  lineDetailText: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
    flexShrink: 1,
  },
  categoryChip: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: THEME.radii.sm,
    flexShrink: 0,
  },
  categoryChipText: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
    fontWeight: THEME.typography.weights.medium,
  },
  summaryCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.lg,
    borderWidth: 1.5,
    borderColor: THEME.colors.border,
    ...THEME.shadows.card,
  },
  summaryRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.sm,
  },
  summaryLabel: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
  },
  summaryValue: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.text,
  },
  summaryDivider: {
    height: 1.5,
    backgroundColor: THEME.colors.border,
    marginVertical: THEME.spacing.md,
  },
  grandTotalRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: THEME.spacing.xs,
    flexWrap: 'wrap',
    gap: 8,
  },
  grandTotalLabel: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
  },
  vatNote: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  grandTotalAmount: {
    fontSize: THEME.typography.sizes.xl,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.primary,
    flexShrink: 0,
  },
});
