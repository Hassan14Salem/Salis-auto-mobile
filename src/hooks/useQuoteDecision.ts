import { useMutation, useQueryClient } from '@tanstack/react-query';
import { jobCardKeys } from '../queries/jobCardKeys';
import { submitQuoteDecision } from '../services/jobCardsApi';
import type { JobCardDetail, QuoteDecision } from '../types/jobCard';

export interface SubmitQuoteDecisionVariables {
  jobCardId: string;
  decision: QuoteDecision;
}

export function useQuoteDecision() {
  const queryClient = useQueryClient();

  return useMutation<JobCardDetail, Error, SubmitQuoteDecisionVariables>({
    mutationFn: ({ jobCardId, decision }) => submitQuoteDecision(jobCardId, decision),
    onSuccess: (updatedCard, variables) => {
      // Update specific job card in cache immediately
      queryClient.setQueryData(jobCardKeys.detail(variables.jobCardId), updatedCard);

      // Invalidate all job lists to reflect updated stage
      queryClient.invalidateQueries({ queryKey: jobCardKeys.lists() });
    },
  });
}
