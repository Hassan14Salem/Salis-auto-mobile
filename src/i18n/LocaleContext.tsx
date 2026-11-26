import React, { createContext, useContext, useMemo, useState } from 'react';
import type { Locale, LocalizedText } from '../types/jobCard';
import { formatDateTime, formatDateOnly } from '../utils/dateTime';
import { formatSarFromHalalas } from '../utils/money';
import { translations, type TranslationDictionary } from './translations';

export interface LocaleContextType {
  locale: Locale;
  isRTL: boolean;
  t: TranslationDictionary;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  formatMoney: (halalas: number) => string;
  formatDate: (isoDate: string | undefined | null) => string;
  formatDateShort: (isoDate: string | undefined | null) => string;
  getLocalizedText: (localized: LocalizedText | undefined | null) => string;
}

export const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Requirement: Arabic MUST be the default language
  const [locale, setLocale] = useState<Locale>('ar');

  const isRTL = locale === 'ar';
  const t = translations[locale];

  const toggleLocale = () => {
    setLocale((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const formatMoney = (halalas: number): string => {
    return formatSarFromHalalas(halalas, locale);
  };

  const formatDate = (isoDate: string | undefined | null): string => {
    return formatDateTime(isoDate, locale);
  };

  const formatDateShort = (isoDate: string | undefined | null): string => {
    return formatDateOnly(isoDate, locale);
  };

  const getLocalizedText = (localized: LocalizedText | undefined | null): string => {
    if (!localized) return '';
    return localized[locale] ?? localized.en ?? localized.ar ?? '';
  };

  const value = useMemo(
    () => ({
      locale,
      isRTL,
      t,
      setLocale,
      toggleLocale,
      formatMoney,
      formatDate,
      formatDateShort,
      getLocalizedText,
    }),
    [locale, isRTL, t],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};

export function useLocale(): LocaleContextType {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
