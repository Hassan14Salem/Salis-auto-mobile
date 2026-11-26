import { useQuery } from '@tanstack/react-query';
import { jobCardKeys } from '../queries/jobCardKeys';
import { fetchJobCardById } from '../services/jobCardsApi';
import type { JobCardDetail } from '../types/jobCard';

export function useJobCard(id: string | undefined | null) {
  return useQuery<JobCardDetail, Error>({
    queryKey: id ? jobCardKeys.detail(id) : ['jobCards', 'detail', 'none'],
    queryFn: () => {
      if (!id) {
        throw new Error('Job Card ID is required');
      }
      return fetchJobCardById(id);
    },
    enabled: Boolean(id && id.trim().length > 0),
    staleTime: 1000 * 20, // 20 seconds
    retry: 2,
  });
}
