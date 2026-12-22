import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { AppButton, AppCard, AppHeader, AppTextInput } from '../../components';
import { isValidEmail } from '../../utils/validationUtils';

export const ForgotPasswordScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = () => {
    setError('');
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setSent(true);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <AppHeader title="Reset Password" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        {sent ? (
          <AppCard>
            <Text style={[theme.typography.h3, { color: theme.colors.textPrimary }]}>
              Check your inbox
            </Text>
            <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginTop: 8, marginBottom: 18 }]}>
              If an account exists for {email}, we have sent password reset instructions.
            </Text>
            <AppButton title="Back to Login" onPress={() => navigation.navigate('Login')} />
          </AppCard>
        ) : (
          <>
            <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginBottom: 18 }]}>
              Enter your account email address and we will send you a link to reset your password.
            </Text>
            <AppTextInput
              label="Email Address"
              placeholder="you@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon="mail-outline"
              error={error}
            />
            <AppButton title="Send Reset Link" onPress={handleSubmit} size="lg" />
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20 },
});
