/**
 * FocusFlow Themes - Export all theme-related utilities
 */

export { colors, cssVariables, tailwindColors } from './colors.js';
export { 
  THEMES, 
  applyTheme, 
  getSystemTheme, 
  initializeTheme, 
  saveThemePreference, 
  getColor,
  gradients,
  shadows,
  animations 
} from './theme.js';

// Default export for convenience
export { default as theme } from './theme.js';
