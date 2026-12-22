export const palette = {
  primary: '#6956D8',
  primaryDark: '#5240C4',
  primaryLight: '#8B7CE8',
  secondary: '#A99AF5',
  accent: '#36B8A5',
  accentLight: '#E3F7F4',
  backgroundLight: '#F7F5FF',
  cardLight: '#FFFFFF',
  success: '#35B779',
  successLight: '#E6F7EF',
  warning: '#F2A93B',
  warningLight: '#FEF5E6',
  orange: '#F0833A',
  orangeLight: '#FEF0E6',
  highRisk: '#E66B73',
  highRiskLight: '#FDECEE',
  textPrimaryLight: '#25243A',
  textSecondaryLight: '#85849A',
  borderLight: '#E8E5F5',

  // Dark mode
  backgroundDark: '#12111D',
  cardDark: '#1C1A2E',
  cardElevatedDark: '#25223B',
  textPrimaryDark: '#F5F4FA',
  textSecondaryDark: '#9D9BB3',
  borderDark: '#2E2B47',

  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export interface ThemeColors {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  accent: string;
  accentLight: string;
  background: string;
  card: string;
  cardElevated: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  success: string;
  successLight: string;
  warning: string;
  warningLight: string;
  orange: string;
  orangeLight: string;
  highRisk: string;
  highRiskLight: string;
  white: string;
  tabBarBg: string;
  inputBg: string;
  overlay: string;
}

export const lightColors: ThemeColors = {
  primary: palette.primary,
  primaryDark: palette.primaryDark,
  primaryLight: palette.primaryLight,
  secondary: palette.secondary,
  accent: palette.accent,
  accentLight: palette.accentLight,
  background: palette.backgroundLight,
  card: palette.cardLight,
  cardElevated: '#FBF9FF',
  textPrimary: palette.textPrimaryLight,
  textSecondary: palette.textSecondaryLight,
  border: palette.borderLight,
  success: palette.success,
  successLight: palette.successLight,
  warning: palette.warning,
  warningLight: palette.warningLight,
  orange: palette.orange,
  orangeLight: palette.orangeLight,
  highRisk: palette.highRisk,
  highRiskLight: palette.highRiskLight,
  white: palette.white,
  tabBarBg: palette.white,
  inputBg: '#F9F8FE',
  overlay: 'rgba(37, 36, 58, 0.45)',
};

export const darkColors: ThemeColors = {
  primary: '#7D6CE6',
  primaryDark: palette.primary,
  primaryLight: palette.secondary,
  secondary: palette.secondary,
  accent: '#42C9B5',
  accentLight: 'rgba(54, 184, 165, 0.16)',
  background: palette.backgroundDark,
  card: palette.cardDark,
  cardElevated: palette.cardElevatedDark,
  textPrimary: palette.textPrimaryDark,
  textSecondary: palette.textSecondaryDark,
  border: palette.borderDark,
  success: '#42C98A',
  successLight: 'rgba(53, 183, 121, 0.16)',
  warning: '#F5B851',
  warningLight: 'rgba(242, 169, 59, 0.16)',
  orange: '#F59351',
  orangeLight: 'rgba(240, 131, 58, 0.16)',
  highRisk: '#EE7D85',
  highRiskLight: 'rgba(230, 107, 115, 0.16)',
  white: palette.white,
  tabBarBg: palette.cardDark,
  inputBg: '#232038',
  overlay: 'rgba(0, 0, 0, 0.65)',
};
