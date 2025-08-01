/**
 * FocusFlow Color Palette
 * Based on the PRD specifications for a modern, calming aesthetic
 */

export const colors = {
  // Primary Colors - Main brand colors
  primary: {
    spaceCapt: '#102B53',      // Primary dark blue
    uclaBlue: '#50698D',       // Primary medium blue
  },

  // Secondary Colors - Supporting blues
  secondary: {
    cyanAzure: '#4E7AB1',      // Secondary medium blue
    airSuperiority: '#759FC0', // Secondary light blue
  },

  // Accent Color - For highlights and interactive elements
  accent: {
    pinkLavender: '#CEB5D4',   // Lilac/Pink accent
    lilac: '#CEB5D4',          // Alternative name for accent
  },

  // Neutral Colors - For text, backgrounds, and UI elements
  neutral: {
    white: '#FFFFFF',
    offWhite: '#FAFBFC',
    lightGray: '#F4F6F8',
    mediumGray: '#8B9BB4',
    darkGray: '#4A5568',
    nearBlack: '#1A202C',
    black: '#000000',
  },

  // Semantic Colors - For status and feedback
  semantic: {
    success: '#10B981',        // Green for success states
    warning: '#F59E0B',        // Amber for warnings
    error: '#EF4444',          // Red for errors
    info: '#3B82F6',          // Blue for information
  },

  // Theme-specific color sets
  light: {
    background: '#FFFFFF',
    surface: '#FAFBFC',
    surfaceElevated: '#F4F6F8',
    text: {
      primary: '#1A202C',
      secondary: '#4A5568',
      tertiary: '#8B9BB4',
    },
    border: '#E2E8F0',
    shadow: 'rgba(16, 43, 83, 0.1)',
  },

  dark: {
    background: '#0F172A',
    surface: '#1E293B',
    surfaceElevated: '#334155',
    text: {
      primary: '#F8FAFC',
      secondary: '#CBD5E1',
      tertiary: '#94A3B8',
    },
    border: '#334155',
    shadow: 'rgba(0, 0, 0, 0.3)',
  },
};

// CSS Custom Properties for easier usage
export const cssVariables = {
  light: {
    '--color-primary': colors.primary.spaceCapt,
    '--color-primary-medium': colors.primary.uclaBlue,
    '--color-secondary': colors.secondary.cyanAzure,
    '--color-secondary-light': colors.secondary.airSuperiority,
    '--color-accent': colors.accent.pinkLavender,
    '--color-background': colors.light.background,
    '--color-surface': colors.light.surface,
    '--color-surface-elevated': colors.light.surfaceElevated,
    '--color-text-primary': colors.light.text.primary,
    '--color-text-secondary': colors.light.text.secondary,
    '--color-text-tertiary': colors.light.text.tertiary,
    '--color-border': colors.light.border,
    '--color-shadow': colors.light.shadow,
    '--color-success': colors.semantic.success,
    '--color-warning': colors.semantic.warning,
    '--color-error': colors.semantic.error,
    '--color-info': colors.semantic.info,
  },
  dark: {
    '--color-primary': colors.primary.spaceCapt,
    '--color-primary-medium': colors.primary.uclaBlue,
    '--color-secondary': colors.secondary.cyanAzure,
    '--color-secondary-light': colors.secondary.airSuperiority,
    '--color-accent': colors.accent.pinkLavender,
    '--color-background': colors.dark.background,
    '--color-surface': colors.dark.surface,
    '--color-surface-elevated': colors.dark.surfaceElevated,
    '--color-text-primary': colors.dark.text.primary,
    '--color-text-secondary': colors.dark.text.secondary,
    '--color-text-tertiary': colors.dark.text.tertiary,
    '--color-border': colors.dark.border,
    '--color-shadow': colors.dark.shadow,
    '--color-success': colors.semantic.success,
    '--color-warning': colors.semantic.warning,
    '--color-error': colors.semantic.error,
    '--color-info': colors.semantic.info,
  },
};

// Tailwind CSS color extensions
export const tailwindColors = {
  primary: {
    DEFAULT: colors.primary.spaceCapt,
    medium: colors.primary.uclaBlue,
  },
  secondary: {
    DEFAULT: colors.secondary.cyanAzure,
    light: colors.secondary.airSuperiority,
  },
  accent: {
    DEFAULT: colors.accent.pinkLavender,
  },
  neutral: colors.neutral,
  semantic: colors.semantic,
};
