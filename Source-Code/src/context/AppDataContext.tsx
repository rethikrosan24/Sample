import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  AssessmentRecord,
  FactorCategory,
  JournalEntry,
  MoodEntry,
  RecommendationItem,
  UserSettings,
  WellnessGoal,
} from '../types';
import { useAuth } from './AuthContext';
import { getJSON, setJSON } from '../services/storageService';
import { RECOMMENDATION_TEMPLATES } from '../constants/recommendations';
import { getFactorExtremes } from '../utils/scoringUtils';

interface UserDataBundle {
  assessments: AssessmentRecord[];
  draftAnswers: Record<string, number>;
  recommendations: RecommendationItem[];
  moodEntries: MoodEntry[];
  journalEntries: JournalEntry[];
  goals: WellnessGoal[];
  settings: UserSettings;
}

const DEFAULT_SETTINGS: UserSettings = {
  theme: 'system',
  notificationsEnabled: true,
  weeklyReminderEnabled: true,
  dailyMoodReminderEnabled: false,
  breakReminderEnabled: false,
  breakIntervalMinutes: 60,
  reminderTime: '18:00',
  checkinDay: 'Sunday',
  shareReportsEnabled: false,
};

const EMPTY_BUNDLE: UserDataBundle = {
  assessments: [],
  draftAnswers: {},
  recommendations: [],
  moodEntries: [],
  journalEntries: [],
  goals: [],
  settings: DEFAULT_SETTINGS,
};

interface AppDataContextValue extends UserDataBundle {
  isDataLoading: boolean;
  saveDraftAnswers: (answers: Record<string, number>) => Promise<void>;
  addAssessment: (record: AssessmentRecord) => Promise<void>;
  deleteAssessment: (id: string) => Promise<void>;
  clearAssessmentHistory: () => Promise<void>;
  toggleRecommendationComplete: (id: string) => Promise<void>;
  toggleRecommendationFavorite: (id: string) => Promise<void>;
  refreshRecommendationsForCategory: (category: FactorCategory) => Promise<void>;
  addMoodEntry: (entry: MoodEntry) => Promise<void>;
  addJournalEntry: (entry: JournalEntry) => Promise<void>;
  updateJournalEntry: (entry: JournalEntry) => Promise<void>;
  deleteJournalEntry: (id: string) => Promise<void>;
  addGoal: (title: string, category: FactorCategory) => Promise<void>;
  toggleGoal: (id: string) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;
  updateSettings: (updates: Partial<UserSettings>) => Promise<void>;
  exportAllDataJSON: () => string;
}

