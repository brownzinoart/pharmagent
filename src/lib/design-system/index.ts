// Design system exports
export { colors, gradients } from './colors';
export { typography, textStyles } from './typography';
export { spacing, containers, breakpoints } from './spacing';

// Design tokens as a complete system
export const designSystem = {
  colors: {
    primary: {
      50: '#E3F2FD',
      500: '#0056B3',
      600: '#004B9F',
    },
    secondary: {
      50: '#E0F2F1',
      500: '#00796B',
      600: '#00695C',
    },
    accent: {
      50: '#EDE7F6',
      500: '#5E35B1',
      600: '#512DA8',
    },
    pharma: {
      trust: '#00796B',
      innovation: '#5E35B1',
      professional: '#0056B3',
      success: '#4CAF50',
      warning: '#FF9800',
      error: '#F44336',
    },
  },
  
  typography: {
    scale: {
      xs: '0.75rem',
      sm: '0.875rem', 
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
    },
    weight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
  
  spacing: {
    xs: '0.5rem',
    sm: '0.75rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
  },
  
  borderRadius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    full: '9999px',
  },
  
  shadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  },
} as const;