export const typography = {
  // Font families
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    mono: ['ui-monospace', 'SFMono-Regular', 'monospace'],
  },
  
  // Font sizes with line heights
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }], // 12px
    sm: ['0.875rem', { lineHeight: '1.25rem' }], // 14px
    base: ['1rem', { lineHeight: '1.5rem' }], // 16px
    lg: ['1.125rem', { lineHeight: '1.75rem' }], // 18px
    xl: ['1.25rem', { lineHeight: '1.75rem' }], // 20px
    '2xl': ['1.5rem', { lineHeight: '2rem' }], // 24px
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }], // 36px
    '5xl': ['3rem', { lineHeight: '3rem' }], // 48px
    '6xl': ['3.75rem', { lineHeight: '3.75rem' }], // 60px
  },
  
  // Font weights
  fontWeight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  
  // Letter spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },
  
  // Line heights
  lineHeight: {
    none: '1',
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },
} as const;

// Predefined text styles for consistent usage
export const textStyles = {
  // Headings
  h1: 'text-5xl font-bold text-gray-900 tracking-tight',
  h2: 'text-4xl font-bold text-gray-900 tracking-tight',
  h3: 'text-3xl font-bold text-gray-900 tracking-tight',
  h4: 'text-2xl font-semibold text-gray-900 tracking-tight',
  h5: 'text-xl font-semibold text-gray-900',
  h6: 'text-lg font-semibold text-gray-900',
  
  // Body text
  body: 'text-base text-gray-700 leading-relaxed',
  bodyLarge: 'text-lg text-gray-700 leading-relaxed',
  bodySmall: 'text-sm text-gray-600 leading-relaxed',
  
  // UI text
  label: 'text-sm font-medium text-gray-700',
  caption: 'text-xs text-gray-500 uppercase tracking-wide',
  button: 'text-sm font-medium',
  
  // Special pharma styles
  tagline: 'text-xl text-gray-600 leading-relaxed',
  heroTitle: 'text-5xl font-bold text-gray-900 tracking-tight leading-tight',
  heroSubtitle: 'text-xl text-gray-600 leading-relaxed',
  agentName: 'text-xl font-bold text-gray-900',
  agentRole: 'text-sm font-medium text-gray-600 uppercase tracking-wide',
  mentorCredit: 'text-xs text-gray-500',
} as const;