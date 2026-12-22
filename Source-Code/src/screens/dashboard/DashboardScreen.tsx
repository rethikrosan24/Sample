import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { AppButton, AppCard, ProgressBar, RiskIndicator } from '../../components';
import { formatDisplayDate, getGreeting, getNextCheckinDate } from '../../utils/dateUtils';
import { generateInsights } from '../../utils/insightUtils';
import { FactorCategory } from '../../types';

const FACTOR_META: {
  key: FactorCategory;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}[] = [
  { key: 'workload', title: 'Workload', subtitle: 'Manageability', icon: 'briefcase-outline', color: '#6956D8' },
  { key: 'sleep', title: 'Sleep', subtitle: 'Quality & rest', icon: 'moon-outline', color: '#36B8A5' },
  { key: 'control', title: 'Control', subtitle: 'Autonomy', icon: 'options-outline', color: '#F2A93B' },
  { key: 'recovery', title: 'Recovery', subtitle: 'Recharge time', icon: 'leaf-outline', color: '#35B779' },
];

export const DashboardScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { assessments, settings, draftAnswers } = useAppData();

  const firstName = user?.fullName?.split(' ')[0] || 'there';
  const latest = assessments[0] || null;
  const previous = assessments.length > 1 ? assessments[1] : null;
  const diff = latest && previous ? latest.overallScore - previous.overallScore : null;
  const insights = generateInsights(assessments);
  const hasDraft = Object.keys(draftAnswers).length > 0;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* A. Personalized Greeting */}
        <View style={styles.greetingRow}>
          <View style={{ flex: 1 }}>
            <Text style={[theme.typography.h2, { color: theme.colors.textPrimary }]}>
              {getGreeting()}, {firstName}!
            </Text>
            <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginTop: 2 }]}>
              How are you feeling this week?
            </Text>
          </View>
          <View style={[styles.streakPill, { backgroundColor: theme.colors.primary + '16' }]}>
            <Ionicons name="flame" size={16} color={theme.colors.primary} />
            <Text style={[theme.typography.captionMedium, { color: theme.colors.primary, marginLeft: 4 }]}>
              {assessments.length} {assessments.length === 1 ? 'wk' : 'wks'}
            </Text>
          </View>
        </View>
        <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: 16 }]}>
          {formatDisplayDate(new Date())}
        </Text>

        {/* B. Burnout Risk Overview */}
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primaryLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.overviewCard, { borderRadius: theme.radii.xl }]}
        >
          {latest ? (
            <>
              <View style={styles.overviewTop}>
                <View>
                  <Text style={styles.overviewLabel}>Weekly Wellness Indicator</Text>
                  <Text style={styles.overviewScore}>{latest.overallScore}<Text style={styles.overviewMax}>/100</Text></Text>
                </View>
                <RiskIndicator score={latest.overallScore} riskLevel={latest.riskLevel} size="md" />
              </View>
              <ProgressBar progress={latest.overallScore} color="#FFFFFF" height={7} style={{ marginVertical: 12 }} />
              <View style={styles.overviewFooter}>
                <Text style={styles.overviewMeta}>
                  Last check-in: {formatDisplayDate(latest.assessmentDate)}
                </Text>
                {diff !== null ? (
                  <Text style={styles.overviewMeta}>
                    {diff === 0 ? 'No change' : diff > 0 ? `+${diff} vs last wk` : `${diff} vs last wk`}
                  </Text>
                ) : null}
              </View>
            </>
          ) : (
            <View>
              <Text style={styles.overviewLabel}>Welcome to BurnoutRadar</Text>
              <Text style={[styles.overviewScore, { fontSize: 22, marginVertical: 8 }]}>
                Complete your first weekly check-in
              </Text>
              <Text style={styles.overviewMeta}>
                Get your personalized 4-factor wellness indicator and boundary-setting actions.
              </Text>
            </View>
          )}
        </LinearGradient>

        {/* D. Weekly Check-in Status */}
        <AppCard style={styles.sectionCard}>
          <View style={styles.checkinRow}>
            <View style={{ flex: 1 }}>
              <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary }]}>
                Weekly Check-in
              </Text>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: 2 }]}>
                Next scheduled: {getNextCheckinDate(settings.checkinDay)}
              </Text>
            </View>
            <AppButton
              title={hasDraft ? 'Resume' : 'Start Check-in'}
              size="sm"
              onPress={() => navigation.navigate('CheckInTab')}
            />
          </View>
        </AppCard>

        {/* C. Four Wellness Factors */}
        <Text style={[theme.typography.h3, { color: theme.colors.textPrimary, marginTop: 18, marginBottom: 10 }]}>
          Four Wellness Factors
        </Text>
        <View style={styles.grid}>
          {FACTOR_META.map((factor) => {
            const score = latest ? latest.categoryScores[factor.key] : null;
            const prevScore = previous ? previous.categoryScores[factor.key] : null;
            const delta = score !== null && prevScore !== null ? score - prevScore : null;
            return (
              <AppCard key={factor.key} style={styles.factorCard}>
                <View style={styles.factorHeader}>
                  <View style={[styles.factorIcon, { backgroundColor: factor.color + '18' }]}>
                    <Ionicons name={factor.icon} size={18} color={factor.color} />
                  </View>
                  {delta !== null && delta !== 0 ? (
                    <Ionicons
                      name={delta < 0 ? 'trending-down' : 'trending-up'}
                      size={16}
                      color={delta < 0 ? theme.colors.success : theme.colors.highRisk}
                    />
                  ) : null}
                </View>
                <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary, marginTop: 8 }]}>
                  {factor.title}
                </Text>
                <Text style={[theme.typography.small, { color: theme.colors.textSecondary, marginBottom: 8 }]}>
                  {factor.subtitle}
                </Text>
                <Text style={[theme.typography.h3, { color: factor.color, marginBottom: 6 }]}>
                  {score !== null ? `${score}/100` : '--'}
                </Text>
                <ProgressBar progress={score ?? 0} color={factor.color} height={6} />
              </AppCard>
            );
          })}
        </View>

        {/* E. Wellness Insights */}
        {insights.length > 0 ? (
          <>
            <Text style={[theme.typography.h3, { color: theme.colors.textPrimary, marginTop: 18, marginBottom: 10 }]}>
              Wellness Insights
            </Text>
            <AppCard>
              {insights.map((text, idx) => (
                <View key={idx} style={[styles.insightRow, idx > 0 && { marginTop: 10 }]}>
                  <Ionicons name="sparkles-outline" size={18} color={theme.colors.accent} style={{ marginRight: 10 }} />
                  <Text style={[theme.typography.body, { color: theme.colors.textPrimary, flex: 1 }]}>
                    {text}
                  </Text>
                </View>
              ))}
            </AppCard>
          </>
        ) : null}

        {/* F. Quick Actions */}
        <Text style={[theme.typography.h3, { color: theme.colors.textPrimary, marginTop: 18, marginBottom: 10 }]}>
          Quick Actions
        </Text>
        <View style={styles.quickGrid}>
          {[
            { label: 'Start Check-in', icon: 'clipboard-outline', onPress: () => navigation.navigate('CheckInTab') },
            { label: 'View Analytics', icon: 'bar-chart-outline', onPress: () => navigation.navigate('AnalyticsTab') },
            { label: 'Wellness Tips', icon: 'heart-outline', onPress: () => navigation.navigate('WellnessTab') },
            { label: 'My Reports', icon: 'document-text-outline', onPress: () => navigation.navigate('MonthlyReport') },
          ].map((qa, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={qa.onPress}
              activeOpacity={0.8}
              style={[
                styles.quickBtn,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radii.md,
                },
              ]}
            >
              <Ionicons name={qa.icon as any} size={22} color={theme.colors.primary} />
              <Text style={[theme.typography.captionMedium, { color: theme.colors.textPrimary, marginTop: 6 }]}>
                {qa.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  greetingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  streakPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  overviewCard: { padding: 20, marginBottom: 14 },
  overviewTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  overviewLabel: { color: 'rgba(255,255,255,0.88)', fontSize: 13, fontWeight: '600' },
  overviewScore: { color: '#FFFFFF', fontSize: 36, fontWeight: '800', marginTop: 4 },
  overviewMax: { fontSize: 16, fontWeight: '500', opacity: 0.85 },
  overviewFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  overviewMeta: { color: 'rgba(255,255,255,0.9)', fontSize: 12 },
  sectionCard: { marginBottom: 4 },
  checkinRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  factorCard: { width: '48%', flexGrow: 1 },
  factorHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  factorIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  insightRow: { flexDirection: 'row', alignItems: 'flex-start' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  quickBtn: {
    width: '48%',
    flexGrow: 1,
    padding: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
});