const AppDataContext = createContext<AppDataContextValue>({
  ...EMPTY_BUNDLE,
  isDataLoading: false,
  saveDraftAnswers: async () => {},
  addAssessment: async () => {},
  deleteAssessment: async () => {},
  clearAssessmentHistory: async () => {},
  toggleRecommendationComplete: async () => {},
  toggleRecommendationFavorite: async () => {},
  refreshRecommendationsForCategory: async () => {},
  addMoodEntry: async () => {},
  addJournalEntry: async () => {},
  updateJournalEntry: async () => {},
  deleteJournalEntry: async () => {},
  addGoal: async () => {},
  toggleGoal: async () => {},
  deleteGoal: async () => {},
  updateSettings: async () => {},
  exportAllDataJSON: () => '{}',
});

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [bundle, setBundle] = useState<UserDataBundle>(EMPTY_BUNDLE);
  const [isDataLoading, setIsDataLoading] = useState(false);

  const storageKey = user ? `@burnoutradar_data_${user.id}` : null;

  useEffect(() => {
    if (!storageKey) {
      setBundle(EMPTY_BUNDLE);
      return;
    }
    setIsDataLoading(true);
    getJSON<UserDataBundle>(storageKey, EMPTY_BUNDLE)
      .then((data) => {
        setBundle({
          ...EMPTY_BUNDLE,
          ...data,
          settings: { ...DEFAULT_SETTINGS, ...(data.settings || {}) },
        });
      })
      .finally(() => setIsDataLoading(false));
  }, [storageKey]);

  const persist = useCallback(
    async (next: UserDataBundle) => {
      setBundle(next);
      if (storageKey) {
        await setJSON(storageKey, next);
      }
    },
    [storageKey]
  );

  const saveDraftAnswers = async (draftAnswers: Record<string, number>) => {
    await persist({ ...bundle, draftAnswers });
  };

  const buildRecsForCategory = (cat: FactorCategory): RecommendationItem[] => {
    const templates = RECOMMENDATION_TEMPLATES.filter((t) => t.category === cat).slice(0, 3);
    return templates.map((t, idx) => ({
      id: `rec_${cat}_${Date.now()}_${idx}`,
      category: t.category,
      title: t.title,
      description: t.description,
      completed: false,
      isFavorite: false,
      createdAt: new Date().toISOString(),
    }));
  };

  const addAssessment = async (record: AssessmentRecord) => {
    const { weakest } = getFactorExtremes(record.categoryScores);
    const newRecs = buildRecsForCategory(weakest);
    const favorites = bundle.recommendations.filter((r) => r.isFavorite);
    const mergedRecs = [
      ...newRecs,
      ...favorites.filter((fav) => !newRecs.some((nr) => nr.title === fav.title)),
    ];

    await persist({
      ...bundle,
      assessments: [record, ...bundle.assessments],
      draftAnswers: {},
      recommendations: mergedRecs,
    });
  };

  const deleteAssessment = async (id: string) => {
    await persist({
      ...bundle,
      assessments: bundle.assessments.filter((a) => a.id !== id),
    });
  };

  const clearAssessmentHistory = async () => {
    await persist({
      ...bundle,
      assessments: [],
      recommendations: [],
    });
  };

  const toggleRecommendationComplete = async (id: string) => {
    await persist({
      ...bundle,
      recommendations: bundle.recommendations.map((r) =>
        r.id === id ? { ...r, completed: !r.completed } : r
      ),
    });
  };

  const toggleRecommendationFavorite = async (id: string) => {
    await persist({
      ...bundle,
      recommendations: bundle.recommendations.map((r) =>
        r.id === id ? { ...r, isFavorite: !r.isFavorite } : r
      ),
    });
  };

  const refreshRecommendationsForCategory = async (category: FactorCategory) => {
    const newRecs = buildRecsForCategory(category);
    await persist({
      ...bundle,
      recommendations: newRecs,
    });
  };

  const addMoodEntry = async (entry: MoodEntry) => {
    await persist({
      ...bundle,
      moodEntries: [entry, ...bundle.moodEntries],
    });
  };

  const addJournalEntry = async (entry: JournalEntry) => {
    await persist({
      ...bundle,
      journalEntries: [entry, ...bundle.journalEntries],
    });
  };

  const updateJournalEntry = async (entry: JournalEntry) => {
    await persist({
      ...bundle,
      journalEntries: bundle.journalEntries.map((j) => (j.id === entry.id ? entry : j)),
    });
  };

  const deleteJournalEntry = async (id: string) => {
    await persist({
      ...bundle,
      journalEntries: bundle.journalEntries.filter((j) => j.id !== id),
    });
  };

  const addGoal = async (title: string, category: FactorCategory) => {
    if (!user) return;
    const goal: WellnessGoal = {
      id: `goal_${Date.now()}`,
      userId: user.id,
      title: title.trim(),
      category,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    await persist({
      ...bundle,
      goals: [goal, ...bundle.goals],
    });
  };

  const toggleGoal = async (id: string) => {
    await persist({
      ...bundle,
      goals: bundle.goals.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g)),
    });
  };

  const deleteGoal = async (id: string) => {
    await persist({
      ...bundle,
      goals: bundle.goals.filter((g) => g.id !== id),
    });
  };

  const updateSettings = async (updates: Partial<UserSettings>) => {
    await persist({
      ...bundle,
      settings: { ...bundle.settings, ...updates },
    });
  };

  const exportAllDataJSON = () => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        user,
        assessments: bundle.assessments,
        moodEntries: bundle.moodEntries,
        recommendations: bundle.recommendations,
        goals: bundle.goals,
      },
      null,
      2
    );
  };

  return (
    <AppDataContext.Provider
      value={{
        ...bundle,
        isDataLoading,
        saveDraftAnswers,
        addAssessment,
        deleteAssessment,
        clearAssessmentHistory,
        toggleRecommendationComplete,
        toggleRecommendationFavorite,
        refreshRecommendationsForCategory,
        addMoodEntry,
        addJournalEntry,
        updateJournalEntry,
        deleteJournalEntry,
        addGoal,
        toggleGoal,
        deleteGoal,
        updateSettings,
        exportAllDataJSON,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);
