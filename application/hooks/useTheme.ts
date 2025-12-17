'use client';

import { useEffect } from 'react';
import { currentTheme } from '@/config/themes';

export const useTheme = () => {
  useEffect(() => {
    // Apply theme colors to CSS variables
    const root = document.documentElement;
    const colors = currentTheme.colors;
    const darkColors = currentTheme.darkColors || colors;

    // Set light mode colors
    root.style.setProperty('--auth-primary', colors.primary);
    root.style.setProperty('--auth-primary-dark', colors.primaryDark);
    root.style.setProperty('--auth-secondary', colors.secondary);
    root.style.setProperty('--auth-accent', colors.accent);
    root.style.setProperty('--gradient-start', colors.gradientStart);
    root.style.setProperty('--gradient-middle', colors.gradientMiddle);
    root.style.setProperty('--gradient-end', colors.gradientEnd);

    // Set dark mode colors
    const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const applyDarkMode = (isDark: boolean) => {
      if (isDark) {
        root.style.setProperty('--auth-primary', darkColors.primary);
        root.style.setProperty('--auth-primary-dark', darkColors.primaryDark);
        root.style.setProperty('--auth-secondary', darkColors.secondary);
        root.style.setProperty('--auth-accent', darkColors.accent);
        root.style.setProperty('--gradient-start', darkColors.gradientStart);
        root.style.setProperty('--gradient-middle', darkColors.gradientMiddle);
        root.style.setProperty('--gradient-end', darkColors.gradientEnd);
      } else {
        root.style.setProperty('--auth-primary', colors.primary);
        root.style.setProperty('--auth-primary-dark', colors.primaryDark);
        root.style.setProperty('--auth-secondary', colors.secondary);
        root.style.setProperty('--auth-accent', colors.accent);
        root.style.setProperty('--gradient-start', colors.gradientStart);
        root.style.setProperty('--gradient-middle', colors.gradientMiddle);
        root.style.setProperty('--gradient-end', colors.gradientEnd);
      }
    };

    applyDarkMode(darkModeMediaQuery.matches);
    
    const listener = (e: MediaQueryListEvent) => applyDarkMode(e.matches);
    darkModeMediaQuery.addEventListener('change', listener);

    return () => darkModeMediaQuery.removeEventListener('change', listener);
  }, []);

  return currentTheme;
};

