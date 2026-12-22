import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { FactorCategory } from '../types';

interface CategoryBadgeProps {
  category: FactorCategory;
}

const CATEGORY_META: Record<
  FactorCategory,
  { label: string; icon: keyof typeof Ionicons.glyphMap; color: string; bg: string }
> = {
  workload: {
    label: 'Workload',
    icon: 'briefcase-outline',
    color: '#6956D8',
    bg: 'rgba(105, 86, 216, 0.12)',
  },
  sleep: {
    label: 'Sleep',
    icon: 'moon-outline',
    color: '#36B8A5',
    bg: 'rgba(54, 184, 165, 0.14)',
  },
  control: {
    label: 'Control',
    icon: 'options-outline',
    color: '#F2A93B',
    bg: 'rgba(242, 169, 59, 0.14)',
  },
  recovery: {
    label: 'Recovery',
    icon: 'leaf-outline',
    color: '#35B779',
    bg: 'rgba(53, 183, 121, 0.14)',
  },
};

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({ category }) => {
  const { theme } = useTheme();
  const meta = CATEGORY_META[category];

  return (
    <View style={[styles.badge, { backgroundColor: meta.bg }]}>
      <Ionicons name={meta.icon} size={14} color={meta.color} style={styles.icon} />
      <Text style={[theme.typography.captionMedium, { color: meta.color }]}>
        {meta.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  icon: {
    marginRight: 5,
  },
});
