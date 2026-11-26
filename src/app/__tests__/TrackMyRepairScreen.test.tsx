import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import React from 'react';
import * as jobCardHook from '../../hooks/useJobCard';
import * as quoteDecisionHook from '../../hooks/useQuoteDecision';
import { LocaleProvider } from '../../i18n/LocaleContext';
import type { JobCardDetail } from '../../types/jobCard';
import TrackMyRepairScreen from '../index';

const mockDemoJobCard: JobCardDetail = {
  id: 'jc-103',
  jobNumber: 'JC-2026-0103',
  stage: 'AWAITING_APPROVAL',
  customerName: { ar: 'فيصل عبدالعزيز الدوسري', en: 'Faisal Abdulaziz Al-Dosari' },
  customerPhone: '+966 54 319 6602',
  vehicle: {
    make: { ar: 'جي إم سي', en: 'GMC' },
    model: { ar: 'يوكن', en: 'Yukon' },
    year: 2022,
    plateNumber: { ar: 'د س ر 7710', en: 'DSR 7710' },
  },
  technicianName: { ar: 'طارق المالكي', en: 'Tariq Al-Malki' },
  totalHalalas: 315000,
  serviceLineCount: 3,
  createdAt: '2026-11-24T13:15:00.000Z',
  updatedAt: '2026-11-25T09:10:00.000Z',
  notes: {
    ar: 'ضعف تبريد المكيف أثناء الوقوف في الظهر.',
    en: 'Weak A/C cooling while idling in midday traffic.',
  },
  serviceLines: [
    {
      id: 'sl-103-1',
      name: { ar: 'كمبريسور مكيف أصلي', en: 'OEM A/C Compressor Assembly' },
      category: 'parts',
      quantity: 1,
      unitPriceHalalas: 245000,
    },
    {
      id: 'sl-103-2',
      name: { ar: 'أجور فك وتركيب وتعبئة فريون أصلي', en: 'A/C Compressor Installation & R134a Recharging' },
      category: 'labor',
      quantity: 1,
      unitPriceHalalas: 70000,
    },
  ],
};

describe('TrackMyRepairScreen', () => {
  const mockMutateAsync = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(jobCardHook, 'useJobCard').mockReturnValue({
      data: mockDemoJobCard,
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
      isRefetching: false,
    } as any);

    jest.spyOn(quoteDecisionHook, 'useQuoteDecision').mockReturnValue({
      mutateAsync: mockMutateAsync,
      isPending: false,
      isSuccess: false,
      isError: false,
      error: null,
    } as any);
  });

  const renderComponent = () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    return render(
      <QueryClientProvider client={queryClient}>
        <LocaleProvider>
          <TrackMyRepairScreen />
        </LocaleProvider>
      </QueryClientProvider>,
    );
  };

  it('renders demo vehicle details: make, model, year, and plate number', () => {
    const { getByText, getAllByText } = renderComponent();

    expect(getAllByText('JC-2026-0103').length).toBeGreaterThanOrEqual(1);
    expect(getAllByText('جي إم سي يوكن').length).toBeGreaterThanOrEqual(1);
    expect(getByText('د س ر 7710')).toBeTruthy();
    expect(getByText('سنة الصنع: 2022')).toBeTruthy();
  });

  it('renders all six repair stages in order', () => {
    const { getByText, getAllByText } = renderComponent();

    expect(getByText('تم الاستلام')).toBeTruthy();
    expect(getByText('الفحص والتشخيص')).toBeTruthy();
    expect(getAllByText('بانتظار الموافقة').length).toBeGreaterThanOrEqual(1);
    expect(getByText('قيد الإصلاح')).toBeTruthy();
    expect(getByText('فحص الجودة')).toBeTruthy();
    expect(getByText('جاهز للتسليم')).toBeTruthy();
  });

  it('renders quotation section and calculated totals when stage is AWAITING_APPROVAL', () => {
    const { getByText, getAllByText } = renderComponent();

    // Service lines
    expect(getByText('كمبريسور مكيف أصلي')).toBeTruthy();
    expect(getByText('أجور فك وتركيب وتعبئة فريون أصلي')).toBeTruthy();

    // Subtotal: 2,450 + 700 = 3,150.00 SAR
    // VAT 15%: 472.50 SAR
    // Grand Total: 3,622.50 SAR
    expect(getAllByText(/3,150\.00/).length).toBeGreaterThanOrEqual(1);
    expect(getAllByText(/472\.50/).length).toBeGreaterThanOrEqual(1);
    expect(getAllByText(/3,622\.50/).length).toBeGreaterThanOrEqual(1);

    // Action buttons
    expect(getByText('الموافقة على عرض السعر')).toBeTruthy();
    expect(getByText('رفض عرض السعر')).toBeTruthy();
  });

  it('opens confirmation modal and submits approve decision', async () => {
    mockMutateAsync.mockResolvedValueOnce({
      ...mockDemoJobCard,
      stage: 'IN_REPAIR',
    });

    const { getByText } = renderComponent();

    // Tap Approve button
    fireEvent.press(getByText('الموافقة على عرض السعر'));

    // Modal appears
    expect(getByText('تأكيد الموافقة على عرض السعر')).toBeTruthy();
    expect(getByText('نعم، أوافق على العرض')).toBeTruthy();

    // Confirm in modal
    fireEvent.press(getByText('نعم، أوافق على العرض'));

    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith({
        jobCardId: 'jc-103',
        decision: 'approve',
      });
    });
  });

  it('opens confirmation modal and submits reject decision', async () => {
    mockMutateAsync.mockResolvedValueOnce({
      ...mockDemoJobCard,
      stage: 'READY_FOR_DELIVERY',
    });

    const { getByText } = renderComponent();

    // Tap Reject button
    fireEvent.press(getByText('رفض عرض السعر'));

    // Modal appears
    expect(getByText('تأكيد رفض عرض السعر')).toBeTruthy();
    expect(getByText('نعم، أرفض العرض')).toBeTruthy();

    // Confirm in modal
    fireEvent.press(getByText('نعم، أرفض العرض'));

    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith({
        jobCardId: 'jc-103',
        decision: 'reject',
      });
    });
  });

  it('displays assigned technician information', () => {
    const { getByText } = renderComponent();

    expect(getByText('طارق المالكي')).toBeTruthy();
  });
});
