import { useMutation, useQueryClient } from '@tanstack/react-query';
import { jobCardKeys } from '../queries/jobCardKeys';
import { resetJobCard } from '../services/jobCardsApi';
import type { JobCardDetail } from '../types/jobCard';

export function useResetJobCard() {
  const queryClient = useQueryClient();

  return useMutation<JobCardDetail, Error, string>({
    mutationFn: (id: string) => resetJobCard(id),
    onSuccess: (updatedCard, id) => {
      // Update specific job card in cache immediately
      queryClient.setQueryData(jobCardKeys.detail(id), updatedCard);

      // Invalidate queries to reflect updated stage
      queryClient.invalidateQueries({ queryKey: jobCardKeys.lists() });
    },
  });
}
