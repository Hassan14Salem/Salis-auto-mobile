import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { THEME } from '../constants/theme';
import { WORKSHOP_INFO } from '../constants/workshop';
import { useLocale } from '../i18n/LocaleContext';
import type { LocalizedText } from '../types/jobCard';

interface WorkshopInfoCardProps {
  technicianName?: LocalizedText;
  notes?: LocalizedText;
}

export const WorkshopInfoCard: React.FC<WorkshopInfoCardProps> = ({
  technicianName,
  notes,
}) => {
  const { t, isRTL, getLocalizedText } = useLocale();
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 360;

  const handleCall = () => {
    Linking.openURL(`tel:${WORKSHOP_INFO.phone}`).catch(() => {});
  };

  const handleWhatsapp = () => {
    const cleanNumber = WORKSHOP_INFO.whatsapp.replace(/[^0-9]/g, '');
    Linking.openURL(`https://wa.me/${cleanNumber}`).catch(() => {});
  };

  return (
    <View style={styles.card}>
      {/* Technician Info (if assigned) */}
      {technicianName && (
        <View style={styles.technicianSection}>
          <View
            style={[
              styles.sectionHeaderRow,
              {
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <Ionicons name="construct-outline" size={18} color={THEME.colors.primary} />
            <Text style={[styles.sectionTitle, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
              {t.assignedTechnician}
            </Text>
          </View>
          <View
            style={[
              styles.techDetailsRow,
              {
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <View style={styles.avatar}>
              <Ionicons name="person" size={20} color={THEME.colors.primary} />
            </View>
            <View style={{ flex: 1, alignItems: isRTL ? 'flex-end' : 'flex-start' }}>
              <Text style={[styles.techName, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
                {getLocalizedText(technicianName)}
              </Text>
              <Text style={[styles.techRole, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
                {isRTL ? 'كبير فنيي الصيانة المعتمد' : 'Certified Senior Technician'}
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Customer Reception Notes (if present) */}
      {notes && (
        <View style={styles.notesSection}>
          <View
            style={[
              styles.sectionHeaderRow,
              {
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <Ionicons name="document-text-outline" size={18} color={THEME.colors.primary} />
            <Text style={[styles.sectionTitle, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
              {t.receptionNotes}
            </Text>
          </View>
          <Text
            style={[
              styles.notesText,
              {
                writingDirection: isRTL ? 'rtl' : 'ltr',
                textAlign: isRTL ? 'right' : 'left',
              },
            ]}
          >
            {getLocalizedText(notes)}
          </Text>
        </View>
      )}

      <View style={styles.divider} />

      {/* Workshop Details Header */}
      <View
        style={[
          styles.sectionHeaderRow,
          {
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <Ionicons name="business-outline" size={18} color={THEME.colors.primary} />
        <Text style={[styles.sectionTitle, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
          {t.workshopInfoTitle}
        </Text>
      </View>

      <Text
        style={[
          styles.workshopName,
          {
            writingDirection: isRTL ? 'rtl' : 'ltr',
            textAlign: isRTL ? 'right' : 'left',
          },
        ]}
      >
        {getLocalizedText(WORKSHOP_INFO.name)}
      </Text>

      <Text
        style={[
          styles.workshopAddress,
          {
            writingDirection: isRTL ? 'rtl' : 'ltr',
            textAlign: isRTL ? 'right' : 'left',
          },
        ]}
      >
        {getLocalizedText(WORKSHOP_INFO.address)}
      </Text>

      <View
        style={[
          styles.hoursRow,
          {
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <Ionicons name="time-outline" size={15} color={THEME.colors.textMuted} />
        <Text style={[styles.hoursText, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
          {getLocalizedText(WORKSHOP_INFO.workingHours)}
        </Text>
      </View>

      {/* Action buttons: Phone Call & WhatsApp */}
      <View
        style={[
          styles.contactButtonsRow,
          {
            flexDirection: isSmallScreen ? 'column' : (isRTL ? 'row-reverse' : 'row'),
          },
        ]}
      >
        <TouchableOpacity
          style={[styles.contactButton, styles.callButton]}
          onPress={handleCall}
          activeOpacity={0.7}
        >
          <Ionicons name="call-outline" size={18} color={THEME.colors.primary} />
          <Text
            style={styles.callButtonText}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            {t.callWorkshop}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.contactButton, styles.whatsappButton]}
          onPress={handleWhatsapp}
          activeOpacity={0.7}
        >
          <Ionicons name="logo-whatsapp" size={18} color="#059669" />
          <Text
            style={styles.whatsappButtonText}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            {t.whatsappWorkshop}
          </Text>
        </TouchableOpacity>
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
  technicianSection: {
    marginBottom: THEME.spacing.md,
  },
  sectionHeaderRow: {
    alignItems: 'center',
    gap: 8,
    marginBottom: THEME.spacing.sm,
  },
  sectionTitle: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
  },
  techDetailsRow: {
    alignItems: 'center',
    gap: 12,
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.md,
    padding: THEME.spacing.md,
    flexWrap: 'wrap',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  techName: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
  },
  techRole: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  notesSection: {
    marginTop: THEME.spacing.sm,
    marginBottom: THEME.spacing.md,
  },
  notesText: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.text,
    lineHeight: 20,
    backgroundColor: '#FEF9C3',
    padding: THEME.spacing.md,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: '#FEF08A',
  },
  divider: {
    height: 1,
    backgroundColor: THEME.colors.borderLight,
    marginVertical: THEME.spacing.md,
  },
  workshopName: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.text,
    marginBottom: 4,
  },
  workshopAddress: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
    marginBottom: 8,
    lineHeight: 19,
  },
  hoursRow: {
    alignItems: 'center',
    gap: 6,
    marginBottom: THEME.spacing.md,
    flexWrap: 'wrap',
  },
  hoursText: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
    flexShrink: 1,
  },
  contactButtonsRow: {
    gap: 10,
    marginTop: THEME.spacing.xs,
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.sm,
    borderRadius: THEME.radii.md,
    gap: 8,
    borderWidth: 1,
    minHeight: 46,
  },
  callButton: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  callButtonText: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.primary,
  },
  whatsappButton: {
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
  },
  whatsappButtonText: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: THEME.typography.weights.semibold,
    color: '#059669',
  },
});
