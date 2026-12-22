import { AssessmentRecord, FactorCategory } from '../types';
import { formatCategoryLabel } from './scoringUtils';

export function generateInsights(assessments: AssessmentRecord[]): string[] {
  if (assessments.length === 0) {
    return [];
  }

  const sorted = [...assessments].sort(
    (a, b) => new Date(b.assessmentDate).getTime() - new Date(a.assessmentDate).getTime()
  );
  const latest = sorted[0];
  const previous = sorted.length > 1 ? sorted[1] : null;
  const insights: string[] = [];

  if (previous) {
    const diff = latest.overallScore - previous.overallScore;
    if (diff <= -5) {
      insights.push(`Your overall burnout risk improved by ${Math.abs(diff)} points since your last check-in.`);
    } else if (diff >= 5) {
      insights.push(`Your overall burnout risk increased by ${diff} points compared to your previous check-in.`);
    } else {
      insights.push('Your overall wellness indicator has remained steady since last week.');
    }

    const categories: FactorCategory[] = ['workload', 'sleep', 'control', 'recovery'];
    for (const cat of categories) {
      const catDiff = latest.categoryScores[cat] - previous.categoryScores[cat];
      if (catDiff >= 10) {
        insights.push(`Your ${formatCategoryLabel(cat).toLowerCase()} risk increased compared to last week.`);
      } else if (catDiff <= -10) {
        insights.push(`Your ${formatCategoryLabel(cat).toLowerCase()} score has improved since last week.`);
      }
    }
  }

  // Highlight highest-risk category in latest assessment
  const entries = Object.entries(latest.categoryScores) as [FactorCategory, number][];
  entries.sort((a, b) => b[1] - a[1]);
  const [topCat, topScore] = entries[0];
  if (topScore >= 50) {
    insights.push(`Your ${formatCategoryLabel(topCat).toLowerCase()} score (${topScore}/100) needs attention.`);
  } else {
    insights.push('All four wellness factors are currently in a healthy range.');
  }

  return insights.slice(0, 3);
}
