import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { THEME } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';

interface ConfirmationModalProps {
  visible: boolean;
  type: 'approve' | 'reject';
  isLoading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  visible,
  type,
  isLoading,
  onConfirm,
  onCancel,
}) => {
  const { t, isRTL } = useLocale();

  const isApprove = type === 'approve';
  const title = isApprove ? t.confirmApproveTitle : t.confirmRejectTitle;
  const message = isApprove ? t.confirmApproveMessage : t.confirmRejectMessage;
  const confirmBtnText = isApprove ? t.confirmApproveBtn : t.confirmRejectBtn;
  const confirmColor = isApprove ? THEME.colors.success : THEME.colors.danger;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={isLoading ? undefined : onCancel}
    >
      <TouchableWithoutFeedback onPress={isLoading ? undefined : onCancel}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={styles.modalCard}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                bounces={false}
                contentContainerStyle={styles.scrollContent}
                style={styles.modalScroll}
              >
                {/* Icon badge */}
                <View
                  style={[
                    styles.iconContainer,
                    {
                      backgroundColor: isApprove ? THEME.colors.successLight : THEME.colors.dangerLight,
                      borderColor: isApprove ? THEME.colors.successBorder : THEME.colors.dangerBorder,
                    },
                  ]}
                >
                  <Ionicons
                    name={isApprove ? 'checkmark-circle' : 'close-circle'}
                    size={36}
                    color={confirmColor}
                  />
                </View>

                {/* Title & message */}
                <Text
                  style={[
                    styles.title,
                    {
                      writingDirection: isRTL ? 'rtl' : 'ltr',
                      textAlign: 'center',
                    },
                  ]}
                >
                  {title}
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
                  {message}
                </Text>

                {/* Buttons */}
                <View
                  style={[
                    styles.buttonsRow,
                    {
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                >
                  <TouchableOpacity
                    style={[styles.button, styles.cancelButton]}
                    onPress={onCancel}
                    disabled={isLoading}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={styles.cancelButtonText}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      minimumFontScale={0.85}
                    >
                      {t.cancelBtn}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.button, { backgroundColor: confirmColor }]}
                    onPress={onConfirm}
                    disabled={isLoading}
                    activeOpacity={0.8}
                  >
                    {isLoading ? (
                      <ActivityIndicator size="small" color="#FFFFFF" />
                    ) : (
                      <Text
                        style={styles.confirmButtonText}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.85}
                      >
                        {confirmBtnText}
                      </Text>
                    )}
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: THEME.spacing.lg,
  },
  modalCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.xl,
    padding: THEME.spacing.lg,
    width: '100%',
    maxWidth: 380,
    maxHeight: '85%',
    alignItems: 'center',
    ...THEME.shadows.hover,
  },
  modalScroll: {
    width: '100%',
  },
  scrollContent: {
    alignItems: 'center',
    paddingVertical: THEME.spacing.xs,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: THEME.spacing.md,
  },
  title: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.sm,
  },
  message: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.textMuted,
    lineHeight: 21,
    marginBottom: THEME.spacing.xl,
  },
  buttonsRow: {
    width: '100%',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: THEME.spacing.md,
    borderRadius: THEME.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  cancelButton: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  cancelButtonText: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.textMuted,
  },
  confirmButtonText: {
    fontSize: THEME.typography.sizes.sm,
    fontWeight: THEME.typography.weights.bold,
    color: '#FFFFFF',
  },
});
