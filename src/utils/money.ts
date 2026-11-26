import type { JobTotals, Locale, ServiceLine } from '../types/jobCard';

export const VAT_RATE_PERCENT = 15;
export const HALALAS_PER_SAR = 100;

export function assertSafeNonNegativeInteger(value: number, label: string): number {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError(`${label} must be a non-negative safe integer, received: ${value}`);
  }
  return value;
}

export function calculateLineTotalHalalas(
  line: Pick<ServiceLine, 'quantity' | 'unitPriceHalalas'>,
): number {
  const quantity = assertSafeNonNegativeInteger(line.quantity, 'quantity');
  const unitPrice = assertSafeNonNegativeInteger(line.unitPriceHalalas, 'unitPriceHalalas');
  const total = quantity * unitPrice;
  if (!Number.isSafeInteger(total)) {
    throw new RangeError('Line total exceeds safe integer bounds');
  }
  return total;
}

export function calculateJobTotals(
  serviceLines: ReadonlyArray<Pick<ServiceLine, 'quantity' | 'unitPriceHalalas'>>,
): JobTotals {
  let subtotalHalalas = 0;

  for (const line of serviceLines) {
    subtotalHalalas += calculateLineTotalHalalas(line);
  }

  if (!Number.isSafeInteger(subtotalHalalas)) {
    throw new RangeError('Subtotal exceeds safe integer bounds');
  }

  // Integer half-up rounding for 15% VAT: floor((subtotal * 15 + 50) / 100)
  const vatNumerator = subtotalHalalas * VAT_RATE_PERCENT + 50;
  const vatHalalas = Math.floor(vatNumerator / 100);
  const totalHalalas = subtotalHalalas + vatHalalas;

  return {
    subtotalHalalas,
    vatHalalas,
    totalHalalas,
  };
}

export function formatSarFromHalalas(halalas: number, locale: Locale): string {
  const safeHalalas = assertSafeNonNegativeInteger(halalas, 'halalas');
  const sarWhole = Math.floor(safeHalalas / HALALAS_PER_SAR);
  const fractionalHalalas = safeHalalas % HALALAS_PER_SAR;

  const formattedWhole = new Intl.NumberFormat(locale === 'ar' ? 'ar-SA-u-nu-latn' : 'en-SA', {
    useGrouping: true,
    maximumFractionDigits: 0,
  }).format(sarWhole);

  const paddedFraction = String(fractionalHalalas).padStart(2, '0');
  const amount = `${formattedWhole}.${paddedFraction}`;

  return locale === 'ar' ? `${amount} ر.س` : `SAR ${amount}`;
}
