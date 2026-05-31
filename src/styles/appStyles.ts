export const colors = {
  primary: '#D97706',
  primaryDark: '#92400E',
  primaryLight: '#FEF3C7',

  background: '#FFF8F0',
  surface: '#FFFFFF',
  surfaceMuted: '#FDF2E9',

  text: '#1F2933',
  textMuted: '#6B7280',
  textLight: '#FFFFFF',

  border: '#E5E7EB',

  success: '#138A57',
  successLight: '#E6F6EF',

  danger: '#C0392B',
  dangerLight: '#FDEDEC',

  warning: '#F59E0B',
  warningLight: '#FFF7ED',

  inputBackground: '#FFFFFF',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  round: 999,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 26,
  xxl: 34,
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const shadow = {
  card: {
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 6,
  },
  floating: {
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.16,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowRadius: 8,
  },
};