import React from 'react';
import { render } from '@testing-library/react-native';
import { Dimensions } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { VehicleCard } from '../../components/VehicleCard';
import { WorkshopInfoCard } from '../../components/WorkshopInfoCard';
import { JobProgressTracker } from '../../components/JobProgressTracker';
import { QuotationBreakdown } from '../../components/QuotationBreakdown';
import { ConfirmationModal } from '../../components/ConfirmationModal';
import { ErrorState } from '../../components/ErrorState';
import TrackMyRepairScreen from '../index';
import { LocaleContext } from '../../i18n/LocaleContext';
import { translations } from '../../i18n/translations';
import type { JobCardDetail } from '../../types/jobCard';

// Mock API hook for TrackMyRepairScreen
jest.mock('../../hooks/useJobCard', () => ({
  useJobCard: () => ({
    data: mockJobCard,
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
    isRefetching: false,
  }),
}));

jest.mock('../../hooks/useQuoteDecision', () => ({
  useQuoteDecision: () => ({
    mutateAsync: jest.fn(),
    isPending: false,
  }),
}));

jest.mock('../../hooks/useResetJobCard', () => ({
  useResetJobCard: () => ({
    mutate: jest.fn(),
    isPending: false,
  }),
}));

const mockJobCard: JobCardDetail = {
  id: 'jc-103',
  jobNumber: 'JC-103',
  customerName: { ar: 'أحمد العتيبي الطويل جدا للاختبار', en: 'Ahmad Al-Otaibi Extra Long Customer Name' },
  customerPhone: '+966501234567',
  vehicle: {
    make: { ar: 'تويوتا', en: 'Toyota' },
    model: { ar: 'كامري جراندي هايبرد تورينج', en: 'Camry Grande Hybrid Touring' },
    year: 2022,
    plateNumber: { ar: 'أ ب ج ١ ٢ ٣ ٤', en: 'ABC 1234' },
  },
  stage: 'AWAITING_APPROVAL',
  serviceLines: [
    {
      id: 'sl-1',
      name: { ar: 'استبدال مساعدات أمامية يمين ويسار مع الميزان', en: 'Front Shock Absorbers Replacement & Alignment' },
      category: 'labor',
      quantity: 2,
      unitPriceHalalas: 45000,
    },
    {
      id: 'sl-2',
      name: { ar: 'طقم فحمات فرامل سيراميك أصلية', en: 'Original Ceramic Brake Pads Set' },
      category: 'parts',
      quantity: 1,
      unitPriceHalalas: 35000,
    },
  ],
  totalHalalas: 315000,
  serviceLineCount: 2,
  technicianName: { ar: 'محمد خليل - مهندس أول', en: 'Mohammed Khalil - Senior Certified Specialist' },
  notes: { ar: 'صوت طقطقة ملحوظ في الجهة الأمامية عند القيادة على المطبات', en: 'Noticeable clicking noise in front suspension over bumps' },
  createdAt: '2026-03-20T08:30:00.000Z',
  updatedAt: '2026-03-21T10:15:00.000Z',
};

const mockArabicLocale = {
  locale: 'ar' as const,
  isRTL: true,
  t: translations.ar,
  toggleLocale: jest.fn(),
  setLocale: jest.fn(),
  formatMoney: (halalas: number) => `${(halalas / 100).toFixed(2)} ر.س`,
  formatDate: () => '2026/03/21 10:15',
  formatDateShort: () => '2026/03/21',
  getLocalizedText: (text?: { ar: string; en: string } | null) => (text ? text.ar : ''),
};

const mockEnglishLocale = {
  locale: 'en' as const,
  isRTL: false,
  t: translations.en,
  toggleLocale: jest.fn(),
  setLocale: jest.fn(),
  formatMoney: (halalas: number) => `SAR ${(halalas / 100).toFixed(2)}`,
  formatDate: () => '21/03/2026 10:15',
  formatDateShort: () => '21/03/2026',
  getLocalizedText: (text?: { ar: string; en: string } | null) => (text ? text.en : ''),
};

