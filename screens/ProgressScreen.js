import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAllLevels } from '../data/curriculum';
import { useTheme } from '../contexts/ThemeContext';

export default function ProgressScreen() {
  const { theme } = useTheme();
  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(true);
  const styles = createStyles(theme);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const allProgress = {};
      const allLevels = getAllLevels();
      
      for (const level of allLevels) {
        for (const lesson of level.lessons) {
          const key = `progress_${lesson.id}`;
          const data = await AsyncStorage.getItem(key);
          if (data) {
            allProgress[lesson.id] = JSON.parse(data);
          }
        }
      }
      
      setProgress(allProgress);
    } catch (error) {
      console.log('Error loading progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const clearProgress = async () => {
    try {
      await AsyncStorage.clear();
      setProgress({});
      Alert.alert('Success', 'Progress cleared successfully!');
    } catch (error) {
      console.log('Error clearing progress:', error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const totalLessons = getAllLevels().reduce((sum, level) => sum + level.lessons.length, 0);
  const completedLessons = Object.keys(progress).length;
  const overallProgress = Math.round((completedLessons / totalLessons) * 100);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Progress</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{completedLessons}</Text>
            <Text style={styles.statLabel}>Lessons Completed</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{overallProgress}%</Text>
            <Text style={styles.statLabel}>Overall Progress</Text>
          </View>
        </View>
      </View>

      <View style={styles.levelsContainer}>
        {getAllLevels().map(level => {
          const levelLessons = level.lessons;
          const completedInLevel = levelLessons.filter(lesson => progress[lesson.id]).length;
          const levelProgress = Math.round((completedInLevel / levelLessons.length) * 100);

          return (
            <View key={level.level} style={styles.levelSection}>
              <View style={styles.levelHeader}>
                <Text style={styles.levelTitle}>{level.title}</Text>
                <Text style={styles.levelProgress}>{levelProgress}% Complete</Text>
              </View>
              
              <View style={styles.progressBarContainer}>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${levelProgress}%`, backgroundColor: level.color }
                    ]}
                  />
                </View>
              </View>

              <View style={styles.lessonsList}>
                {levelLessons.map(lesson => {
                  const lessonProgress = progress[lesson.id];
                  const isCompleted = lessonProgress?.completed;

                  return (
                    <TouchableOpacity
                      key={lesson.id}
                      style={styles.lessonItem}
                    >
                      <View style={styles.lessonInfo}>
                        <Text style={styles.lessonName}>{lesson.title}</Text>
                        {lessonProgress && (
                          <Text style={styles.lessonScore}>
                            Score: {lessonProgress.score}/{lessonProgress.total}
                          </Text>
                        )}
                      </View>
                      {isCompleted ? (
                        <Text style={styles.checkmark}>✓</Text>
                      ) : (
                        <View style={styles.emptyCircle} />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          );
        })}
      </View>

      {completedLessons === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateIcon}>📚</Text>
          <Text style={styles.emptyStateText}>Start learning to see your progress here!</Text>
        </View>
      )}
    </ScrollView>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  header: {
    backgroundColor: theme.colors.surface,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statBox: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  levelsContainer: {
    padding: 20,
  },
  levelSection: {
    backgroundColor: theme.colors.surface,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: theme.mode === 'dark' ? 0.3 : 0.1,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  levelTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  levelProgress: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  progressBarContainer: {
    marginBottom: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  lessonsList: {
    gap: 10,
  },
  lessonItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  lessonInfo: {
    flex: 1,
  },
  lessonName: {
    fontSize: 16,
    color: theme.colors.text,
    marginBottom: 4,
  },
  lessonScore: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  checkmark: {
    fontSize: 24,
    color: theme.colors.success,
  },
  emptyCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: theme.colors.border,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyStateText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});

