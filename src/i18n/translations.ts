import type { JobStage, Locale, ServiceLineCategory } from '../types/jobCard';

export interface TranslationDictionary {
  appName: string;
  appSubtitle: string;
  customerPortal: string;
  trackMyRepair: string;
  trackRepairSubtitle: string;
  switchLanguage: string;

  // Job Card & Vehicle
  jobNumber: string;
  plateNumber: string;
  vehicle: string;
  vehicleYear: string;
  customer: string;
  technician: string;
  assignedTechnician: string;
  receptionNotes: string;
  lastUpdated: string;
  receivedAt: string;
  
  // Stages
  currentStage: string;
  stageProgress: string;
  stages: Record<JobStage, string>;
  stageDescriptions: Record<JobStage, string>;
  stageStatus: {
    completed: string;
    inProgress: string;
    pending: string;
  };
  
  // Quotation
  quotationTitle: string;
  quotationSubtitle: string;
  quotationPendingNotice: string;
  reviewQuotationAction: string;
  labourItemsTitle: string;
  partsItemsTitle: string;
  diagnosticsItemsTitle: string;
  noLabourItems: string;
  noPartsItems: string;
  item: string;
  qty: string;
  unitPrice: string;
  lineTotal: string;
  subtotal: string;
  vatLabel: string;
  grandTotal: string;
  categories: Record<ServiceLineCategory, string>;
  
  // Quotation Actions & Dialogs
  approveQuote: string;
  rejectQuote: string;
  submittingQuote: string;
  confirmApproveTitle: string;
  confirmApproveMessage: string;
  confirmRejectTitle: string;
  confirmRejectMessage: string;
  confirmApproveBtn: string;
  confirmRejectBtn: string;
  cancelBtn: string;
  quoteApprovedBanner: string;
  quoteRejectedBanner: string;
  quoteActionSuccessTitle: string;
  quoteActionErrorTitle: string;
  quoteActionErrorMessage: string;
  quoteDecisionMade: string;
  resetDemoAction: string;
  
  // Workshop
  workshopInfoTitle: string;
  workshopContact: string;
  callWorkshop: string;
  whatsappWorkshop: string;
  workingHours: string;
  workshopLocation: string;
  
  // General & States
  refresh: string;
  pullToRefresh: string;
  loadingJob: string;
  errorLoadingTitle: string;
  errorLoadingMessage: string;
  retry: string;
  backToHome: string;
  close: string;
  currency: string;
  networkError: string;
  networkHelpTitle: string;
  networkHelpTip: string;
}

