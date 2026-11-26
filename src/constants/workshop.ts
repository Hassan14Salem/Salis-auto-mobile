import type { LocalizedText } from '../types/jobCard';

export interface WorkshopProfile {
  name: LocalizedText;
  branch: LocalizedText;
  address: LocalizedText;
  phone: string;
  whatsapp: string;
  workingHours: LocalizedText;
}

export const WORKSHOP_INFO: WorkshopProfile = {
  name: {
    ar: 'مركز سلس أوتو لصيانة السيارات',
    en: 'SALIS AUTO Service Center',
  },
  branch: {
    ar: 'فرع الرياض الرئيسي - مخرج 15',
    en: 'Riyadh Main Branch - Exit 15',
  },
  address: {
    ar: 'حي الصناعية القديمة، شارع الأمير محمد بن عبد الرحمن، الرياض',
    en: 'Industrial Area, Prince Mohammed Bin Abdulrahman St, Riyadh',
  },
  phone: '+966 11 498 1234',
  whatsapp: '+966 50 123 4567',
  workingHours: {
    ar: 'السبت - الخميس: 8:00 ص - 8:00 م | الجمعة: مغلق',
    en: 'Sat - Thu: 8:00 AM - 8:00 PM | Fri: Closed',
  },
};
