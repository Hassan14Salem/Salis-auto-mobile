import { render } from '@testing-library/react-native';
import React from 'react';
import { JobProgressTracker } from '../JobProgressTracker';
import { LocaleProvider } from '../../i18n/LocaleContext';
import type { JobCardDetail } from '../../types/jobCard';

const mockJobCard: JobCardDetail = {
  id: 'jc-103',
  jobNumber: 'JC-2026-0103',
  stage: 'AWAITING_APPROVAL',
  customerName: { ar: 'محمد بن سالم', en: 'Mohammed Salem' },
  customerPhone: '+966 50 123 4567',
  vehicle: {
    make: { ar: 'هوندا', en: 'Honda' },
    model: { ar: 'أكورد', en: 'Accord' },
    year: 2022,
    plateNumber: { ar: 'ق م ر 1234', en: 'QMR 1234' },
  },
  technicianName: { ar: 'أحمد سعيد', en: 'Ahmed Saeed' },
  totalHalalas: 115000,
  serviceLineCount: 2,
  createdAt: '2026-11-25T08:00:00.000Z',
  updatedAt: '2026-11-25T10:00:00.000Z',
  serviceLines: [
    {
      id: 'sl-1',
      name: { ar: 'فحص ميكانيكي', en: 'Mechanical Inspection' },
      category: 'labor',
      quantity: 1,
      unitPriceHalalas: 50000,
    },
  ],
};

describe('JobProgressTracker Component', () => {
  it('renders all 6 stages in order', () => {
    const { getByText } = render(
      <LocaleProvider>
        <JobProgressTracker jobCard={mockJobCard} />
      </LocaleProvider>,
    );

    // Arabic labels by default
    expect(getByText('تم الاستلام')).toBeTruthy();
    expect(getByText('الفحص والتشخيص')).toBeTruthy();
    expect(getByText('بانتظار الموافقة')).toBeTruthy();
    expect(getByText('قيد الإصلاح')).toBeTruthy();
    expect(getByText('فحص الجودة')).toBeTruthy();
    expect(getByText('جاهز للتسليم')).toBeTruthy();
  });

  it('marks current stage with in-progress status tag', () => {
    const { getByText } = render(
      <LocaleProvider>
        <JobProgressTracker jobCard={mockJobCard} />
      </LocaleProvider>,
    );

    // Current stage is AWAITING_APPROVAL
    expect(getByText('جارية الآن')).toBeTruthy();
  });
});
