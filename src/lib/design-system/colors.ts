export const colors = {
  // Primary palette - Professional Blues
  primary: {
    50: '#E3F2FD',
    100: '#BBDEFB',
    200: '#90CAF9',
    300: '#64B5F6',
    400: '#42A5F5',
    500: '#0056B3', // Main brand color
    600: '#004B9F',
    700: '#00408A',
    800: '#003576',
    900: '#002B5C',
  },
  
  // Secondary palette - Trust Greens
  secondary: {
    50: '#E0F2F1',
    100: '#B2DFDB',
    200: '#80CBC4',
    300: '#4DB6AC',
    400: '#26A69A',
    500: '#00796B', // Secondary brand color
    600: '#00695C',
    700: '#00574B',
    800: '#00463A',
    900: '#00352A',
  },
  
  // Accent palette - Innovation Purple
  accent: {
    50: '#EDE7F6',
    100: '#D1C4E9',
    200: '#B39DDB',
    300: '#9575CD',
    400: '#7E57C2',
    500: '#5E35B1', // Accent color
    600: '#512DA8',
    700: '#4527A0',
    800: '#311B92',
    900: '#1A0E4E',
  },
  
  // Pharma-specific semantic colors
  pharma: {
    trust: '#00796B',
    innovation: '#5E35B1', 
    professional: '#0056B3',
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',
  },
  
  // Neutral grays
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
} as const;

export const gradients = {
  primary: 'bg-gradient-to-r from-primary-500 to-primary-600',
  secondary: 'bg-gradient-to-r from-secondary-500 to-secondary-600', 
  accent: 'bg-gradient-to-r from-accent-500 to-accent-600',
  pharmaHero: 'bg-gradient-to-br from-primary-50 to-accent-50',
  pharmaPro: 'bg-gradient-to-r from-pharma-professional to-pharma-innovation',
  trust: 'bg-gradient-to-r from-pharma-trust to-secondary-500',
} as const;