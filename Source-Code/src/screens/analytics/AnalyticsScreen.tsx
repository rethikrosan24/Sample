import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Polyline, Circle as SvgCircle, Line, Rect, Text as SvgText } from 'react-native-svg';
import { useTheme } from '../../context/ThemeContext';
import { useAppData } from '../../context/AppDataContext';
import { AppButton, AppCard, AppHeader, ChartCard, EmptyState } from '../../components';
import { SHORT_MONTH_NAMES, formatShortDate } from '../../utils/dateUtils';
import { FactorCategory } from '../../types';

const CHART_WIDTH = Math.min(Dimensions.get('window').width - 64, 340);
const CHART_HEIGHT = 150;

export const AnalyticsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const { assessments } = useAppData();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth());

  const chronological = useMemo(
    () =>
      [...assessments].sort(
        (a, b) => new Date(a.assessmentDate).getTime() - new Date(b.assessmentDate).getTime()
      ),
    [assessments]
  );

  const latest = assessments[0] || null;
  const previous = assessments.length > 1 ? assessments[1] : null;
  const diff = latest && previous ? latest.overallScore - previous.overallScore : null;

  const monthlyAverages = useMemo(() => {
    return SHORT_MONTH_NAMES.map((label, mIdx) => {
      const items = chronological.filter((a) => new Date(a.assessmentDate).getMonth() === mIdx);
      if (items.length === 0) return { label, avg: null as number | null };
      const avg = Math.round(items.reduce((s, i) => s + i.overallScore, 0) / items.length);
      return { label, avg };
    });
  }, [chronological]);

  const monthAssessments = useMemo(
    () => chronological.filter((a) => new Date(a.assessmentDate).getMonth() === selectedMonth),
    [chronological, selectedMonth]
  );

  if (assessments.length === 0) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
        <AppHeader title="Analytics" subtitle="Track your weekly & monthly trends" />
        <EmptyState
          icon="bar-chart-outline"
          title="No analytics data yet"
          description="Complete your first weekly check-in to unlock trend charts and factor comparisons."
          actionLabel="Start Check-in"
          onAction={() => navigation.navigate('CheckInTab')}
        />
      </SafeAreaView>
    );
  }

  const points = chronological.map((a, idx) => {
    const x =
      chronological.length === 1
        ? CHART_WIDTH / 2
        : 16 + (idx / (chronological.length - 1)) * (CHART_WIDTH - 32);
    const y = CHART_HEIGHT - 16 - (a.overallScore / 100) * (CHART_HEIGHT - 32);
    return { x, y, a };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <AppHeader
        title="Analytics"
        subtitle="Based on your recorded check-ins"
        rightAction={
          <AppButton
            title="History"
            size="sm"
            variant="outline"
            onPress={() => navigation.navigate('AssessmentHistory')}
          />
        }
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Weekly Summary */}
        <View style={styles.summaryRow}>
          <AppCard style={styles.summaryCard}>
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
              Current Week
            </Text>
            <Text style={[theme.typography.h2, { color: theme.colors.primary, marginTop: 4 }]}>
              {latest?.overallScore ?? '--'}/100
            </Text>
          </AppCard>
          <AppCard style={styles.summaryCard}>
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
              vs Previous
            </Text>
            <Text
              style={[
                theme.typography.h2,
                {
                  color:
                    diff === null
                      ? theme.colors.textSecondary
                      : diff <= 0
                      ? theme.colors.success
                      : theme.colors.highRisk,
                  marginTop: 4,
                },
              ]}
            >
              {diff === null ? '--' : diff > 0 ? `+${diff}` : `${diff}`}
            </Text>
          </AppCard>
        </View>

        {/* Overall Risk Line Chart */}
        <ChartCard
          title="Overall Burnout Risk Trend"
          subtitle="Tap any point to inspect"
          style={styles.chartCard}
        >
          <Svg width={CHART_WIDTH} height={CHART_HEIGHT}>
            <Line x1={0} y1={CHART_HEIGHT - 16} x2={CHART_WIDTH} y2={CHART_HEIGHT - 16} stroke={theme.colors.border} strokeWidth={1} />
            {points.length > 1 ? (
              <Polyline
                fill="none"
                stroke={theme.colors.primary}
                strokeWidth={2.5}
                points={polylinePoints}
              />
            ) : null}
            {points.map((p, idx) => (
              <SvgCircle
                key={p.a.id}
                cx={p.x}
                cy={p.y}
                r={selectedIdx === idx ? 7 : 5}
                fill={selectedIdx === idx ? theme.colors.accent : theme.colors.primary}
                onPress={() => setSelectedIdx(idx)}
              />
            ))}
          </Svg>
          {selectedIdx !== null && points[selectedIdx] ? (
            <Text style={[theme.typography.captionMedium, { color: theme.colors.primary, marginTop: 6 }]}>
              {formatShortDate(points[selectedIdx].a.assessmentDate)}: {points[selectedIdx].a.overallScore}/100 ({points[selectedIdx].a.riskLevel})
            </Text>
          ) : null}
        </ChartCard>

        {/* Four-Factor Comparison Bar Chart */}
        {latest ? (
          <ChartCard title="Four-Factor Comparison" subtitle="Latest check-in" style={styles.chartCard}>
            <Svg width={CHART_WIDTH} height={130}>
              {(['workload', 'sleep', 'control', 'recovery'] as FactorCategory[]).map((cat, i) => {
                const val = latest.categoryScores[cat];
                const barW = 42;
                const gap = (CHART_WIDTH - barW * 4) / 5;
                const x = gap + i * (barW + gap);
                const h = Math.max(4, (val / 100) * 90);
                const y = 100 - h;
                return (
                  <React.Fragment key={cat}>
                    <Rect x={x} y={y} width={barW} height={h} rx={6} fill={theme.colors.primary} />
                    <SvgText x={x + barW / 2} y={118} fontSize={11} fill={theme.colors.textSecondary} textAnchor="middle">
                      {cat.slice(0, 4).toUpperCase()}
                    </SvgText>
                    <SvgText x={x + barW / 2} y={y - 5} fontSize={11} fill={theme.colors.textPrimary} textAnchor="middle">
                      {val}
                    </SvgText>
                  </React.Fragment>
                );
              })}
            </Svg>
          </ChartCard>
        ) : null}

        {/* Monthly Progress */}
        <ChartCard title="Monthly Progress" subtitle="Tap a month to filter" style={styles.chartCard}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {monthlyAverages.map((m, idx) => {
              const active = selectedMonth === idx;
              return (
                <TouchableOpacity
                  key={m.label}
                  onPress={() => setSelectedMonth(idx)}
                  style={[
                    styles.monthChip,
                    {
                      backgroundColor: active ? theme.colors.primary : theme.colors.inputBg,
                      borderColor: active ? theme.colors.primary : theme.colors.border,
                    },
                  ]}
                >
                  <Text style={[theme.typography.small, { color: active ? '#FFFFFF' : theme.colors.textPrimary }]}>
                    {m.label}
                  </Text>
                  <Text style={[theme.typography.small, { color: active ? '#FFFFFF' : theme.colors.textSecondary }]}>
                    {m.avg !== null ? m.avg : '--'}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
          <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: 10 }]}>
            {monthAssessments.length === 0
              ? `No check-ins recorded in ${SHORT_MONTH_NAMES[selectedMonth]}.`
              : `${monthAssessments.length} check-in(s) recorded in ${SHORT_MONTH_NAMES[selectedMonth]}.`}
          </Text>
        </ChartCard>

        <AppButton
          title="Generate Monthly PDF Report"
          onPress={() => navigation.navigate('MonthlyReport')}
          style={{ marginTop: 6 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  summaryRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  summaryCard: { flex: 1 },
  chartCard: { marginBottom: 14 },
  monthChip: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10, borderWidth: 1, alignItems: 'center', minWidth: 48 },
});
