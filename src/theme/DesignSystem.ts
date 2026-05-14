export const Colors = {
  background: '#F8FAFC', // Slate 50
  surface: '#FFFFFF',    // White
  sidebar: '#FFFFFF',
  border: '#E2E8F0',     // Slate 200
  
  primary: '#0F172A',    // Slate 900 (High contrast)
  secondary: '#64748B',  // Slate 500
  accent: '#3B82F6',     // Blue 500
  
  text: {
    primary: '#0F172A',  // Slate 900
    secondary: '#475569',// Slate 600
    muted: '#94A3B8',    // Slate 400
    inverse: '#FFFFFF',
  },
  
  status: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  }
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Typography = {
  h1: {
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 20,
    fontWeight: '600' as const,
    letterSpacing: -0.2,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500' as const,
    letterSpacing: 0.5,
  },
  navItem: {
    fontSize: 14,
    fontWeight: '500' as const,
  }
};
