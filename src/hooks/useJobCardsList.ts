import { useQuery } from '@tanstack/react-query';
import { jobCardKeys } from '../queries/jobCardKeys';
import { fetchJobCards, type JobCardsFilterParams } from '../services/jobCardsApi';
import type { JobCardSummary } from '../types/jobCard';

export function useJobCardsList(params?: JobCardsFilterParams) {
  return useQuery<JobCardSummary[], Error>({
    queryKey: jobCardKeys.list(params ?? {}),
    queryFn: () => fetchJobCards(params),
    staleTime: 1000 * 30, // 30 seconds
  });
}
