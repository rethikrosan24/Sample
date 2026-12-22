import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '../../context/ThemeContext';
import { useAppData } from '../../context/AppDataContext';
import { AppButton, AppCard, AppHeader, ProgressBar, RiskIndicator } from '../../components';
import { AssessmentRecord, FactorCategory } from '../../types';
import { formatCategoryLabel, getFactorExtremes } from '../../utils/scoringUtils';

export const AssessmentResultsScreen: React.FC<{ route: any; navigation: any }> = ({
  route,
  navigation,
}) => {
  const { theme } = useTheme();
  const { assessments } = useAppData();
  const assessment: AssessmentRecord = route.params?.assessment || assessments[0];

  if (!assessment) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
        <AppHeader title="Results" onBack={() => navigation.goBack()} />
        <View style={{ padding: 20 }}>
          <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
            No assessment data found.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const { strongest, weakest } = getFactorExtremes(assessment.categoryScores);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (assessment.overallScore / 100) * circumference;

  const categories: FactorCategory[] = ['workload', 'sleep', 'control', 'recovery'];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <AppHeader title="Assessment Results" onBack={() => navigation.navigate('MainTabs')} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <AppCard style={styles.heroCard}>
          <View style={styles.circleWrap}>
            <Svg width={132} height={132}>
              <Circle
                cx={66}
                cy={66}
                r={radius}
                stroke={theme.colors.border}
                strokeWidth={10}
                fill="none"
              />
              <Circle
                cx={66}
                cy={66}
                r={radius}
                stroke={theme.colors.primary}
                strokeWidth={10}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="none"
                rotation="-90"
                origin="66, 66"
              />
            </Svg>
            <View style={styles.scoreOverlay}>
              <Text style={[theme.typography.h1, { color: theme.colors.textPrimary }]}>
                {assessment.overallScore}
              </Text>
              <Text style={[theme.typography.small, { color: theme.colors.textSecondary }]}>
                / 100
              </Text>
            </View>
          </View>

          <RiskIndicator score={assessment.overallScore} riskLevel={assessment.riskLevel} size="lg" />

          <Text style={[theme.typography.body, { color: theme.colors.textPrimary, textAlign: 'center', marginTop: 12 }]}>
            Your current wellness indicator is {assessment.overallScore}/100. Your{' '}
            {formatCategoryLabel(weakest).toLowerCase()} is currently your most challenging area, while{' '}
            {formatCategoryLabel(strongest).toLowerCase()} is your strongest factor.
          </Text>
        </AppCard>

        <AppCard style={styles.section}>
          <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary, marginBottom: 12 }]}>
            Category Breakdown
          </Text>
          {categories.map((cat) => {
            const val = assessment.categoryScores[cat];
            return (
              <View key={cat} style={styles.catRow}>
                <View style={styles.catHeader}>
                  <Text style={[theme.typography.bodyMedium, { color: theme.colors.textPrimary }]}>
                    {formatCategoryLabel(cat)}
                  </Text>
                  <Text style={[theme.typography.captionMedium, { color: theme.colors.primary }]}>
                    {val}/100
                  </Text>
                </View>
                <ProgressBar progress={val} height={7} />
              </View>
            );
          })}
        </AppCard>

        <AppCard style={styles.section}>
          <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary }]}>
            How this was calculated
          </Text>
          <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: 6 }]}>
            Each response is normalized to a 0–100 risk scale (accounting for positively and negatively worded questions). Your overall indicator is the average of your Workload, Sleep, Control, and Recovery scores. This is a self-monitoring wellness indicator, not a medical diagnosis.
          </Text>
        </AppCard>

        <Text style={[theme.typography.bodyMedium, styles.supportive, { color: theme.colors.accent }]}>
          "Small changes can make a meaningful difference. Take one step at a time."
        </Text>

        <View style={styles.actions}>
          <AppButton
            title="View Recommendations"
            onPress={() => navigation.navigate('Recommendations')}
          />
          <AppButton
            title="Return to Dashboard"
            variant="outline"
            onPress={() => navigation.navigate('MainTabs')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  heroCard: { alignItems: 'center', paddingVertical: 24, marginBottom: 14 },
  circleWrap: { width: 132, height: 132, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  scoreOverlay: { position: 'absolute', alignItems: 'center' },
  section: { marginBottom: 14 },
  catRow: { marginBottom: 12 },
  catHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  supportive: { textAlign: 'center', marginVertical: 12, fontStyle: 'italic' },
  actions: { gap: 10, marginTop: 6 },
});
