import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAppData } from '../../context/AppDataContext';
import { AppCard, AppHeader, ConfirmationDialog, EmptyState, RiskIndicator } from '../../components';
import { formatDisplayDate } from '../../utils/dateUtils';
import { formatCategoryLabel, getFactorExtremes } from '../../utils/scoringUtils';

export const AssessmentHistoryScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const { assessments, deleteAssessment } = useAppData();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <AppHeader
        title="Assessment History"
        subtitle={`${assessments.length} recorded check-in(s)`}
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        {assessments.length === 0 ? (
          <EmptyState
            icon="time-outline"
            title="No history yet"
            description="Your completed weekly check-ins will appear here in chronological order."
          />
        ) : (
          assessments.map((item) => {
            const { weakest } = getFactorExtremes(item.categoryScores);
            return (
              <AppCard
                key={item.id}
                style={styles.card}
                onPress={() => navigation.navigate('AssessmentResults', { assessment: item })}
              >
                <View style={styles.topRow}>
                  <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary }]}>
                    {formatDisplayDate(item.assessmentDate)}
                  </Text>
                  <TouchableOpacity
                    onPress={() => setDeleteId(item.id)}
                    accessibilityLabel="Delete assessment"
                  >
                    <Ionicons name="trash-outline" size={18} color={theme.colors.highRisk} />
                  </TouchableOpacity>
                </View>

                <View style={styles.midRow}>
                  <RiskIndicator score={item.overallScore} riskLevel={item.riskLevel} size="sm" />
                  <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                    Focus: {formatCategoryLabel(weakest)}
                  </Text>
                </View>

                <View style={styles.scoresRow}>
                  <Text style={[theme.typography.small, { color: theme.colors.textSecondary }]}>
                    W: {item.categoryScores.workload}
                  </Text>
                  <Text style={[theme.typography.small, { color: theme.colors.textSecondary }]}>
                    S: {item.categoryScores.sleep}
                  </Text>
                  <Text style={[theme.typography.small, { color: theme.colors.textSecondary }]}>
                    C: {item.categoryScores.control}
                  </Text>
                  <Text style={[theme.typography.small, { color: theme.colors.textSecondary }]}>
                    R: {item.categoryScores.recovery}
                  </Text>
                </View>
              </AppCard>
            );
          })
        )}
      </ScrollView>

      <ConfirmationDialog
        visible={deleteId !== null}
        title="Delete Assessment?"
        message="This will permanently remove this assessment record from your history."
        confirmLabel="Delete"
        destructive
        onConfirm={async () => {
          if (deleteId) await deleteAssessment(deleteId);
          setDeleteId(null);
        }}
        onCancel={() => setDeleteId(null)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  card: { marginBottom: 12 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  midRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  scoresRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 6 },
});
