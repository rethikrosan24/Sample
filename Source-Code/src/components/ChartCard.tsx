import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { AppCard } from './AppCard';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
  children: React.ReactNode;
  style?: ViewStyle;
}

export const ChartCard: React.FC<ChartCardProps> = ({
  title,
  subtitle,
  rightElement,
  children,
  style,
}) => {
  const { theme } = useTheme();

  return (
    <AppCard style={style}>
      <View style={styles.header}>
        <View style={styles.titleWrap}>
          <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary }]}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: 2 }]}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        {rightElement}
      </View>
      <View style={styles.body}>{children}</View>
    </AppCard>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  titleWrap: {
    flex: 1,
    paddingRight: 8,
  },
  body: {
    width: '100%',
  },
});
