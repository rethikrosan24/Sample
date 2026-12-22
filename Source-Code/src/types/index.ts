export type ThemePreference = 'light' | 'dark' | 'system';

export type WorkArrangement = 'Remote' | 'Hybrid' | 'Office';

export type FactorCategory = 'workload' | 'sleep' | 'control' | 'recovery';

export type RiskLevel = 'Low Risk' | 'Moderate Risk' | 'High Risk' | 'Very High Risk';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  jobRole?: string;
  organization?: string;
  industry?: string;
  workArrangement?: WorkArrangement;
  typicalHours?: string;
  preferredCheckinDay?: string;
  notificationsEnabled?: boolean;
  createdAt: string;
}

export interface UserSettings {
  theme: ThemePreference;
  notificationsEnabled: boolean;
  weeklyReminderEnabled: boolean;
  dailyMoodReminderEnabled: boolean;
  breakReminderEnabled: boolean;
  breakIntervalMinutes: number;
  reminderTime: string;
  checkinDay: string;
  shareReportsEnabled: boolean;
}

export interface AssessmentQuestion {
  id: string;
  category: FactorCategory;
  text: string;
  /**
   * 'positive': higher response (e.g. Always=5) means BETTER wellness -> LOWER risk.
   * 'negative': higher response (e.g. Always=5) means WORSE wellness -> HIGHER risk.
   */
  polarity: 'positive' | 'negative';
}

export interface AssessmentResponseItem {
  questionId: string;
  category: FactorCategory;
  responseValue: number; // 1..5
  calculatedRisk: number; // 0..100
}

export interface CategoryScores {
  workload: number;
  sleep: number;
  control: number;
  recovery: number;
}

export interface AssessmentRecord {
  id: string;
  userId: string;
  overallScore: number;
  riskLevel: RiskLevel;
  categoryScores: CategoryScores;
  responses: AssessmentResponseItem[];
  reflectionNote?: string;
  assessmentDate: string; // ISO date string
  createdAt: string;
}

export interface RecommendationItem {
  id: string;
  category: FactorCategory;
  title: string;
  description: string;
  completed: boolean;
  isFavorite: boolean;
  createdAt: string;
}

export type MoodType = 'Very Happy' | 'Happy' | 'Neutral' | 'Stressed' | 'Exhausted';

export interface MoodEntry {
  id: string;
  userId: string;
  mood: MoodType;
  energyLevel: number; // 1..5
  notes?: string;
  entryDate: string; // YYYY-MM-DD
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  userId: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface WellnessGoal {
  id: string;
  userId: string;
  title: string;
  category: FactorCategory;
  completed: boolean;
  createdAt: string;
}
