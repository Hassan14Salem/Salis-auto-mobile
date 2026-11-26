import type { JobStage } from '../types/jobCard';

export const jobCardKeys = {
  all: ['jobCards'] as const,
  lists: () => [...jobCardKeys.all, 'list'] as const,
  list: (filters: { stage?: JobStage | 'all'; q?: string }) =>
    [...jobCardKeys.lists(), filters] as const,
  details: () => [...jobCardKeys.all, 'detail'] as const,
  detail: (id: string) => [...jobCardKeys.details(), id] as const,
};
