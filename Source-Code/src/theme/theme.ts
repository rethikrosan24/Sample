import { lightColors, darkColors, ThemeColors } from './colors';
import { typography } from './typography';
import { spacing, radii, shadows } from './spacing';

export interface AppTheme {
  isDark: boolean;
  colors: ThemeColors;
  typography: typeof typography;
  spacing: typeof spacing;
  radii: typeof radii;
  shadows: typeof shadows;
}

export const lightTheme: AppTheme = {
  isDark: false,
  colors: lightColors,
  typography,
  spacing,
  radii,
  shadows,
};

export const darkTheme: AppTheme = {
  isDark: true,
  colors: darkColors,
  typography,
  spacing,
  radii,
  shadows,
};
