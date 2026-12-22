import {
  AssessmentQuestion,
  AssessmentResponseItem,
  CategoryScores,
  FactorCategory,
  RiskLevel,
} from '../types';

/**
 * Normalize a 1..5 response to a 0..100 risk score.
 * - For 'negative' polarity (e.g. "felt overwhelmed"): 1 -> 0 risk, 5 -> 100 risk.
 * - For 'positive' polarity (e.g. "sleep quality"): 1 -> 100 risk, 5 -> 0 risk.
 */
export function normalizeQuestionRisk(
  responseValue: number,
  polarity: 'positive' | 'negative'
): number {
  const clamped = Math.max(1, Math.min(5, responseValue));
  if (polarity === 'negative') {
    return Math.round(((clamped - 1) / 4) * 100);
  }
  return Math.round(((5 - clamped) / 4) * 100);
}

export function getRiskLevel(score: number): RiskLevel {
  if (score <= 29) return 'Low Risk';
  if (score <= 59) return 'Moderate Risk';
  if (score <= 79) return 'High Risk';
  return 'Very High Risk';
}

export function calculateAssessmentScores(
  questions: AssessmentQuestion[],
  answers: Record<string, number>
): {
  overallScore: number;
  riskLevel: RiskLevel;
  categoryScores: CategoryScores;
  responses: AssessmentResponseItem[];
} {
  const responses: AssessmentResponseItem[] = questions.map((q) => {
    const val = answers[q.id] ?? 3;
    return {
      questionId: q.id,
      category: q.category,
      responseValue: val,
      calculatedRisk: normalizeQuestionRisk(val, q.polarity),
    };
  });

  const avgFor = (cat: FactorCategory): number => {
    const items = responses.filter((r) => r.category === cat);
    if (items.length === 0) return 0;
    const sum = items.reduce((acc, item) => acc + item.calculatedRisk, 0);
    return Math.round(sum / items.length);
  };

  const categoryScores: CategoryScores = {
    workload: avgFor('workload'),
    sleep: avgFor('sleep'),
    control: avgFor('control'),
    recovery: avgFor('recovery'),
  };

  const overallScore = Math.round(
    (categoryScores.workload +
      categoryScores.sleep +
      categoryScores.control +
      categoryScores.recovery) /
      4
  );

  return {
    overallScore,
    riskLevel: getRiskLevel(overallScore),
    categoryScores,
    responses,
  };
}

export function getFactorExtremes(categoryScores: CategoryScores): {
  strongest: FactorCategory;
  weakest: FactorCategory;
} {
  const entries = Object.entries(categoryScores) as [FactorCategory, number][];
  // Lower risk score = stronger wellness factor
  const sorted = [...entries].sort((a, b) => a[1] - b[1]);
  return {
    strongest: sorted[0][0],
    weakest: sorted[sorted.length - 1][0],
  };
}

export function formatCategoryLabel(category: FactorCategory): string {
  switch (category) {
    case 'workload':
      return 'Workload';
    case 'sleep':
      return 'Sleep';
    case 'control':
      return 'Control';
    case 'recovery':
      return 'Recovery';
  }
}
