import {
  advanceJobCardStage,
  fetchJobCardById,
  fetchJobCards,
  submitQuoteDecision,
} from '../jobCardsApi';
import type { JobCardDetail, JobCardSummary } from '../../types/jobCard';

describe('Job Cards API Service Layer', () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  const mockDetail: JobCardDetail = {
    id: 'jc-101',
    jobNumber: 'JC-2026-0101',
    stage: 'AWAITING_APPROVAL',
    customerName: { ar: 'عبدالله', en: 'Abdullah' },
    customerPhone: '+966 50 111 2222',
    vehicle: {
      make: { ar: 'تويوتا', en: 'Toyota' },
      model: { ar: 'كامري', en: 'Camry' },
      year: 2023,
      plateNumber: { ar: 'أ ب ج 1234', en: 'ABC 1234' },
    },
    technicianName: { ar: 'خالد', en: 'Khalid' },
    totalHalalas: 63500,
    serviceLineCount: 2,
    createdAt: '2026-11-25T07:30:00.000Z',
    updatedAt: '2026-11-25T07:45:00.000Z',
    serviceLines: [
      {
        id: 'sl-1',
        name: { ar: 'صيانة دورية', en: 'Periodic Service' },
        category: 'labor',
        quantity: 1,
        unitPriceHalalas: 45000,
      },
    ],
  };

  it('fetchJobCards fetches and parses list of job cards', async () => {
    const mockSummary: JobCardSummary = {
      id: 'jc-101',
      jobNumber: 'JC-2026-0101',
      stage: 'CHECKED_IN',
      customerName: { ar: 'عبدالله', en: 'Abdullah' },
      vehicle: {
        make: { ar: 'تويوتا', en: 'Toyota' },
        model: { ar: 'كامري', en: 'Camry' },
        year: 2023,
        plateNumber: { ar: 'أ ب ج 1234', en: 'ABC 1234' },
      },
      technicianName: { ar: 'خالد', en: 'Khalid' },
      totalHalalas: 63500,
      serviceLineCount: 2,
      updatedAt: '2026-11-25T07:45:00.000Z',
    };

    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ jobCards: [mockSummary] }),
    } as unknown as Response);

    const cards = await fetchJobCards();
    expect(cards).toHaveLength(1);
    expect(cards[0].jobNumber).toBe('JC-2026-0101');
    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/job-cards'),
      expect.anything(),
    );
  });

  it('fetchJobCardById retrieves job card detail by id', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ jobCard: mockDetail }),
    } as unknown as Response);

    const card = await fetchJobCardById('jc-101');
    expect(card.id).toBe('jc-101');
    expect(card.stage).toBe('AWAITING_APPROVAL');
    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/job-cards/jc-101'),
      expect.anything(),
    );
  });

  it('submitQuoteDecision sends decision payload and returns updated job card', async () => {
    const updatedCard = {
      ...mockDetail,
      stage: 'IN_REPAIR' as const,
    };

    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ jobCard: updatedCard }),
    } as unknown as Response);

    const result = await submitQuoteDecision('jc-101', 'approve');

    expect(result.stage).toBe('IN_REPAIR');
    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/job-cards/jc-101/quote-decision'),
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ decision: 'approve' }),
      }),
    );
  });
});
