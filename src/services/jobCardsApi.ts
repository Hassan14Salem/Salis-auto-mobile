import {
  AdvanceJobStageResponseSchema,
  JobCardDetailResponseSchema,
  JobCardsListResponseSchema,
  QuoteDecisionResponseSchema,
  type AdvanceJobStageResponse,
  type JobCardDetail,
  type JobCardSummary,
  type JobStage,
  type QuoteDecision,
} from '../types/jobCard';
import { fetchValidatedJson } from './apiClient';

/**
 * Service Layer: Consumes the same API contract as the SALIS AUTO Web Application.
 * Endpoints:
 * - GET  /api/job-cards?stage=&q=
 * - GET  /api/job-cards/:id
 * - POST /api/job-cards/:id/advance
 * - POST /api/job-cards/:id/quote-decision
 */

export interface JobCardsFilterParams {
  stage?: JobStage | 'all';
  q?: string;
}

export async function fetchJobCards(params?: JobCardsFilterParams): Promise<JobCardSummary[]> {
  const query = new URLSearchParams();
  if (params?.stage && params.stage !== 'all') {
    query.set('stage', params.stage);
  }
  if (params?.q && params.q.trim().length > 0) {
    query.set('q', params.q.trim());
  }

  const queryString = query.toString();
  const path = `/api/job-cards${queryString ? `?${queryString}` : ''}`;

  const result = await fetchValidatedJson(path, undefined, (data) =>
    JobCardsListResponseSchema.safeParse(data),
  );
  return result.jobCards;
}

export async function fetchJobCardById(id: string): Promise<JobCardDetail> {
  const result = await fetchValidatedJson(
    `/api/job-cards/${encodeURIComponent(id)}`,
    undefined,
    (data) => JobCardDetailResponseSchema.safeParse(data),
  );
  return result.jobCard;
}

export async function advanceJobCardStage(
  id: string,
  nextStage?: JobStage,
): Promise<AdvanceJobStageResponse['jobCard']> {
  const result = await fetchValidatedJson(
    `/api/job-cards/${encodeURIComponent(id)}/advance`,
    {
      method: 'POST',
      body: JSON.stringify(nextStage ? { nextStage } : {}),
    },
    (data) => AdvanceJobStageResponseSchema.safeParse(data),
  );
  return result.jobCard;
}

export async function submitQuoteDecision(
  id: string,
  decision: QuoteDecision,
): Promise<JobCardDetail> {
  const result = await fetchValidatedJson(
    `/api/job-cards/${encodeURIComponent(id)}/quote-decision`,
    {
      method: 'POST',
      body: JSON.stringify({ decision }),
    },
    (data) => QuoteDecisionResponseSchema.safeParse(data),
  );
  return result.jobCard;
}

export async function resetJobCard(id: string): Promise<JobCardDetail> {
  const result = await fetchValidatedJson(
    `/api/job-cards/${encodeURIComponent(id)}/reset`,
    {
      method: 'POST',
    },
    (data) => JobCardDetailResponseSchema.safeParse(data),
  );
  return result.jobCard;
}
