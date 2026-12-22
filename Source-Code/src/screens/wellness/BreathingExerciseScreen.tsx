import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { AppButton, AppHeader } from '../../components';

type Phase = 'Inhale' | 'Hold' | 'Exhale';

export const BreathingExerciseScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<Phase>('Inhale');
  const [seconds, setSeconds] = useState(0);
  const scaleAnim = useRef(new Animated.Value(0.75)).current;

  useEffect(() => {
    if (!running) {
      scaleAnim.setValue(0.75);
      return;
    }

    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [running, scaleAnim]);

  useEffect(() => {
    if (!running) return;
    const cycle = seconds % 12;
    if (cycle < 4) {
      setPhase('Inhale');
      Animated.timing(scaleAnim, { toValue: 1.15, duration: 4000, useNativeDriver: true }).start();
    } else if (cycle < 8) {
      setPhase('Hold');
    } else {
      setPhase('Exhale');
      Animated.timing(scaleAnim, { toValue: 0.75, duration: 4000, useNativeDriver: true }).start();
    }
  }, [seconds, running, scaleAnim]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <AppHeader title="Breathing Exercise" subtitle="4-4-4 Box Breathing" onBack={() => navigation.goBack()} />
      <View style={styles.center}>
        <Animated.View
          style={[
            styles.circle,
            {
              backgroundColor: theme.colors.primary + '25',
              borderColor: theme.colors.primary,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <Text style={[theme.typography.h2, { color: theme.colors.primary }]}>
            {running ? phase : 'Ready'}
          </Text>
          <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: 6 }]}>
            {formatTime(seconds)}
          </Text>
        </Animated.View>

        <Text style={[theme.typography.body, { color: theme.colors.textSecondary, textAlign: 'center', marginTop: 32, maxWidth: 260 }]}>
          Inhale for 4 seconds, hold for 4 seconds, and exhale slowly for 4 seconds.
        </Text>

        <View style={styles.btnWrap}>
          <AppButton
            title={running ? 'Stop Session' : 'Start Session'}
            variant={running ? 'danger' : 'primary'}
            size="lg"
            onPress={() => {
              if (running) {
                setRunning(false);
                setSeconds(0);
              } else {
                setRunning(true);
              }
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  circle: {
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnWrap: { width: '100%', maxWidth: 240, marginTop: 32 },
});
