import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { AppButton, AppHeader, AppTextInput } from '../../components';
import { WorkArrangement } from '../../types';

const ARRANGEMENTS: WorkArrangement[] = ['Remote', 'Hybrid', 'Office'];
const DAYS = ['Sunday', 'Monday', 'Wednesday', 'Friday', 'Saturday'];

export const ProfileSetupScreen: React.FC = () => {
  const { theme } = useTheme();
  const { user, updateProfile, clearNewRegistration } = useAuth();
  const { updateSettings } = useAppData();

  const [jobRole, setJobRole] = useState(user?.jobRole || '');
  const [industry, setIndustry] = useState(user?.industry || '');
  const [workArrangement, setWorkArrangement] = useState<WorkArrangement>(
    user?.workArrangement || 'Hybrid'
  );
  const [typicalHours, setTypicalHours] = useState(user?.typicalHours || '9:00 AM - 5:30 PM');
  const [checkinDay, setCheckinDay] = useState(user?.preferredCheckinDay || 'Sunday');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleSave = async () => {
    await updateProfile({
      jobRole: jobRole.trim() || undefined,
      industry: industry.trim() || undefined,
      workArrangement,
      typicalHours: typicalHours.trim() || undefined,
      preferredCheckinDay: checkinDay,
      notificationsEnabled,
    });
    await updateSettings({
      checkinDay,
      notificationsEnabled,
    });
    clearNewRegistration();
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <AppHeader
        title="Personalize Profile"
        subtitle="Optional details to tailor your experience"
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        <AppTextInput
          label="Job Role (Optional)"
          placeholder="e.g. Software Engineer"
          value={jobRole}
          onChangeText={setJobRole}
          leftIcon="briefcase-outline"
        />
        <AppTextInput
          label="Industry (Optional)"
          placeholder="e.g. Technology, Healthcare, Finance"
          value={industry}
          onChangeText={setIndustry}
          leftIcon="layers-outline"
        />
        <AppTextInput
          label="Typical Working Hours (Optional)"
          placeholder="e.g. 9:00 AM - 5:30 PM"
          value={typicalHours}
          onChangeText={setTypicalHours}
          leftIcon="time-outline"
        />

        <Text style={[theme.typography.captionMedium, { color: theme.colors.textPrimary, marginBottom: 8 }]}>
          Working Arrangement
        </Text>
        <View style={styles.chipRow}>
          {ARRANGEMENTS.map((arr) => {
            const active = workArrangement === arr;
            return (
              <TouchableOpacity
                key={arr}
                onPress={() => setWorkArrangement(arr)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? theme.colors.primary : theme.colors.card,
                    borderColor: active ? theme.colors.primary : theme.colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    theme.typography.captionMedium,
                    { color: active ? '#FFFFFF' : theme.colors.textPrimary },
                  ]}
                >
                  {arr}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={[theme.typography.captionMedium, { color: theme.colors.textPrimary, marginTop: 14, marginBottom: 8 }]}>
          Preferred Weekly Check-in Day
        </Text>
        <View style={styles.chipRow}>
          {DAYS.map((day) => {
            const active = checkinDay === day;
            return (
              <TouchableOpacity
                key={day}
                onPress={() => setCheckinDay(day)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? theme.colors.accent : theme.colors.card,
                    borderColor: active ? theme.colors.accent : theme.colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    theme.typography.captionMedium,
                    { color: active ? '#FFFFFF' : theme.colors.textPrimary },
                  ]}
                >
                  {day}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View
          style={[
            styles.switchRow,
            { backgroundColor: theme.colors.card, borderColor: theme.colors.border },
          ]}
        >
          <View style={{ flex: 1 }}>
            <Text style={[theme.typography.bodyMedium, { color: theme.colors.textPrimary }]}>
              Weekly Check-in Reminders
            </Text>
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
              Gentle reminder on your preferred day
            </Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ true: theme.colors.primary }}
          />
        </View>

        <AppButton title="Complete Setup" onPress={handleSave} size="lg" style={{ marginTop: 20 }} />
        <AppButton
          title="Skip for Now"
          variant="ghost"
          onPress={clearNewRegistration}
          style={{ marginTop: 8 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 18,
  },
});
