import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { JOB_STAGES, isStageCompleted, isStageCurrent } from '../constants/stages';
import { THEME } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';
import type { JobCardDetail, JobStage } from '../types/jobCard';

interface JobProgressTrackerProps {
  jobCard: JobCardDetail;
}

export const JobProgressTracker: React.FC<JobProgressTrackerProps> = ({ jobCard }) => {
  const { t, isRTL, formatDate } = useLocale();
  const currentStage = jobCard.stage;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.headerRow,
          {
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <Ionicons name="git-commit-outline" size={20} color={THEME.colors.primary} />
        <Text style={[styles.title, { writingDirection: isRTL ? 'rtl' : 'ltr' }]}>
          {t.stageProgress}
        </Text>
      </View>

      <View style={styles.stagesList}>
        {JOB_STAGES.map((stage: JobStage, index: number) => {
          const completed = isStageCompleted(stage, currentStage);
          const isCurrent = isStageCurrent(stage, currentStage);
          const isLast = index === JOB_STAGES.length - 1;

          const stageLabel = t.stages[stage];
          const stageDesc = t.stageDescriptions[stage];

          // Timestamps: CHECKED_IN has createdAt; current stage has updatedAt
          let timestampText: string | null = null;
          if (stage === 'CHECKED_IN' && jobCard.createdAt) {
            timestampText = formatDate(jobCard.createdAt);
          } else if (isCurrent && jobCard.updatedAt) {
            timestampText = `${t.lastUpdated}: ${formatDate(jobCard.updatedAt)}`;
          }

          return (
            <View
              key={stage}
              style={[
                styles.stageItem,
                {
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              {/* Vertical timeline icon and line */}
              <View style={styles.indicatorColumn}>
                <View
                  style={[
                    styles.node,
                    completed && styles.nodeCompleted,
                    isCurrent && styles.nodeCurrent,
                    !completed && !isCurrent && styles.nodePending,
                  ]}
                >
                  {completed ? (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  ) : isCurrent ? (
                    <View style={styles.nodeInnerPulse} />
                  ) : (
                    <View style={styles.nodeInnerPending} />
                  )}
                </View>

                {!isLast && (
                  <View
                    style={[
                      styles.connectorLine,
                      completed ? styles.connectorCompleted : styles.connectorPending,
                    ]}
                  />
                )}
              </View>

              {/* Stage content */}
              <View
                style={[
                  styles.contentColumn,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    marginRight: isRTL ? 12 : 0,
                    marginLeft: isRTL ? 0 : 12,
                  },
                ]}
              >
                <View
                  style={[
                    styles.stageTitleRow,
                    {
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.stageName,
                      completed && styles.stageNameCompleted,
                      isCurrent && styles.stageNameCurrent,
                      !completed && !isCurrent && styles.stageNamePending,
                      { writingDirection: isRTL ? 'rtl' : 'ltr' },
                    ]}
                  >
                    {stageLabel}
                  </Text>

                  {isCurrent && (
                    <View style={styles.currentBadge}>
                      <Text style={styles.currentBadgeText}>{t.stageStatus.inProgress}</Text>
                    </View>
                  )}
                </View>

                {/* Stage description */}
                <Text
                  style={[
                    styles.stageDescription,
                    isCurrent ? styles.stageDescCurrent : styles.stageDescPending,
                    {
                      writingDirection: isRTL ? 'rtl' : 'ltr',
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {stageDesc}
                </Text>

                {/* Relevant Timestamp */}
                {timestampText && (
                  <View
                    style={[
                      styles.timestampRow,
                      {
                        flexDirection: isRTL ? 'row-reverse' : 'row',
                      },
                    ]}
                  >
                    <Ionicons name="time-outline" size={12} color={THEME.colors.textMuted} />
                    <Text
                      style={[
                        styles.timestampText,
                        { writingDirection: isRTL ? 'rtl' : 'ltr' },
                      ]}
                    >
                      {timestampText}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    ...THEME.shadows.card,
  },
  headerRow: {
    alignItems: 'center',
    gap: 8,
    marginBottom: THEME.spacing.lg,
  },
  title: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text,
  },
  stagesList: {
    marginTop: THEME.spacing.xs,
  },
  stageItem: {
    alignItems: 'flex-start',
    marginBottom: THEME.spacing.xs,
  },
  indicatorColumn: {
    alignItems: 'center',
    width: 28,
  },
  node: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  nodeCompleted: {
    backgroundColor: THEME.colors.success,
  },
  nodeCurrent: {
    backgroundColor: THEME.colors.primary,
    borderWidth: 3,
    borderColor: '#DBEAFE',
  },
  nodePending: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderWidth: 2,
    borderColor: THEME.colors.border,
  },
  nodeInnerPulse: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  nodeInnerPending: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.colors.textLight,
  },
  connectorLine: {
    width: 2,
    flex: 1,
    minHeight: 32,
    marginTop: -2,
    marginBottom: -2,
  },
  connectorCompleted: {
    backgroundColor: THEME.colors.success,
  },
  connectorPending: {
    backgroundColor: THEME.colors.border,
  },
  contentColumn: {
    flex: 1,
    paddingBottom: THEME.spacing.lg,
  },
  stageTitleRow: {
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
    rowGap: 4,
  },
  stageName: {
    fontSize: THEME.typography.sizes.base,
    fontWeight: THEME.typography.weights.semibold,
    flexShrink: 1,
  },
  stageNameCompleted: {
    color: THEME.colors.text,
  },
  stageNameCurrent: {
    color: THEME.colors.primary,
    fontWeight: THEME.typography.weights.bold,
    fontSize: THEME.typography.sizes.base + 1,
  },
  stageNamePending: {
    color: THEME.colors.textLight,
  },
  currentBadge: {
    backgroundColor: '#EFF6FF',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: THEME.radii.full,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    flexShrink: 0,
  },
  currentBadgeText: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.primary,
    fontWeight: THEME.typography.weights.semibold,
  },
  stageDescription: {
    fontSize: THEME.typography.sizes.sm,
    marginTop: 4,
    lineHeight: 19,
  },
  stageDescCurrent: {
    color: THEME.colors.text,
  },
  stageDescPending: {
    color: THEME.colors.textMuted,
  },
  timestampRow: {
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
    flexWrap: 'wrap',
  },
  timestampText: {
    fontSize: THEME.typography.sizes.xs,
    color: THEME.colors.textMuted,
    flexShrink: 1,
  },
});
