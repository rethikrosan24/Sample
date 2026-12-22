import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

import { SplashScreen } from '../screens/auth/SplashScreen';
import { WelcomeScreen } from '../screens/auth/WelcomeScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { RegisterScreen } from '../screens/auth/RegisterScreen';
import { ForgotPasswordScreen } from '../screens/auth/ForgotPasswordScreen';
import { ProfileSetupScreen } from '../screens/auth/ProfileSetupScreen';

import { DashboardScreen } from '../screens/dashboard/DashboardScreen';
import { WeeklyAssessmentScreen } from '../screens/assessment/WeeklyAssessmentScreen';
import { AssessmentResultsScreen } from '../screens/assessment/AssessmentResultsScreen';
import { RecommendationsScreen } from '../screens/recommendations/RecommendationsScreen';
import { AnalyticsScreen } from '../screens/analytics/AnalyticsScreen';
import { AssessmentHistoryScreen } from '../screens/history/AssessmentHistoryScreen';
import { MonthlyReportScreen } from '../screens/reports/MonthlyReportScreen';
import { WellnessScreen } from '../screens/wellness/WellnessScreen';
import { BreathingExerciseScreen } from '../screens/wellness/BreathingExerciseScreen';
import { JournalScreen } from '../screens/wellness/JournalScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.tabBarBg,
          borderTopColor: theme.colors.border,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';
          if (route.name === 'HomeTab') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'CheckInTab') iconName = focused ? 'clipboard' : 'clipboard-outline';
          else if (route.name === 'AnalyticsTab') iconName = focused ? 'bar-chart' : 'bar-chart-outline';
          else if (route.name === 'WellnessTab') iconName = focused ? 'heart' : 'heart-outline';
          else if (route.name === 'ProfileTab') iconName = focused ? 'person' : 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={DashboardScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="CheckInTab" component={WeeklyAssessmentScreen} options={{ title: 'Check-in' }} />
      <Tab.Screen name="AnalyticsTab" component={AnalyticsScreen} options={{ title: 'Analytics' }} />
      <Tab.Screen name="WellnessTab" component={WellnessScreen} options={{ title: 'Wellness' }} />
      <Tab.Screen name="ProfileTab" component={SettingsScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
};

export const AppNavigator: React.FC = () => {
  const { user, isLoading, isNewRegistration } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          </>
        ) : isNewRegistration ? (
          <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="AssessmentResults" component={AssessmentResultsScreen} />
            <Stack.Screen name="Recommendations" component={RecommendationsScreen} />
            <Stack.Screen name="AssessmentHistory" component={AssessmentHistoryScreen} />
            <Stack.Screen name="MonthlyReport" component={MonthlyReportScreen} />
            <Stack.Screen name="BreathingExercise" component={BreathingExerciseScreen} />
            <Stack.Screen name="Journal" component={JournalScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