export const translations: Record<Locale, TranslationDictionary> = {
  ar: {
    appName: 'سلس أوتو',
    appSubtitle: 'متابعة صيانة المركبة',
    customerPortal: 'بوابة العميل لمتابعة الصيانة',
    trackMyRepair: 'متابعة صيانة مركبتي',
    trackRepairSubtitle: 'متابعة حالة صيانة مركبتك لدى ورشة سلس أوتو',
    switchLanguage: 'English',

    jobNumber: 'رقم أمر العمل',
    plateNumber: 'رقم اللوحة',
    vehicle: 'المركبة',
    vehicleYear: 'سنة الصنع',
    customer: 'اسم العميل',
    technician: 'الفني المسؤول',
    assignedTechnician: 'الفني المشرف على الإصلاح',
    receptionNotes: 'ملاحظات الاستقبال والشكوى',
    lastUpdated: 'آخر تحديث للحالة',
    receivedAt: 'تاريخ الاستلام',

    currentStage: 'المرحلة الحالية',
    stageProgress: 'مراحل سير العمل والإصلاح',
    stages: {
      CHECKED_IN: 'تم الاستلام',
      INSPECTION: 'الفحص والتشخيص',
      AWAITING_APPROVAL: 'بانتظار الموافقة',
      IN_REPAIR: 'قيد الإصلاح',
      QUALITY_CHECK: 'فحص الجودة',
      READY_FOR_DELIVERY: 'جاهز للتسليم',
    },
    stageDescriptions: {
      CHECKED_IN: 'تم استلام مركبتك وتسجيلها في الورشة بنجاح.',
      INSPECTION: 'يقوم الفني بفحص المركبة وتحديد القطع والأعمال المطلوبة.',
      AWAITING_APPROVAL: 'تم إعداد عرض السعر وبانتظار موافقتك لبدء العمل.',
      IN_REPAIR: 'المركبة قيد العمل والصيانة الفنية واستبدال القطع الآن.',
      QUALITY_CHECK: 'تم الانتهاء من العمل وجارٍ الفحص الفني واختبار الأداء.',
      READY_FOR_DELIVERY: 'مركبتك جاهزة تماماً للاستلام من مركز الصيانة.',
    },
    stageStatus: {
      completed: 'مكتملة',
      inProgress: 'جارية الآن',
      pending: 'متبقية',
    },

    quotationTitle: 'عرض سعر الصيانة',
    quotationSubtitle: 'تفاصيل قطع الغيار وأجور اليد والضريبة (15%)',
    quotationPendingNotice: 'يتطلب أمر العمل موافقتك على عرض السعر لمتابعة الإصلاح',
    reviewQuotationAction: 'مراجعة عرض السعر والموافقة عليه',
    labourItemsTitle: 'أجور اليد والأعمال الميكانيكية',
    partsItemsTitle: 'قطع الغيار والمستهلكات',
    diagnosticsItemsTitle: 'الفحص والبرمجة',
    noLabourItems: 'لا توجد بنود أجور يد مسجلة.',
    noPartsItems: 'لا توجد قطع غيار مسجلة.',
    item: 'البند',
    qty: 'الكمية',
    unitPrice: 'سعر الوحدة',
    lineTotal: 'المجموع',
    subtotal: 'المجموع قبل الضريبة',
    vatLabel: 'ضريبة القيمة المضافة (15%)',
    grandTotal: 'الإجمالي النهائي المطلوب (شامل الضريبة)',
    categories: {
      labor: 'أجور عمل',
      parts: 'قطع غيار',
      diagnostics: 'فحص كمبيوتر',
    },

    approveQuote: 'الموافقة على عرض السعر',
    rejectQuote: 'رفض عرض السعر',
    submittingQuote: 'جارٍ تسجيل قرارك...',
    confirmApproveTitle: 'تأكيد الموافقة على عرض السعر',
    confirmApproveMessage: 'هل أنت متأكد من رغبتك في اعتماد عرض السعر والبدء في أعمال الإصلاح والصيانة؟',
    confirmRejectTitle: 'تأكيد رفض عرض السعر',
    confirmRejectMessage: 'في حال رفض العرض، سيتم إيقاف أعمال الصيانة وتجهيز مركبتك للاستلام. هل تريد المتابعة؟',
    confirmApproveBtn: 'نعم، أوافق على العرض',
    confirmRejectBtn: 'نعم، أرفض العرض',
    cancelBtn: 'تراجع',
    quoteApprovedBanner: 'تم اعتماد عرض السعر بنجاح، ومركبتك الآن قيد الإصلاح الفني.',
    quoteRejectedBanner: 'تم تسجيل رفض العرض، ومركبتك قيد التجهيز للتسليم.',
    quoteActionSuccessTitle: 'تم تسجيل القرار بنجاح',
    quoteActionErrorTitle: 'تعذر تنفيذ القرار',
    quoteActionErrorMessage: 'حدث خطأ أثناء إرسال قرارك للخادم، يرجى إعادة المحاولة.',
    quoteDecisionMade: 'تم اتخاذ القرار مسبقاً لهذا العرض.',
    resetDemoAction: 'إعادة تعيين الحالة لتجربة القرارات (بانتظار الموافقة)',

    workshopInfoTitle: 'معلومات مركز الصيانة',
    workshopContact: 'التواصل مع الورشة',
    callWorkshop: 'اتصال هاتفي',
    whatsappWorkshop: 'محادثة واتساب',
    workingHours: 'ساعات العمل الرسمية',
    workshopLocation: 'الموقع والفرع',

    refresh: 'تحديث البيانات',
    pullToRefresh: 'اسحب للأسفل للتحديث',
    loadingJob: 'جارٍ جلب بيانات المركبة ومراحل الصيانة...',
    errorLoadingTitle: 'تعذر تحميل بيانات أمر العمل',
    errorLoadingMessage: 'تأكد من الاتصال بالشبكة أو إعداد عنوان الخادم وحاول مرة أخرى.',
    retry: 'إعادة المحاولة',
    backToHome: 'العودة للرئيسية',
    close: 'إغلاق',
    currency: 'ر.س',
    networkError: 'تعذر الاتصال بخادم الورشة.',
    networkHelpTitle: 'هل تتصل بجهاز حقيقي؟',
    networkHelpTip: 'تأكد من ضبط عنوان IP لجهاز الكمبيوتر في متغير EXPO_PUBLIC_API_URL وتواجد الهاتف على نفس شبكة Wi-Fi.',
  },
  en: {
    appName: 'SALIS AUTO',
    appSubtitle: 'Vehicle Repair Tracker',
    customerPortal: 'Customer Repair Tracking Portal',
    trackMyRepair: 'Track My Repair',
    trackRepairSubtitle: 'Follow your vehicle repair progress at SALIS AUTO',
    switchLanguage: 'العربية',

    jobNumber: 'Job Number',
    plateNumber: 'Plate Number',
    vehicle: 'Vehicle',
    vehicleYear: 'Model Year',
    customer: 'Customer Name',
    technician: 'Assigned Technician',
    assignedTechnician: 'Supervising Technician',
    receptionNotes: 'Reception Notes & Issues',
    lastUpdated: 'Last Status Update',
    receivedAt: 'Received At',

    currentStage: 'Current Stage',
    stageProgress: 'Repair Workflow & Progress',
    stages: {
      CHECKED_IN: 'Checked In',
      INSPECTION: 'Inspection & Diagnostics',
      AWAITING_APPROVAL: 'Awaiting Approval',
      IN_REPAIR: 'In Repair',
      QUALITY_CHECK: 'Quality Check',
      READY_FOR_DELIVERY: 'Ready for Delivery',
    },
    stageDescriptions: {
      CHECKED_IN: 'Your vehicle has been received and checked in at the workshop.',
      INSPECTION: 'Technician is diagnosing issues and preparing the cost estimate.',
      AWAITING_APPROVAL: 'Quotation prepared; waiting for your approval to proceed.',
      IN_REPAIR: 'Active repair and spare parts replacement are currently underway.',
      QUALITY_CHECK: 'Repairs finished; performing final road test and quality inspection.',
      READY_FOR_DELIVERY: 'Your vehicle is fully serviced and ready for pickup.',
    },
    stageStatus: {
      completed: 'Completed',
      inProgress: 'In Progress',
      pending: 'Upcoming',
    },

    quotationTitle: 'Repair Quotation',
    quotationSubtitle: 'Labour items, spare parts & 15% VAT breakdown',
    quotationPendingNotice: 'Action required: Review and approve quotation to begin repair',
    reviewQuotationAction: 'Review & Approve Quotation',
    labourItemsTitle: 'Labour & Mechanical Services',
    partsItemsTitle: 'Spare Parts & Consumables',
    diagnosticsItemsTitle: 'Diagnostics & Programming',
    noLabourItems: 'No labour items listed.',
    noPartsItems: 'No spare parts listed.',
    item: 'Item',
    qty: 'Qty',
    unitPrice: 'Unit Price',
    lineTotal: 'Total',
    subtotal: 'Subtotal (excl. VAT)',
    vatLabel: 'VAT (15%)',
    grandTotal: 'Total Payable Amount (incl. VAT)',
    categories: {
      labor: 'Labour',
      parts: 'Parts',
      diagnostics: 'Diagnostics',
    },

    approveQuote: 'Approve Quotation',
    rejectQuote: 'Reject Quotation',
    submittingQuote: 'Submitting your decision...',
    confirmApproveTitle: 'Confirm Quotation Approval',
    confirmApproveMessage: 'Are you sure you want to approve this repair quotation and authorize the workshop to begin work?',
    confirmRejectTitle: 'Confirm Quotation Rejection',
    confirmRejectMessage: 'Rejecting the quotation will halt repair work and prepare the vehicle for collection. Do you wish to proceed?',
    confirmApproveBtn: 'Yes, Approve Quote',
    confirmRejectBtn: 'Yes, Reject Quote',
    cancelBtn: 'Cancel',
    quoteApprovedBanner: 'Quotation approved successfully. Vehicle moved to In Repair.',
    quoteRejectedBanner: 'Quotation rejected. Vehicle prepared for delivery.',
    quoteActionSuccessTitle: 'Decision Recorded',
    quoteActionErrorTitle: 'Action Failed',
    quoteActionErrorMessage: 'An error occurred while transmitting your decision. Please try again.',
    quoteDecisionMade: 'A decision has already been recorded for this quotation.',
    resetDemoAction: 'Reset Demo State (Awaiting Approval)',

    workshopInfoTitle: 'Workshop Details',
    workshopContact: 'Contact Workshop',
    callWorkshop: 'Phone Call',
    whatsappWorkshop: 'WhatsApp Chat',
    workingHours: 'Business Hours',
    workshopLocation: 'Branch & Location',

    refresh: 'Refresh',
    pullToRefresh: 'Pull down to refresh',
    loadingJob: 'Loading vehicle and repair information...',
    errorLoadingTitle: 'Failed to Load Job Information',
    errorLoadingMessage: 'Please check your network connection or server URL configuration and retry.',
    retry: 'Retry',
    backToHome: 'Back to Home',
    close: 'Close',
    currency: 'SAR',
    networkError: 'Unable to reach the workshop API server.',
    networkHelpTitle: 'Running on a Physical Phone?',
    networkHelpTip: 'Configure your development machine IP in EXPO_PUBLIC_API_URL and ensure your phone is on the same local Wi-Fi.',
  },
};
