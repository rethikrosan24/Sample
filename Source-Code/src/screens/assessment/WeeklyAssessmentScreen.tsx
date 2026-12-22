import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { ASSESSMENT_QUESTIONS } from '../../constants/questions';
import {
  AppButton,
  AppHeader,
  AppTextInput,
  ConfirmationDialog,
  ProgressBar,
  QuestionCard,
} from '../../components';
import { calculateAssessmentScores } from '../../utils/scoringUtils';
import { getTodayISO } from '../../utils/dateUtils';
import { AssessmentRecord } from '../../types';

export const WeeklyAssessmentScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { draftAnswers, saveDraftAnswers, addAssessment } = useAppData();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>(draftAnswers || {});
  const [reflection, setReflection] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (Object.keys(draftAnswers).length > 0 && Object.keys(answers).length === 0) {
      setAnswers(draftAnswers);
    }
  }, [draftAnswers]);

  const total = ASSESSMENT_QUESTIONS.length;
  const currentQ = ASSESSMENT_QUESTIONS[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const completionPct = Math.round((answeredCount / total) * 100);
  const isLast = currentIndex === total - 1;

  const handleSelect = async (val: number) => {
    const updated = { ...answers, [currentQ.id]: val };
    setAnswers(updated);
    await saveDraftAnswers(updated);
  };

  const handleNext = () => {
    if (!isLast) {
      setCurrentIndex((i) => i + 1);
    } else if (answeredCount === total) {
      setShowConfirm(true);
    }
  };

  const handleSubmit = async () => {
    if (submitting || !user) return;
    setSubmitting(true);
    setShowConfirm(false);

    const { overallScore, riskLevel, categoryScores, responses } =
      calculateAssessmentScores(ASSESSMENT_QUESTIONS, answers);

    const record: AssessmentRecord = {
      id: `asm_${Date.now()}`,
      userId: user.id,
      overallScore,
      riskLevel,
      categoryScores,
      responses,
      reflectionNote: reflection.trim() || undefined,
      assessmentDate: getTodayISO(),
      createdAt: new Date().toISOString(),
    };

    await addAssessment(record);
    setAnswers({});
    setCurrentIndex(0);
    setReflection('');
    setSubmitting(false);
    navigation.navigate('AssessmentResults', { assessment: record });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <AppHeader
        title="Weekly Check-in"
        subtitle={`${completionPct}% completed`}
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.progressWrap}>
          <ProgressBar progress={((currentIndex + 1) / total) * 100} height={8} />
        </View>

        <QuestionCard
          question={currentQ}
          questionNumber={currentIndex + 1}
          totalQuestions={total}
          selectedValue={answers[currentQ.id]}
          onSelect={handleSelect}
        />

        {isLast ? (
          <View style={styles.reflectionWrap}>
            <AppTextInput
              label="Weekly Reflection (Optional)"
              placeholder="What helped you feel better this week?"
              value={reflection}
              onChangeText={setReflection}
              multiline
            />
          </View>
        ) : null}

        <View style={styles.navRow}>
          <AppButton
            title="Back"
            variant="outline"
            disabled={currentIndex === 0}
            onPress={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            style={styles.navBtn}
          />
          <AppButton
            title={isLast ? 'Submit Check-in' : 'Next'}
            disabled={!answers[currentQ.id] || (isLast && answeredCount < total)}
            loading={submitting}
            onPress={handleNext}
            style={styles.navBtn}
          />
        </View>

        <Text style={[theme.typography.small, styles.note, { color: theme.colors.textSecondary }]}>
          Your progress is saved automatically so you can resume anytime.
        </Text>
      </ScrollView>

      <ConfirmationDialog
        visible={showConfirm}
        title="Submit Weekly Check-in?"
        message="You have answered all 16 questions. Submit to view your wellness indicator and personalized recommendations."
        confirmLabel="Submit"
        onConfirm={handleSubmit}
        onCancel={() => setShowConfirm(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  progressWrap: { marginBottom: 16 },
  reflectionWrap: { marginTop: 16 },
  navRow: { flexDirection: 'row', gap: 12, marginTop: 20 },
  navBtn: { flex: 1 },
  note: { textAlign: 'center', marginTop: 14 },
});
