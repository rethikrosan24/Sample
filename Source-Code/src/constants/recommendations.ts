import { FactorCategory } from '../types';

export interface RecommendationTemplate {
  category: FactorCategory;
  title: string;
  description: string;
}

export const RECOMMENDATION_TEMPLATES: RecommendationTemplate[] = [
  // Workload
  {
    category: 'workload',
    title: 'Create a realistic daily task list',
    description: 'Write down only what is achievable today and defer non-urgent items.',
  },
  {
    category: 'workload',
    title: 'Prioritize three important tasks',
    description: 'Identify your top 3 priorities each morning before checking messages.',
  },
  {
    category: 'workload',
    title: 'Discuss workload distribution with your manager',
    description: 'Share your current capacity and ask for help re-prioritizing deadlines.',
  },
  {
    category: 'workload',
    title: 'Avoid accepting additional tasks when full',
    description: 'Practice saying "I can take this on once X is complete" to protect capacity.',
  },
  {
    category: 'workload',
    title: 'Schedule short breaks between demanding tasks',
    description: 'Take 5–10 minutes away from your screen after intense focus blocks.',
  },

  // Sleep
  {
    category: 'sleep',
    title: 'Maintain a consistent sleep schedule',
    description: 'Aim to go to bed and wake up at the same time every day, including weekends.',
  },
  {
    category: 'sleep',
    title: 'Reduce screen usage before bedtime',
    description: 'Put away phones and laptops at least 30–45 minutes before sleep.',
  },
  {
    category: 'sleep',
    title: 'Avoid work-related activities before sleeping',
    description: 'Keep emails and task planning out of your evening wind-down.',
  },
  {
    category: 'sleep',
    title: 'Create a relaxing nighttime routine',
    description: 'Try light reading, gentle stretching, or calm breathing before bed.',
  },

  // Control
  {
    category: 'control',
    title: 'Organize work according to priority',
    description: 'Group similar tasks together and tackle high-impact work during peak energy.',
  },
  {
    category: 'control',
    title: 'Discuss unclear expectations with your manager',
    description: 'Clarify what "done" looks like so you spend energy on what matters most.',
  },
  {
    category: 'control',
    title: 'Set achievable daily goals',
    description: 'Break large projects into small, concrete milestones you can finish.',
  },
  {
    category: 'control',
    title: 'Communicate your availability clearly',
    description: 'Use calendar blocks and status updates to protect focused work time.',
  },

  // Recovery
  {
    category: 'recovery',
    title: 'Disconnect from work after working hours',
    description: 'Set a clear stopping time and close work apps when your day ends.',
  },
  {
    category: 'recovery',
    title: 'Spend time on personal interests',
    description: 'Dedicate at least 20 minutes to a hobby or activity unrelated to work.',
  },
  {
    category: 'recovery',
    title: 'Schedule relaxing activities',
    description: 'Put rest, walks, or social time on your calendar just like meetings.',
  },
  {
    category: 'recovery',
    title: 'Avoid checking work notifications during personal time',
    description: 'Mute work channels in the evening so your mind can genuinely rest.',
  },
];

export interface WellnessTip {
  id: string;
  category: string;
  title: string;
  body: string;
}

export const WELLNESS_TIPS: WellnessTip[] = [
  {
    id: 'tip-1',
    category: 'Stress Management',
    title: 'The 4-7-8 Reset',
    body: 'Inhale for 4 seconds, hold for 7, and exhale slowly for 8 to calm your nervous system.',
  },
  {
    id: 'tip-2',
    category: 'Work-Life Balance',
    title: 'Shutdown Ritual',
    body: 'End your workday by writing tomorrow’s top 3 tasks, then close your laptop.',
  },
  {
    id: 'tip-3',
    category: 'Sleep Hygiene',
    title: 'Digital Sunset',
    body: 'Dimming lights and stepping away from screens 30 minutes before bed improves sleep depth.',
  },
  {
    id: 'tip-4',
    category: 'Productivity',
    title: 'Single-Tasking',
    body: 'Focus on one task for 25 minutes without notifications to reduce mental fatigue.',
  },
  {
    id: 'tip-5',
    category: 'Mindfulness',
    title: 'Micro-Check-in',
    body: 'Pause at midday and ask: "How is my energy right now, and what do I need?"',
  },
  {
    id: 'tip-6',
    category: 'Healthy Workplace Habits',
    title: 'Protect Your Lunch Break',
    body: 'Step away from your desk for at least 20 minutes to eat and reset.',
  },
];
