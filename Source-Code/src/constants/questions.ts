import { AssessmentQuestion } from '../types';

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  // Category 1: Workload
  {
    id: 'w1',
    category: 'workload',
    text: 'How manageable was your workload this week?',
    polarity: 'positive',
  },
  {
    id: 'w2',
    category: 'workload',
    text: 'Did you have enough time to complete your assigned tasks?',
    polarity: 'positive',
  },
  {
    id: 'w3',
    category: 'workload',
    text: 'How frequently did you feel overwhelmed by work?',
    polarity: 'negative',
  },
  {
    id: 'w4',
    category: 'workload',
    text: 'Did you have to work beyond your regular working hours?',
    polarity: 'negative',
  },

  // Category 2: Sleep
  {
    id: 's1',
    category: 'sleep',
    text: 'How would you rate your sleep quality this week?',
    polarity: 'positive',
  },
  {
    id: 's2',
    category: 'sleep',
    text: 'Did you get sufficient sleep on most days?',
    polarity: 'positive',
  },
  {
    id: 's3',
    category: 'sleep',
    text: 'Did work-related thoughts disturb your sleep?',
    polarity: 'negative',
  },
  {
    id: 's4',
    category: 'sleep',
    text: 'Did you feel refreshed after waking up?',
    polarity: 'positive',
  },

  // Category 3: Control
  {
    id: 'c1',
    category: 'control',
    text: 'Did you have control over how you organized your work?',
    polarity: 'positive',
  },
  {
    id: 'c2',
    category: 'control',
    text: 'Were you able to prioritize your tasks effectively?',
    polarity: 'positive',
  },
  {
    id: 'c3',
    category: 'control',
    text: 'Did you feel comfortable setting boundaries at work?',
    polarity: 'positive',
  },
  {
    id: 'c4',
    category: 'control',
    text: 'Could you take breaks when necessary?',
    polarity: 'positive',
  },

  // Category 4: Recovery
  {
    id: 'r1',
    category: 'recovery',
    text: 'Did you get sufficient time to relax after work?',
    polarity: 'positive',
  },
  {
    id: 'r2',
    category: 'recovery',
    text: 'Were you able to disconnect from work during personal time?',
    polarity: 'positive',
  },
  {
    id: 'r3',
    category: 'recovery',
    text: 'Did you participate in activities that helped you recharge?',
    polarity: 'positive',
  },
  {
    id: 'r4',
    category: 'recovery',
    text: 'Did you feel mentally refreshed during the week?',
    polarity: 'positive',
  },
];
