import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAppData } from '../../context/AppDataContext';
import { AppButton, AppCard, AppHeader, AppTextInput, CategoryBadge, EmptyState } from '../../components';
import { FactorCategory } from '../../types';

export const RecommendationsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const {
    recommendations,
    toggleRecommendationComplete,
    toggleRecommendationFavorite,
    goals,
    addGoal,
    toggleGoal,
    deleteGoal,
  } = useAppData();

  const [goalText, setGoalText] = useState('');
  const [goalCat, setGoalCat] = useState<FactorCategory>('workload');

  const completedCount = recommendations.filter((r) => r.completed).length;

  const handleAddGoal = async () => {
    if (!goalText.trim()) return;
    await addGoal(goalText, goalCat);
    setGoalText('');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <AppHeader
        title="Boundary Actions"
        subtitle={`${completedCount}/${recommendations.length} actions completed`}
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        {recommendations.length === 0 ? (
          <EmptyState
            icon="bulb-outline"
            title="No recommendations yet"
            description="Complete a weekly check-in to receive tailored boundary-setting actions."
            actionLabel="Start Check-in"
            onAction={() => navigation.navigate('MainTabs', { screen: 'CheckInTab' })}
          />
        ) : (
          recommendations.map((rec) => (
            <AppCard key={rec.id} style={styles.card}>
              <View style={styles.cardTop}>
                <CategoryBadge category={rec.category} />
                <TouchableOpacity onPress={() => toggleRecommendationFavorite(rec.id)}>
                  <Ionicons
                    name={rec.isFavorite ? 'heart' : 'heart-outline'}
                    size={22}
                    color={rec.isFavorite ? theme.colors.highRisk : theme.colors.textSecondary}
                  />
                </TouchableOpacity>
              </View>
              <Text
                style={[
                  theme.typography.subtitle,
                  {
                    color: theme.colors.textPrimary,
                    marginTop: 10,
                    textDecorationLine: rec.completed ? 'line-through' : 'none',
                  },
                ]}
              >
                {rec.title}
              </Text>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: 4 }]}>
                {rec.description}
              </Text>
              <TouchableOpacity
                onPress={() => toggleRecommendationComplete(rec.id)}
                style={styles.completeBtn}
              >
                <Ionicons
                  name={rec.completed ? 'checkmark-circle' : 'ellipse-outline'}
                  size={20}
                  color={rec.completed ? theme.colors.success : theme.colors.primary}
                />
                <Text
                  style={[
                    theme.typography.captionMedium,
                    {
                      color: rec.completed ? theme.colors.success : theme.colors.primary,
                      marginLeft: 6,
                    },
                  ]}
                >
                  {rec.completed ? 'Completed' : 'Mark as Completed'}
                </Text>
              </TouchableOpacity>
            </AppCard>
          ))
        )}

        <Text style={[theme.typography.h3, { color: theme.colors.textPrimary, marginTop: 16, marginBottom: 10 }]}>
          Personal Weekly Goals
        </Text>
        <AppCard style={styles.card}>
          <AppTextInput
            placeholder="Add a small weekly goal (e.g. Log off by 6 PM)"
            value={goalText}
            onChangeText={setGoalText}
          />
          <View style={styles.catRow}>
            {(['workload', 'sleep', 'control', 'recovery'] as FactorCategory[]).map((c) => (
              <TouchableOpacity
                key={c}
                onPress={() => setGoalCat(c)}
                style={[
                  styles.catChip,
                  {
                    backgroundColor: goalCat === c ? theme.colors.primary : theme.colors.inputBg,
                    borderColor: goalCat === c ? theme.colors.primary : theme.colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    theme.typography.small,
                    { color: goalCat === c ? '#FFFFFF' : theme.colors.textPrimary, textTransform: 'capitalize' },
                  ]}
                >
                  {c}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <AppButton title="Add Goal" size="sm" onPress={handleAddGoal} style={{ marginTop: 10 }} />
        </AppCard>

        {goals.map((g) => (
          <AppCard key={g.id} style={styles.goalCard}>
            <TouchableOpacity onPress={() => toggleGoal(g.id)} style={styles.goalLeft}>
              <Ionicons
                name={g.completed ? 'checkbox' : 'square-outline'}
                size={20}
                color={g.completed ? theme.colors.success : theme.colors.primary}
              />
              <Text
                style={[
                  theme.typography.body,
                  {
                    color: theme.colors.textPrimary,
                    marginLeft: 10,
                    flex: 1,
                    textDecorationLine: g.completed ? 'line-through' : 'none',
                  },
                ]}
              >
                {g.title}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteGoal(g.id)}>
              <Ionicons name="trash-outline" size={18} color={theme.colors.textSecondary} />
            </TouchableOpacity>
          </AppCard>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  card: { marginBottom: 12 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  completeBtn: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  catRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  catChip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, borderWidth: 1 },
  goalCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  goalLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 8 },
});
