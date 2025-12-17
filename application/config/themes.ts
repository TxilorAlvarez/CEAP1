// Theme configuration system for multiple driving schools
export interface ThemeConfig {
  name: string;
  displayName: string;
  logo: string;
  colors: {
    primary: string;
    primaryDark: string;
    secondary: string;
    accent: string;
    gradientStart: string;
    gradientMiddle: string;
    gradientEnd: string;
  };
  darkColors?: {
    primary: string;
    primaryDark: string;
    secondary: string;
    accent: string;
    gradientStart: string;
    gradientMiddle: string;
    gradientEnd: string;
  };
}

export const themes: Record<string, ThemeConfig> = {
  motorland: {
    name: 'motorland',
    displayName: 'C.E.A Motorland',
    logo: '/logos/logo_motorland.png',
    colors: {
      primary: '#F59E0B', // yellow-500
      primaryDark: '#D97706', // yellow-600
      secondary: '#1F2937', // gray-800 (almost black)
      accent: '#FBBF24', // yellow-400
      gradientStart: '#F59E0B', // yellow-500
      gradientMiddle: '#FBBF24', // yellow-400
      gradientEnd: '#FCD34D', // yellow-300
    },
    darkColors: {
      primary: '#FBBF24', // yellow-400
      primaryDark: '#F59E0B', // yellow-500
      secondary: '#374151', // gray-700
      accent: '#FCD34D', // yellow-300
      gradientStart: '#D97706', // yellow-600
      gradientMiddle: '#F59E0B', // yellow-500
      gradientEnd: '#FBBF24', // yellow-400
    },
  },
  
  // Default CEAPI theme (example for other academies)
  ceapi: {
    name: 'ceapi',
    displayName: 'CEAPI Academia',
    logo: '/logos/logo_ceapi.png',
    colors: {
      primary: '#6366f1', // indigo-500
      primaryDark: '#4f46e5', // indigo-600
      secondary: '#8b5cf6', // purple-500
      accent: '#ec4899', // pink-500
      gradientStart: '#6366f1',
      gradientMiddle: '#8b5cf6',
      gradientEnd: '#ec4899',
    },
    darkColors: {
      primary: '#818cf8', // indigo-400
      primaryDark: '#6366f1', // indigo-500
      secondary: '#a78bfa', // purple-400
      accent: '#f472b6', // pink-400
      gradientStart: '#4338ca', // indigo-700
      gradientMiddle: '#7c3aed', // purple-600
      gradientEnd: '#be185d', // pink-700
    },
  },
};

// Current active theme - Change this to switch academies
export const CURRENT_THEME: keyof typeof themes = 'motorland';

export const currentTheme = themes[CURRENT_THEME];