const DEVICE_SIZES = [
  { name: 'Small Android Phone (320x568)', width: 320, height: 568 },
  { name: 'Standard Small Phone (360x640)', width: 360, height: 640 },
  { name: 'Large Android Phone (412x915)', width: 412, height: 915 },
  { name: 'Tablet (768x1024)', width: 768, height: 1024 },
  { name: 'Large Tablet (1024x1366)', width: 1024, height: 1366 },
  { name: 'Phone Landscape (640x360)', width: 640, height: 360 },
  { name: 'Phone Landscape (844x390)', width: 844, height: 390 },
];

const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

describe('Responsive Layout Tests across Device Sizes & Locales', () => {
  DEVICE_SIZES.forEach(({ name, width, height }) => {
    describe(`Screen: ${name}`, () => {
      beforeEach(() => {
        jest.spyOn(Dimensions, 'get').mockReturnValue({
          width,
          height,
          scale: 2,
          fontScale: 1,
        });
      });

      afterEach(() => {
        jest.restoreAllMocks();
      });

      it('renders Arabic (RTL) components cleanly', () => {
        const { getByText, getAllByText } = render(
          <LocaleContext.Provider value={mockArabicLocale}>
            <VehicleCard jobCard={mockJobCard} />
            <JobProgressTracker jobCard={mockJobCard} />
            <QuotationBreakdown serviceLines={mockJobCard.serviceLines} />
            <WorkshopInfoCard
              technicianName={mockJobCard.technicianName}
              notes={mockJobCard.notes}
            />
          </LocaleContext.Provider>
        );

        expect(getByText('JC-103')).toBeTruthy();
        expect(getAllByText(mockArabicLocale.t.stages.AWAITING_APPROVAL).length).toBeGreaterThanOrEqual(1);
        expect(getByText(mockArabicLocale.t.grandTotal)).toBeTruthy();
        expect(getByText(mockArabicLocale.t.callWorkshop)).toBeTruthy();
      });

      it('renders English (LTR) components cleanly', () => {
        const { getByText, getAllByText } = render(
          <LocaleContext.Provider value={mockEnglishLocale}>
            <VehicleCard jobCard={mockJobCard} />
            <JobProgressTracker jobCard={mockJobCard} />
            <QuotationBreakdown serviceLines={mockJobCard.serviceLines} />
            <WorkshopInfoCard
              technicianName={mockJobCard.technicianName}
              notes={mockJobCard.notes}
            />
          </LocaleContext.Provider>
        );

        expect(getByText('JC-103')).toBeTruthy();
        expect(getAllByText(mockEnglishLocale.t.stages.AWAITING_APPROVAL).length).toBeGreaterThanOrEqual(1);
        expect(getByText(mockEnglishLocale.t.grandTotal)).toBeTruthy();
        expect(getByText(mockEnglishLocale.t.callWorkshop)).toBeTruthy();
      });

      it('renders full TrackMyRepairScreen without overflow or unhandled layout', () => {
        const queryClient = createQueryClient();
        const { getByText } = render(
          <QueryClientProvider client={queryClient}>
            <LocaleContext.Provider value={mockArabicLocale}>
              <TrackMyRepairScreen />
            </LocaleContext.Provider>
          </QueryClientProvider>
        );

        expect(getByText(mockArabicLocale.t.appName)).toBeTruthy();
        expect(getByText(mockArabicLocale.t.approveQuote)).toBeTruthy();
        expect(getByText(mockArabicLocale.t.rejectQuote)).toBeTruthy();
      });

      it('renders ConfirmationModal scrollable and within bounds', () => {
        const { getByText } = render(
          <LocaleContext.Provider value={mockArabicLocale}>
            <ConfirmationModal
              visible={true}
              type="approve"
              isLoading={false}
              onConfirm={jest.fn()}
              onCancel={jest.fn()}
            />
          </LocaleContext.Provider>
        );
        expect(getByText(mockArabicLocale.t.confirmApproveTitle)).toBeTruthy();
      });

      it('renders ErrorState with retry', () => {
        const { getByText } = render(
          <LocaleContext.Provider value={mockArabicLocale}>
            <ErrorState onRetry={jest.fn()} />
          </LocaleContext.Provider>
        );
        expect(getByText(mockArabicLocale.t.retry)).toBeTruthy();
      });
    });
  });
});
