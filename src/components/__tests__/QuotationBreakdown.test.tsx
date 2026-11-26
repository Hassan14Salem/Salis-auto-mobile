import { render } from '@testing-library/react-native';
import React from 'react';
import { QuotationBreakdown } from '../QuotationBreakdown';
import { LocaleProvider } from '../../i18n/LocaleContext';
import type { ServiceLine } from '../../types/jobCard';

const mockServiceLines: ServiceLine[] = [
  {
    id: 'sl-1',
    name: { ar: 'أجور تبديل فحمات الفرامل', en: 'Brake Pad Replacement Labor' },
    category: 'labor',
    quantity: 1,
    unitPriceHalalas: 25000, // 250.00 SAR
  },
  {
    id: 'sl-2',
    name: { ar: 'طقم فحمات فرامل أصلية', en: 'OEM Brake Pad Kit' },
    category: 'parts',
    quantity: 1,
    unitPriceHalalas: 45000, // 450.00 SAR
  },
];

describe('QuotationBreakdown Component', () => {
  it('renders labour items and parts items', () => {
    const { getByText } = render(
      <LocaleProvider>
        <QuotationBreakdown serviceLines={mockServiceLines} />
      </LocaleProvider>,
    );

    // Arabic line items
    expect(getByText('أجور تبديل فحمات الفرامل')).toBeTruthy();
    expect(getByText('طقم فحمات فرامل أصلية')).toBeTruthy();
  });

  it('calculates and displays subtotal, 15% VAT, and grand total', () => {
    const { getByText } = render(
      <LocaleProvider>
        <QuotationBreakdown serviceLines={mockServiceLines} />
      </LocaleProvider>,
    );

    // Subtotal: 700.00 SAR (70000 halalas)
    // VAT (15%): 105.00 SAR (10500 halalas)
    // Grand Total: 805.00 SAR (80500 halalas)
    expect(getByText(/700\.00/)).toBeTruthy();
    expect(getByText(/105\.00/)).toBeTruthy();
    expect(getByText(/805\.00/)).toBeTruthy();
  });
});
