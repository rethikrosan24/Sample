import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { AppButton } from '../../components';

export const WelcomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primaryLight, theme.colors.accent]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.heroCard, { borderRadius: theme.radii.xxl }]}
        >
          <View style={styles.heroIcon}>
            <Ionicons name="leaf" size={44} color="#FFFFFF" />
          </View>
          <Text style={styles.brand}>BurnoutRadar</Text>
          <Text style={styles.heroTitle}>Your Well-being Matters.</Text>
          <Text style={styles.heroDesc}>
            Check in weekly on your workload, sleep, control, and recovery. Spot early
            signs of strain and take small, practical steps toward balance.
          </Text>
        </LinearGradient>

        <View style={styles.highlights}>
          {[
            { icon: 'analytics-outline', text: 'Track 4 core wellness factors weekly' },
            { icon: 'shield-checkmark-outline', text: 'Private, self-monitored insights' },
            { icon: 'sparkles-outline', text: 'Practical boundary-setting actions' },
          ].map((item, idx) => (
            <View
              key={idx}
              style={[
                styles.highlightRow,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radii.md,
                },
              ]}
            >
              <Ionicons
                name={item.icon as any}
                size={22}
                color={theme.colors.primary}
                style={{ marginRight: 12 }}
              />
              <Text style={[theme.typography.bodyMedium, { color: theme.colors.textPrimary, flex: 1 }]}>
                {item.text}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.actions}>
          <AppButton
            title="Get Started"
            size="lg"
            onPress={() => navigation.navigate('Register')}
          />
          <AppButton
            title="I already have an account — Log In"
            variant="outline"
            onPress={() => navigation.navigate('Login')}
          />
        </View>

        <Text style={[theme.typography.small, styles.disclaimer, { color: theme.colors.textSecondary }]}>
          BurnoutRadar is a personal wellness self-monitoring tool, not a medical diagnostic application.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 20, flexGrow: 1, justifyContent: 'space-between' },
  heroCard: { padding: 26, alignItems: 'center', marginTop: 8 },
  heroIcon: {
    width: 78,
    height: 78,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  brand: { color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: '700', letterSpacing: 1 },
  heroTitle: { color: '#FFFFFF', fontSize: 26, fontWeight: '800', marginTop: 6, textAlign: 'center' },
  heroDesc: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
  },
  highlights: { gap: 10, marginVertical: 22 },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderWidth: 1,
  },
  actions: { gap: 12 },
  disclaimer: { textAlign: 'center', marginTop: 18 },
});
