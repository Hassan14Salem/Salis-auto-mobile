import { JOB_STAGES } from '../../constants/stages';
import { translations } from '../translations';

describe('Translations and Localization Dictionaries', () => {
  it('contains both Arabic and English dictionaries', () => {
    expect(translations.ar).toBeDefined();
    expect(translations.en).toBeDefined();
  });

  it('defines labels for all 6 required job stages in Arabic and English', () => {
    const requiredStages = [
      'CHECKED_IN',
      'INSPECTION',
      'AWAITING_APPROVAL',
      'IN_REPAIR',
      'QUALITY_CHECK',
      'READY_FOR_DELIVERY',
    ] as const;

    for (const stage of requiredStages) {
      expect(translations.ar.stages[stage]).toBeDefined();
      expect(translations.ar.stages[stage].trim().length).toBeGreaterThan(0);

      expect(translations.en.stages[stage]).toBeDefined();
      expect(translations.en.stages[stage].trim().length).toBeGreaterThan(0);

      expect(translations.ar.stageDescriptions[stage]).toBeDefined();
      expect(translations.en.stageDescriptions[stage]).toBeDefined();
    }
  });

  it('provides translations for all service line categories', () => {
    const categories = ['labor', 'parts', 'diagnostics'] as const;
    for (const cat of categories) {
      expect(translations.ar.categories[cat]).toBeDefined();
      expect(translations.en.categories[cat]).toBeDefined();
    }
  });

  it('has approve and reject action labels in both languages', () => {
    expect(translations.ar.approveQuote).toBe('الموافقة على عرض السعر');
    expect(translations.ar.rejectQuote).toBe('رفض عرض السعر');
    expect(translations.en.approveQuote).toBe('Approve Quotation');
    expect(translations.en.rejectQuote).toBe('Reject Quotation');
  });

  it('has track my repair and quotation translation keys in both languages', () => {
    expect(translations.ar.trackMyRepair).toBe('متابعة صيانة مركبتي');
    expect(translations.en.trackMyRepair).toBe('Track My Repair');
    expect(translations.ar.quotationTitle).toBe('عرض سعر الصيانة');
    expect(translations.en.quotationTitle).toBe('Repair Quotation');
    expect(translations.ar.quotationPendingNotice).toBe('يتطلب أمر العمل موافقتك على عرض السعر لمتابعة الإصلاح');
    expect(translations.en.quotationPendingNotice).toBe('Action required: Review and approve quotation to begin repair');
  });
});
