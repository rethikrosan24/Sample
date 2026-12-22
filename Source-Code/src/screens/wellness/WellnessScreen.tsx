import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { AppButton, AppCard, AppHeader, AppTextInput } from '../../components';
import { MoodType } from '../../types';
import { getTodayISO } from '../../utils/dateUtils';
import { WELLNESS_TIPS } from '../../constants/recommendations';

const MOODS: { label: MoodType; emoji: string }[] = [
  { label: 'Very Happy', emoji: '😄' },
  { label: 'Happy', emoji: '🙂' },
  { label: 'Neutral', emoji: '😐' },
  { label: 'Stressed', emoji: '😟' },
  { label: 'Exhausted', emoji: '😫' },
];

export const WellnessScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { moodEntries, addMoodEntry } = useAppData();

  const [selectedMood, setSelectedMood] = useState<MoodType>('Happy');
  const [energy, setEnergy] = useState<number>(3);
  const [note, setNote] = useState('');

  const handleSaveMood = async () => {
    if (!user) return;
    await addMoodEntry({
      id: `mood_${Date.now()}`,
      userId: user.id,
      mood: selectedMood,
      energyLevel: energy,
      notes: note.trim() || undefined,
      entryDate: getTodayISO(),
      createdAt: new Date().toISOString(),
    });
    setNote('');
    Alert.alert('Saved', 'Your daily mood and energy check-in has been recorded.');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <AppHeader title="Daily Wellness" subtitle="Supportive habits between check-ins" />
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Daily Mood & Energy Check-in */}
        <AppCard style={styles.card}>
          <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary, marginBottom: 10 }]}>
            Daily Mood & Energy Check-in
          </Text>
          <View style={styles.moodRow}>
            {MOODS.map((m) => {
              const active = selectedMood === m.label;
              return (
                <TouchableOpacity
                  key={m.label}
                  onPress={() => setSelectedMood(m.label)}
                  style={[
                    styles.moodBtn,
                    {
                      backgroundColor: active ? theme.colors.primary + '18' : theme.colors.inputBg,
                      borderColor: active ? theme.colors.primary : theme.colors.border,
                    },
                  ]}
                >
                  <Text style={styles.emoji}>{m.emoji}</Text>
                  <Text style={[theme.typography.small, { color: theme.colors.textPrimary, marginTop: 4 }]} numberOfLines={1}>
                    {m.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[theme.typography.captionMedium, { color: theme.colors.textPrimary, marginTop: 14, marginBottom: 8 }]}>
            Energy Level (1–5)
          </Text>
          <View style={styles.energyRow}>
            {[1, 2, 3, 4, 5].map((lvl) => (
              <TouchableOpacity
                key={lvl}
                onPress={() => setEnergy(lvl)}
                style={[
                  styles.energyDot,
                  {
                    backgroundColor: energy === lvl ? theme.colors.accent : theme.colors.inputBg,
                    borderColor: energy === lvl ? theme.colors.accent : theme.colors.border,
                  },
                ]}
              >
                <Text style={[theme.typography.captionMedium, { color: energy === lvl ? '#FFFFFF' : theme.colors.textPrimary }]}>
                  {lvl}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <AppTextInput
            placeholder="Optional note about your day..."
            value={note}
            onChangeText={setNote}
            containerStyle={{ marginTop: 14, marginBottom: 10 }}
          />
          <AppButton title="Save Daily Check-in" size="sm" onPress={handleSaveMood} />
          {moodEntries.length > 0 ? (
            <Text style={[theme.typography.small, { color: theme.colors.textSecondary, marginTop: 8 }]}>
              Latest: {moodEntries[0].mood} • Energy {moodEntries[0].energyLevel}/5 ({moodEntries[0].entryDate})
            </Text>
          ) : null}
        </AppCard>

        {/* Interactive Tools */}
        <View style={styles.toolsRow}>
          <AppCard style={styles.toolCard} onPress={() => navigation.navigate('BreathingExercise')}>
            <Ionicons name="aperture-outline" size={26} color={theme.colors.accent} />
            <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary, marginTop: 8 }]}>
              Breathing
            </Text>
            <Text style={[theme.typography.small, { color: theme.colors.textSecondary }]}>
              Guided 4-4-4 reset
            </Text>
          </AppCard>

          <AppCard style={styles.toolCard} onPress={() => navigation.navigate('Journal')}>
            <Ionicons name="book-outline" size={26} color={theme.colors.primary} />
            <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary, marginTop: 8 }]}>
              Private Journal
            </Text>
            <Text style={[theme.typography.small, { color: theme.colors.textSecondary }]}>
              Personal reflections
            </Text>
          </AppCard>
        </View>

        {/* Daily Wellness Tips */}
        <Text style={[theme.typography.h3, { color: theme.colors.textPrimary, marginTop: 16, marginBottom: 10 }]}>
          Wellness Tips
        </Text>
        {WELLNESS_TIPS.map((tip) => (
          <AppCard key={tip.id} style={styles.tipCard}>
            <Text style={[theme.typography.small, { color: theme.colors.accent, fontWeight: '700' }]}>
              {tip.category.toUpperCase()}
            </Text>
            <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary, marginTop: 4 }]}>
              {tip.title}
            </Text>
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: 4 }]}>
              {tip.body}
            </Text>
          </AppCard>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  card: { marginBottom: 14 },
  moodRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 6 },
  moodBtn: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 12, borderWidth: 1 },
  emoji: { fontSize: 22 },
  energyRow: { flexDirection: 'row', gap: 10 },
  energyDot: { flex: 1, height: 38, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  toolsRow: { flexDirection: 'row', gap: 12 },
  toolCard: { flex: 1 },
  tipCard: { marginBottom: 10 },
});
