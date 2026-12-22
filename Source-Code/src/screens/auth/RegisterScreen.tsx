import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { AppButton, AppHeader, AppTextInput, ProgressBar } from '../../components';
import { isValidEmail, evaluatePasswordStrength } from '../../utils/validationUtils';

export const RegisterScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const { register } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [organization, setOrganization] = useState('');
  const [jobRole, setJobRole] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const strength = evaluatePasswordStrength(password);
  const strengthColor =
    strength.score <= 1
      ? theme.colors.highRisk
      : strength.score === 2
      ? theme.colors.warning
      : theme.colors.success;

  const handleRegister = async () => {
    setError('');
    if (!fullName.trim()) {
      setError('Full name is required.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!consent) {
      setError('Please accept the Terms & Privacy Policy to continue.');
      return;
    }

    setLoading(true);
    const res = await register({
      fullName,
      email,
      password,
      organization,
      jobRole,
    });
    setLoading(false);
    if (!res.ok) {
      setError(res.error || 'Registration failed.');
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <AppHeader title="Create Account" subtitle="Start tracking your well-being" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <AppTextInput
            label="Full Name *"
            placeholder="Alex Rivera"
            value={fullName}
            onChangeText={setFullName}
            leftIcon="person-outline"
          />
          <AppTextInput
            label="Email Address *"
            placeholder="alex@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon="mail-outline"
          />
          <AppTextInput
            label="Password *"
            placeholder="Minimum 8 characters"
            value={password}
            onChangeText={setPassword}
            isPassword
            leftIcon="lock-closed-outline"
          />
          {password.length > 0 ? (
            <View style={styles.strengthWrap}>
              <ProgressBar progress={(strength.score / 4) * 100} color={strengthColor} height={6} />
              <Text style={[theme.typography.small, { color: strengthColor, marginTop: 4 }]}>
                Password strength: {strength.label}
              </Text>
            </View>
          ) : null}

          <AppTextInput
            label="Confirm Password *"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            isPassword
            leftIcon="lock-closed-outline"
          />
          <AppTextInput
            label="Workplace / Organization (Optional)"
            placeholder="e.g. Acme Studio"
            value={organization}
            onChangeText={setOrganization}
            leftIcon="business-outline"
          />
          <AppTextInput
            label="Job Role (Optional)"
            placeholder="e.g. Product Designer"
            value={jobRole}
            onChangeText={setJobRole}
            leftIcon="briefcase-outline"
          />

          <TouchableOpacity
            onPress={() => setConsent((v) => !v)}
            style={styles.consentRow}
          >
            <Ionicons
              name={consent ? 'checkbox' : 'square-outline'}
              size={22}
              color={consent ? theme.colors.primary : theme.colors.textSecondary}
            />
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginLeft: 10, flex: 1 }]}>
              I agree to the Terms of Service and Privacy Policy. I understand BurnoutRadar is a wellness self-monitoring tool, not a medical diagnostic app.
            </Text>
          </TouchableOpacity>

          {error ? (
            <Text style={[theme.typography.caption, { color: theme.colors.highRisk, marginBottom: 12 }]}>
              {error}
            </Text>
          ) : null}

          <AppButton title="Create Account" onPress={handleRegister} loading={loading} size="lg" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  strengthWrap: { marginTop: -6, marginBottom: 14 },
  consentRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 18 },
});
