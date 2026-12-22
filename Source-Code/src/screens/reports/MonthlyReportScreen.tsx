import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { AppButton, AppCard, AppHeader, EmptyState } from '../../components';
import { MONTH_NAMES } from '../../utils/dateUtils';
import { formatCategoryLabel, getFactorExtremes } from '../../utils/scoringUtils';

export const MonthlyReportScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { assessments, recommendations } = useAppData();

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [exporting, setExporting] = useState(false);

  const monthRecords = useMemo(
    () => assessments.filter((a) => new Date(a.assessmentDate).getMonth() === selectedMonth),
    [assessments, selectedMonth]
  );

  const avgScore = useMemo(() => {
    if (monthRecords.length === 0) return 0;
    return Math.round(monthRecords.reduce((s, r) => s + r.overallScore, 0) / monthRecords.length);
  }, [monthRecords]);

  const avgCategories = useMemo(() => {
    if (monthRecords.length === 0) return { workload: 0, sleep: 0, control: 0, recovery: 0 };
    const n = monthRecords.length;
    return {
      workload: Math.round(monthRecords.reduce((s, r) => s + r.categoryScores.workload, 0) / n),
      sleep: Math.round(monthRecords.reduce((s, r) => s + r.categoryScores.sleep, 0) / n),
      control: Math.round(monthRecords.reduce((s, r) => s + r.categoryScores.control, 0) / n),
      recovery: Math.round(monthRecords.reduce((s, r) => s + r.categoryScores.recovery, 0) / n),
    };
  }, [monthRecords]);

  const { strongest, weakest } = getFactorExtremes(avgCategories);
  const completedActions = recommendations.filter((r) => r.completed);

  const handleExportPDF = async () => {
    setExporting(true);
    try {
      const html = `
        <html>
          <body style="font-family: Arial, sans-serif; padding: 24px; color: #25243A;">
            <h1 style="color: #6956D8;">BurnoutRadar Monthly Wellness Report</h1>
            <p><strong>Name:</strong> ${user?.fullName || 'User'}</p>
            <p><strong>Reporting Period:</strong> ${MONTH_NAMES[selectedMonth]} ${new Date().getFullYear()}</p>
            <p><strong>Completed Assessments:</strong> ${monthRecords.length}</p>
            <p><strong>Average Risk Indicator:</strong> ${avgScore}/100</p>
            <p><strong>Strongest Factor:</strong> ${formatCategoryLabel(strongest)}</p>
            <p><strong>Area Needing Attention:</strong> ${formatCategoryLabel(weakest)}</p>
            <h3>Four-Factor Averages</h3>
            <ul>
              <li>Workload: ${avgCategories.workload}/100</li>
              <li>Sleep: ${avgCategories.sleep}/100</li>
              <li>Control: ${avgCategories.control}/100</li>
              <li>Recovery: ${avgCategories.recovery}/100</li>
            </ul>
            <h3>Completed Boundary-Setting Actions (${completedActions.length})</h3>
            <ul>
              ${completedActions.map((a) => `<li>${a.title}</li>`).join('') || '<li>None recorded yet</li>'}
            </ul>
            <hr />
            <p style="font-size: 12px; color: #85849A;">
              Disclaimer: This report is based on self-reported wellness responses in BurnoutRadar and is intended for personal reflection, not medical diagnosis.
            </p>
          </body>
        </html>
      `;
      const { uri } = await Print.printToFileAsync({ html });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri);
      } else {
        Alert.alert('Report Saved', `PDF saved to: ${uri}`);
      }
    } catch {
      Alert.alert('Export Error', 'Unable to generate PDF on this device.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <AppHeader title="Monthly Report" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.monthRow}>
          {MONTH_NAMES.map((m, idx) => {
            const active = selectedMonth === idx;
            return (
              <TouchableOpacity
                key={m}
                onPress={() => setSelectedMonth(idx)}
                style={[
                  styles.monthPill,
                  {
                    backgroundColor: active ? theme.colors.primary : theme.colors.card,
                    borderColor: active ? theme.colors.primary : theme.colors.border,
                  },
                ]}
              >
                <Text style={[theme.typography.captionMedium, { color: active ? '#FFFFFF' : theme.colors.textPrimary }]}>
                  {m.slice(0, 3)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {monthRecords.length === 0 ? (
          <EmptyState
            icon="document-text-outline"
            title={`No data for ${MONTH_NAMES[selectedMonth]}`}
            description="Complete at least one weekly check-in in this month to generate a wellness report."
          />
        ) : (
          <>
            <AppCard style={styles.card}>
              <Text style={[theme.typography.h3, { color: theme.colors.textPrimary }]}>
                {MONTH_NAMES[selectedMonth]} Summary
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginTop: 6 }]}>
                Completed Check-ins: {monthRecords.length}
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
                Average Risk Indicator: {avgScore}/100
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.success }]}>
                Strongest Factor: {formatCategoryLabel(strongest)}
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.highRisk }]}>
                Needs Attention: {formatCategoryLabel(weakest)}
              </Text>
            </AppCard>

            <AppCard style={styles.card}>
              <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary, marginBottom: 6 }]}>
                Privacy & Disclaimer
              </Text>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                This report is based on self-reported wellness responses. Private journal entries are never included. Reports are only shared when you explicitly tap Export & Share.
              </Text>
            </AppCard>

            <AppButton
              title="Export & Share PDF Report"
              loading={exporting}
              onPress={handleExportPDF}
              size="lg"
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  monthRow: { gap: 8, marginBottom: 16 },
  monthPill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, borderWidth: 1 },
  card: { marginBottom: 14 },
});
