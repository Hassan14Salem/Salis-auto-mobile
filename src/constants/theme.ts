export const THEME = {
  colors: {
    primary: '#1E3A8A', // Deep Navy
    primaryLight: '#3B82F6',
    primaryDark: '#1E293B',
    accent: '#0284C7',
    
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceSubtle: '#F1F5F9',
    
    text: '#0F172A',
    textMuted: '#64748B',
    textLight: '#94A3B8',
    textInverse: '#FFFFFF',

    border: '#E2E8F0',
    borderLight: '#F1F5F9',
    divider: '#CBD5E1',

    success: '#059669',
    successLight: '#ECFDF5',
    successBorder: '#A7F3D0',

    warning: '#D97706',
    warningLight: '#FFFBEB',
    warningBorder: '#FDE68A',

    danger: '#DC2626',
    dangerLight: '#FEF2F2',
    dangerBorder: '#FECACA',

    info: '#2563EB',
    infoLight: '#EFF6FF',
    infoBorder: '#BFDBFE',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  radii: {
    sm: 6,
    md: 10,
    lg: 14,
    xl: 18,
    full: 9999,
  },
  typography: {
    fontFamily: undefined, // uses system font
    sizes: {
      xs: 11,
      sm: 13,
      base: 15,
      lg: 17,
      xl: 20,
      xxl: 24,
      title: 28,
    },
    weights: {
      regular: '400' as const,
      medium: '500' as const,
      semibold: '600' as const,
      bold: '700' as const,
    },
  },
  shadows: {
    card: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
    },
    hover: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
    },
  },
};
