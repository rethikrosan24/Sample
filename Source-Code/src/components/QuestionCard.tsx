import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { AssessmentQuestion } from '../types';
import { CategoryBadge } from './CategoryBadge';

interface QuestionCardProps {
  question: AssessmentQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedValue?: number;
  onSelect: (value: number) => void;
}

const SCALE_OPTIONS = [
  { value: 1, label: 'Never' },
  { value: 2, label: 'Rarely' },
  { value: 3, label: 'Sometimes' },
  { value: 4, label: 'Often' },
  { value: 5, label: 'Always' },
];

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  totalQuestions,
  selectedValue,
  onSelect,
}) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
          borderRadius: theme.radii.xl,
          ...(theme.isDark ? {} : theme.shadows.md),
        },
      ]}
    >
      <View style={styles.headerRow}>
        <CategoryBadge category={question.category} />
        <Text style={[theme.typography.captionMedium, { color: theme.colors.textSecondary }]}>
          Question {questionNumber} of {totalQuestions}
        </Text>
      </View>

      <Text
        style={[
          theme.typography.h3,
          { color: theme.colors.textPrimary, marginTop: 16, marginBottom: 20 },
        ]}
      >
        {question.text}
      </Text>

      <View style={styles.options}>
        {SCALE_OPTIONS.map((opt) => {
          const isSelected = selectedValue === opt.value;
          return (
            <TouchableOpacity
              key={opt.value}
              activeOpacity={0.8}
              onPress={() => onSelect(opt.value)}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              style={[
                styles.option,
                {
                  backgroundColor: isSelected
                    ? theme.colors.primary + '18'
                    : theme.colors.inputBg,
                  borderColor: isSelected
                    ? theme.colors.primary
                    : theme.colors.border,
                  borderRadius: theme.radii.md,
                },
              ]}
            >
              <View style={styles.optionLeft}>
                <View
                  style={[
                    styles.circle,
                    {
                      borderColor: isSelected
                        ? theme.colors.primary
                        : theme.colors.textSecondary,
                      backgroundColor: isSelected
                        ? theme.colors.primary
                        : 'transparent',
                    },
                  ]}
                >
                  {isSelected ? (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  ) : null}
                </View>
                <Text
                  style={[
                    theme.typography.bodyMedium,
                    {
                      color: isSelected
                        ? theme.colors.primary
                        : theme.colors.textPrimary,
                    },
                  ]}
                >
                  {opt.label}
                </Text>
              </View>
              <Text
                style={[
                  theme.typography.caption,
                  { color: theme.colors.textSecondary },
                ]}
              >
                {opt.value}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  options: {
    gap: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
});
