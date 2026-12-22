import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === 'web') {
    return false;
  }
  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    if (existingStatus === 'granted') {
      return true;
    }
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  } catch {
    return false;
  }
}

export async function syncNotificationSchedules(options: {
  weeklyReminderEnabled: boolean;
  dailyMoodReminderEnabled: boolean;
  breakReminderEnabled: boolean;
}): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();

    const hasPermission = await requestNotificationPermissions();
    if (!hasPermission) return;

    if (options.weeklyReminderEnabled) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Weekly BurnoutRadar Check-in',
          body: 'Take 2 minutes to reflect on your workload, sleep, control, and recovery.',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 7 * 24 * 60 * 60,
          repeats: true,
        },
      });
    }

    if (options.dailyMoodReminderEnabled) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Daily Mood & Energy Check-in',
          body: 'How is your energy today? Log a quick check-in in BurnoutRadar.',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 24 * 60 * 60,
          repeats: true,
        },
      });
    }

    if (options.breakReminderEnabled) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Time for a Short Break',
          body: 'Step away from your screen for 5 minutes and stretch or breathe.',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 60 * 60,
          repeats: true,
        },
      });
    }
  } catch {
    // Gracefully ignore scheduling errors on unsupported simulators
  }
}
