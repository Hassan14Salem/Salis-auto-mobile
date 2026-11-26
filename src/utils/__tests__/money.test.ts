import {
  calculateJobTotals,
  calculateLineTotalHalalas,
  formatSarFromHalalas,
  VAT_RATE_PERCENT,
} from '../money';

describe('Money and VAT Calculation Utilities', () => {
  describe('calculateLineTotalHalalas', () => {
    it('correctly calculates single line total in halalas', () => {
      const line = { quantity: 2, unitPriceHalalas: 15000 };
      expect(calculateLineTotalHalalas(line)).toBe(30000);
    });

    it('handles quantity 1 accurately', () => {
      const line = { quantity: 1, unitPriceHalalas: 45000 };
      expect(calculateLineTotalHalalas(line)).toBe(45000);
    });

    it('throws RangeError on negative unit price or quantity', () => {
      expect(() => calculateLineTotalHalalas({ quantity: -1, unitPriceHalalas: 100 })).toThrow(
        RangeError,
      );
      expect(() => calculateLineTotalHalalas({ quantity: 2, unitPriceHalalas: -50 })).toThrow(
        RangeError,
      );
    });
  });

  describe('calculateJobTotals (15% VAT & Totals)', () => {
    it('computes subtotal, exactly 15% VAT, and grand total', () => {
      // 100.00 SAR (10000 halalas) -> VAT 15.00 SAR (1500 halalas) -> Total 115.00 SAR (11500 halalas)
      const lines = [{ quantity: 1, unitPriceHalalas: 10000 }];
      const totals = calculateJobTotals(lines);

      expect(totals.subtotalHalalas).toBe(10000);
      expect(totals.vatHalalas).toBe(1500);
      expect(totals.totalHalalas).toBe(11500);
    });

    it('performs half-up integer rounding on fractional VAT halalas', () => {
      // subtotal 105 halalas (1.05 SAR)
      // 105 * 15% = 15.75 halalas -> rounded half-up to 16 halalas
      const lines = [{ quantity: 1, unitPriceHalalas: 105 }];
      const totals = calculateJobTotals(lines);

      expect(totals.subtotalHalalas).toBe(105);
      expect(totals.vatHalalas).toBe(16);
      expect(totals.totalHalalas).toBe(121);
    });

    it('correctly sums multiple labor and parts lines', () => {
      const lines = [
        { quantity: 1, unitPriceHalalas: 45000 }, // 450.00 SAR
        { quantity: 1, unitPriceHalalas: 18500 }, // 185.00 SAR
      ];
      // Subtotal = 63500 halalas (635.00 SAR)
      // VAT 15% = (63500 * 15 + 50) / 100 = 9525 halalas (95.25 SAR)
      // Grand Total = 63500 + 9525 = 73025 halalas (730.25 SAR)
      const totals = calculateJobTotals(lines);

      expect(totals.subtotalHalalas).toBe(63500);
      expect(totals.vatHalalas).toBe(9525);
      expect(totals.totalHalalas).toBe(73025);
    });

    it('returns 0 for empty service lines array', () => {
      const totals = calculateJobTotals([]);
      expect(totals.subtotalHalalas).toBe(0);
      expect(totals.vatHalalas).toBe(0);
      expect(totals.totalHalalas).toBe(0);
    });
  });

  describe('formatSarFromHalalas', () => {
    it('formats SAR in Arabic locale with trailing symbol', () => {
      const formatted = formatSarFromHalalas(73025, 'ar');
      expect(formatted).toContain('730.25');
      expect(formatted).toContain('ر.س');
    });

    it('formats SAR in English locale with leading code', () => {
      const formatted = formatSarFromHalalas(73025, 'en');
      expect(formatted).toBe('SAR 730.25');
    });

    it('formats zero halalas with two zero decimals', () => {
      expect(formatSarFromHalalas(0, 'ar')).toContain('0.00');
      expect(formatSarFromHalalas(0, 'en')).toBe('SAR 0.00');
    });

    it('formats single digit fractional halalas padded with leading zero', () => {
      // 5 halalas = 0.05 SAR
      expect(formatSarFromHalalas(5, 'en')).toBe('SAR 0.05');
    });
  });
});
