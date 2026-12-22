import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { AppButton, AppCard, AppHeader, ConfirmationDialog } from '../../components';
import { ThemePreference } from '../../types';
import { syncNotificationSchedules } from '../../services/notificationService';

export const SettingsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme, preference, setPreference } = useTheme();
  const { user, logout, deleteAccount } = useAuth();
  const { settings, updateSettings, clearAssessmentHistory, exportAllDataJSON } = useAppData();

  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleExportData = async () => {
    const json = exportAllDataJSON();
    try {
      await Share.share({ message: json, title: 'BurnoutRadar Personal Data Export' });
    } catch {
      Alert.alert('Export Ready', 'Your personal data JSON is ready.');
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <AppHeader title="Profile & Settings" subtitle={user?.email} />
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Account */}
        <AppCard style={styles.card}>
          <Text style={[theme.typography.h3, { color: theme.colors.textPrimary }]}>
            {user?.fullName || 'User'}
          </Text>
          <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: 2 }]}>
            {[user?.jobRole, user?.organization].filter(Boolean).join(' • ') || 'Working Professional'}
          </Text>
          <View style={styles.rowBtns}>
            <AppButton
              title="Assessment History"
              size="sm"
              variant="outline"
              onPress={() => navigation.navigate('AssessmentHistory')}
              style={{ flex: 1 }}
            />
            <AppButton
              title="Reports"
              size="sm"
              variant="secondary"
              onPress={() => navigation.navigate('MonthlyReport')}
              style={{ flex: 1 }}
            />
          </View>
        </AppCard>

        {/* Appearance */}
        <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary, marginBottom: 8 }]}>
          Appearance
        </Text>
        <AppCard style={styles.card}>
          <View style={styles.themeRow}>
            {(['light', 'dark', 'system'] as ThemePreference[]).map((mode) => {
              const active = preference === mode;
              return (
                <TouchableOpacity
                  key={mode}
                  onPress={() => setPreference(mode)}
                  style={[
                    styles.themeChip,
                    {
                      backgroundColor: active ? theme.colors.primary : theme.colors.inputBg,
                      borderColor: active ? theme.colors.primary : theme.colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      theme.typography.captionMedium,
                      { color: active ? '#FFFFFF' : theme.colors.textPrimary, textTransform: 'capitalize' },
                    ]}
                  >
                    {mode}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </AppCard>

        {/* Notifications */}
        <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary, marginBottom: 8 }]}>
          Notifications & Reminders
        </Text>
        <AppCard style={styles.card}>
          <View style={styles.switchRow}>
            <Text style={[theme.typography.body, { color: theme.colors.textPrimary }]}>
              Weekly Check-in Reminder
            </Text>
            <Switch
              value={settings.weeklyReminderEnabled}
              onValueChange={async (v) => {
                await updateSettings({ weeklyReminderEnabled: v });
                await syncNotificationSchedules({
                  weeklyReminderEnabled: v,
                  dailyMoodReminderEnabled: settings.dailyMoodReminderEnabled,
                  breakReminderEnabled: settings.breakReminderEnabled,
                });
              }}
              trackColor={{ true: theme.colors.primary }}
            />
          </View>
          <View style={[styles.switchRow, { marginTop: 12 }]}>
            <Text style={[theme.typography.body, { color: theme.colors.textPrimary }]}>
              Daily Mood Reminder
            </Text>
            <Switch
              value={settings.dailyMoodReminderEnabled}
              onValueChange={async (v) => {
                await updateSettings({ dailyMoodReminderEnabled: v });
                await syncNotificationSchedules({
                  weeklyReminderEnabled: settings.weeklyReminderEnabled,
                  dailyMoodReminderEnabled: v,
                  breakReminderEnabled: settings.breakReminderEnabled,
                });
              }}
              trackColor={{ true: theme.colors.primary }}
            />
          </View>
          <View style={[styles.switchRow, { marginTop: 12 }]}>
            <Text style={[theme.typography.body, { color: theme.colors.textPrimary }]}>
              Break Reminders
            </Text>
            <Switch
              value={settings.breakReminderEnabled}
              onValueChange={async (v) => {
                await updateSettings({ breakReminderEnabled: v });
                await syncNotificationSchedules({
                  weeklyReminderEnabled: settings.weeklyReminderEnabled,
                  dailyMoodReminderEnabled: settings.dailyMoodReminderEnabled,
                  breakReminderEnabled: v,
                });
              }}
              trackColor={{ true: theme.colors.primary }}
            />
          </View>
        </AppCard>

        {/* Privacy & Data */}
        <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary, marginBottom: 8 }]}>
          Privacy & Data
        </Text>
        <AppCard style={styles.card}>
          <TouchableOpacity onPress={handleExportData} style={styles.actionRow}>
            <Ionicons name="download-outline" size={20} color={theme.colors.primary} />
            <Text style={[theme.typography.body, { color: theme.colors.textPrimary, marginLeft: 10 }]}>
              Download Personal Data (JSON)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setConfirmClear(true)} style={[styles.actionRow, { marginTop: 14 }]}>
            <Ionicons name="trash-outline" size={20} color={theme.colors.warning} />
            <Text style={[theme.typography.body, { color: theme.colors.warning, marginLeft: 10 }]}>
              Delete Assessment History
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setConfirmDelete(true)} style={[styles.actionRow, { marginTop: 14 }]}>
            <Ionicons name="person-remove-outline" size={20} color={theme.colors.highRisk} />
            <Text style={[theme.typography.body, { color: theme.colors.highRisk, marginLeft: 10 }]}>
              Delete Account
            </Text>
          </TouchableOpacity>
        </AppCard>

        {/* About */}
        <AppCard style={styles.card}>
          <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary }]}>
            About BurnoutRadar
          </Text>
          <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: 4 }]}>
            Version 1.0.0 • BurnoutRadar is a personal wellness self-monitoring tool, not a medical diagnostic application. Your data stays private to your account.
          </Text>
        </AppCard>

        <AppButton title="Log Out" variant="outline" onPress={logout} />
      </ScrollView>

      <ConfirmationDialog
        visible={confirmClear}
        title="Delete Assessment History?"
        message="This will permanently delete all your past weekly assessments and recommendations."
        confirmLabel="Delete"
        destructive
        onConfirm={async () => {
          await clearAssessmentHistory();
          setConfirmClear(false);
        }}
        onCancel={() => setConfirmClear(false)}
      />

      <ConfirmationDialog
        visible={confirmDelete}
        title="Delete Account?"
        message="This will permanently delete your account and all stored wellness data."
        confirmLabel="Delete Account"
        destructive
        onConfirm={async () => {
          setConfirmDelete(false);
          await deleteAccount();
        }}
        onCancel={() => setConfirmDelete(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  card: { marginBottom: 16 },
  rowBtns: { flexDirection: 'row', gap: 10, marginTop: 14 },
  themeRow: { flexDirection: 'row', gap: 10 },
  themeChip: { flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1, alignItems: 'center' },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  actionRow: { flexDirection: 'row', alignItems: 'center' },
});
