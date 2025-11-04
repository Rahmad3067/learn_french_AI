import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';

// Screens
import HomeScreen from './screens/HomeScreen';
import LevelScreen from './screens/LevelScreen';
import LessonsListScreen from './screens/LessonsListScreen';
import LessonScreen from './screens/LessonScreen';
import ExerciseScreen from './screens/ExerciseScreen';
import ListeningPracticeScreen from './screens/ListeningPracticeScreen';
import AIChatScreen from './screens/AIChatScreen';
import ReadingPracticeScreen from './screens/ReadingPracticeScreen';
import A1ExamHubScreen from './screens/A1ExamHubScreen';
import A2ExamHubScreen from './screens/A2ExamHubScreen';
import SpeakingPracticeScreen from './screens/SpeakingPracticeScreen';
import WritingPracticeScreen from './screens/WritingPracticeScreen';
import GrammarScreen from './screens/GrammarScreen';
import ProgressScreen from './screens/ProgressScreen';
import SettingsScreen from './screens/SettingsScreen';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const { theme } = useTheme();

  return (
    <NavigationContainer>
      <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.colors.primary,
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: theme.colors.background,
          },
        }}
      >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: 'Learn French AI' }}
          />
          <Stack.Screen 
            name="Level" 
            component={LevelScreen}
          />
          <Stack.Screen 
            name="LessonsList" 
            component={LessonsListScreen}
          />
          <Stack.Screen 
            name="Lesson" 
            component={LessonScreen}
          />
          <Stack.Screen 
            name="Exercise" 
            component={ExerciseScreen}
          />
          <Stack.Screen 
            name="ReadingPractice" 
            component={ReadingPracticeScreen}
            options={{ title: 'Reading Practice' }}
          />
          <Stack.Screen 
            name="A1ExamHub" 
            component={A1ExamHubScreen}
            options={{ title: 'DELF A1 Exams' }}
          />
          <Stack.Screen 
            name="A2ExamHub" 
            component={A2ExamHubScreen}
            options={{ title: 'DELF A2 Exams' }}
          />
          <Stack.Screen 
            name="SpeakingPractice" 
            component={SpeakingPracticeScreen}
            options={{ title: 'Speaking Practice' }}
          />
          <Stack.Screen 
            name="WritingPractice" 
            component={WritingPracticeScreen}
            options={{ title: 'Writing Practice' }}
          />
          <Stack.Screen 
            name="Grammar" 
            component={GrammarScreen}
            options={{ title: 'Grammar' }}
          />
          <Stack.Screen 
            name="ListeningPractice" 
            component={ListeningPracticeScreen}
            options={{ title: 'Listening Practice' }}
          />
          <Stack.Screen 
            name="AIChat" 
            component={AIChatScreen}
            options={{ title: 'AI Assistant' }}
          />
          <Stack.Screen 
            name="Progress" 
            component={ProgressScreen}
            options={{ title: 'My Progress' }}
          />
          <Stack.Screen 
            name="Settings" 
            component={SettingsScreen}
            options={{ title: 'Settings' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <AppNavigator />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

