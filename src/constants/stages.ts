import type { JobStage } from '../types/jobCard';
import { JOB_STAGES } from '../types/jobCard';

export const DEMO_JOB_CARD_ID = 'jc-103';

export { JOB_STAGES };

export interface StageMeta {
  order: number;
  stage: JobStage;
  iconName: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
}

export const STAGE_ORDER: Record<JobStage, number> = {
  CHECKED_IN: 0,
  INSPECTION: 1,
  AWAITING_APPROVAL: 2,
  IN_REPAIR: 3,
  QUALITY_CHECK: 4,
  READY_FOR_DELIVERY: 5,
};

export const STAGE_CONFIG: Record<JobStage, StageMeta> = {
  CHECKED_IN: {
    order: 0,
    stage: 'CHECKED_IN',
    iconName: 'clipboard',
    badgeBg: '#EFF6FF',
    badgeText: '#1D4ED8',
    badgeBorder: '#BFDBFE',
  },
  INSPECTION: {
    order: 1,
    stage: 'INSPECTION',
    iconName: 'search',
    badgeBg: '#F5F3FF',
    badgeText: '#6D28D9',
    badgeBorder: '#DDD6FE',
  },
  AWAITING_APPROVAL: {
    order: 2,
    stage: 'AWAITING_APPROVAL',
    iconName: 'alert-circle',
    badgeBg: '#FFFBEB',
    badgeText: '#B45309',
    badgeBorder: '#FDE68A',
  },
  IN_REPAIR: {
    order: 3,
    stage: 'IN_REPAIR',
    iconName: 'tool',
    badgeBg: '#EFF6FF',
    badgeText: '#1E40AF',
    badgeBorder: '#93C5FD',
  },
  QUALITY_CHECK: {
    order: 4,
    stage: 'QUALITY_CHECK',
    iconName: 'check-circle',
    badgeBg: '#F0FDF4',
    badgeText: '#15803D',
    badgeBorder: '#BBF7D0',
  },
  READY_FOR_DELIVERY: {
    order: 5,
    stage: 'READY_FOR_DELIVERY',
    iconName: 'flag',
    badgeBg: '#ECFDF5',
    badgeText: '#047857',
    badgeBorder: '#A7F3D0',
  },
};

export function getStageOrder(stage: JobStage): number {
  return STAGE_ORDER[stage] ?? -1;
}

export function isStageCompleted(stage: JobStage, currentStage: JobStage): boolean {
  return STAGE_ORDER[stage] < STAGE_ORDER[currentStage];
}

export function isStageCurrent(stage: JobStage, currentStage: JobStage): boolean {
  return stage === currentStage;
}
