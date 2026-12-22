import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { RiskLevel } from '../types';

interface RiskIndicatorProps {
  score: number;
  riskLevel: RiskLevel;
  size?: 'sm' | 'md' | 'lg';
}

export const RiskIndicator: React.FC<RiskIndicatorProps> = ({
  score,
  riskLevel,
  size = 'md',
}) => {
  const { theme } = useTheme();

  const getColor = () => {
    switch (riskLevel) {
      case 'Low Risk':
        return { fg: theme.colors.success, bg: theme.colors.successLight };
      case 'Moderate Risk':
        return { fg: theme.colors.warning, bg: theme.colors.warningLight };
      case 'High Risk':
        return { fg: theme.colors.orange, bg: theme.colors.orangeLight };
      case 'Very High Risk':
        return { fg: theme.colors.highRisk, bg: theme.colors.highRiskLight };
    }
  };

  const { fg, bg } = getColor();

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: bg,
          paddingHorizontal: size === 'sm' ? 8 : size === 'lg' ? 14 : 10,
          paddingVertical: size === 'sm' ? 4 : size === 'lg' ? 7 : 5,
        },
      ]}
    >
      <View style={[styles.dot, { backgroundColor: fg }]} />
      <Text
        style={[
          size === 'sm' ? theme.typography.small : theme.typography.captionMedium,
          { color: fg },
        ]}
      >
        {riskLevel} ({score}/100)
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6,
  },
});
