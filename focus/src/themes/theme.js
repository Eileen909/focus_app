/**
 * Theme utilities and helper functions for FocusFlow
 */

import { colors, cssVariables } from './colors.js';

// Theme context values
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
};

// Utility function to apply CSS variables to the document
export const applyTheme = (theme) => {
  const root = document.documentElement;
  const themeVariables = cssVariables[theme];
  
  Object.entries(themeVariables).forEach(([property, value]) => {
    root.style.setProperty(property, value);
  });
  
  // Add theme class to body for theme-specific styling
  document.body.className = document.body.className.replace(/theme-\w+/g, '');
  document.body.classList.add(`theme-${theme}`);
};

// Get system theme preference
export const getSystemTheme = () => {
  if (typeof window !== 'undefined') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
};

// Theme detection and application
export const initializeTheme = () => {
  if (typeof window === 'undefined') return 'light';
  
  const stored = localStorage.getItem('focusflow-theme');
  let theme = stored || THEMES.SYSTEM;
  
  if (theme === THEMES.SYSTEM) {
    theme = getSystemTheme();
  }
  
  applyTheme(theme);
  return theme;
};

// Save theme preference
export const saveThemePreference = (theme) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('focusflow-theme', theme);
    
    const actualTheme = theme === THEMES.SYSTEM ? getSystemTheme() : theme;
    applyTheme(actualTheme);
  }
};

// Color utility functions for dynamic styling
export const getColor = (colorPath, theme = 'light') => {
  const path = colorPath.split('.');
  let color = colors;
  
  for (const segment of path) {
    color = color[segment];
    if (!color) return null;
  }
  
  return color;
};

// Generate gradient strings
export const gradients = {
  primary: `linear-gradient(135deg, ${colors.primary.spaceCapt} 0%, ${colors.primary.uclaBlue} 100%)`,
  secondary: `linear-gradient(135deg, ${colors.secondary.cyanAzure} 0%, ${colors.secondary.airSuperiority} 100%)`,
  accent: `linear-gradient(135deg, ${colors.accent.pinkLavender} 0%, ${colors.secondary.airSuperiority} 100%)`,
  calm: `linear-gradient(135deg, ${colors.secondary.airSuperiority} 0%, ${colors.accent.pinkLavender} 100%)`,
};

// Shadow utilities
export const shadows = {
  sm: '0 1px 2px 0 var(--color-shadow)',
  md: '0 4px 6px -1px var(--color-shadow)',
  lg: '0 10px 15px -3px var(--color-shadow)',
  focus: `0 0 0 3px ${colors.accent.pinkLavender}40`, // 40 is hex opacity
};

// Animation durations for consistent timing
export const animations = {
  fast: '150ms',
  normal: '300ms',
  slow: '500ms',
  ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
};

export default {
  colors,
  cssVariables,
  THEMES,
  applyTheme,
  getSystemTheme,
  initializeTheme,
  saveThemePreference,
  getColor,
  gradients,
  shadows,
  animations,
};
