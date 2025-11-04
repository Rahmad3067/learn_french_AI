import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { getLevelData } from '../data/curriculum';
import { useTheme } from '../contexts/ThemeContext';

export default function LevelScreen({ route, navigation }) {
  const { theme } = useTheme();
  const { levelId } = route.params;
  const levelData = getLevelData(levelId);
  const styles = createStyles(theme);

  if (!levelData) {
    return (
      <View style={styles.container}>
        <Text style={{ color: theme.colors.text }}>Level not found</Text>
      </View>
    );
  }

  const bgColor = theme.mode === 'dark' 
    ? `${levelData.color}20` 
    : `${levelData.color}10`;

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={styles.header}>
        <View style={[styles.levelBadge, { backgroundColor: levelData.color }]}>
          <Text style={styles.levelText}>{levelData.level}</Text>
        </View>
        <Text style={styles.title}>{levelData.title}</Text>
        <Text style={styles.description}>{levelData.description}</Text>
      </View>

      <View style={styles.lessonsContainer}>
        <Text style={styles.sectionTitle}>Lessons</Text>
        
        {levelData.lessons.map((lesson, index) => (
          <TouchableOpacity
            key={lesson.id}
            style={styles.lessonCard}
            onPress={() => navigation.navigate('Lesson', { 
              levelId, 
              lessonId: lesson.id,
              lesson
            })}
          >
            <View style={styles.lessonNumber}>
              <Text style={styles.lessonNumberText}>{index + 1}</Text>
            </View>
            <View style={styles.lessonInfo}>
              <Text style={styles.lessonTitle}>{lesson.title}</Text>
              <Text style={styles.lessonDuration}>{lesson.duration}</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        ))}

        {(levelData.level === 'A1' || levelData.level === 'A2') && (
          <View style={{ marginTop: 10 }}>
            <Text style={styles.sectionTitle}>DELF {levelData.level} Practice</Text>
            <TouchableOpacity
              style={styles.lessonCard}
              onPress={() => navigation.navigate(levelData.level === 'A1' ? 'A1ExamHub' : 'A2ExamHub')}
            >
              <View style={styles.lessonNumber}>
                <Text style={styles.lessonNumberText}>★</Text>
              </View>
              <View style={styles.lessonInfo}>
                <Text style={styles.lessonTitle}>Past Exam Examples</Text>
                <Text style={styles.lessonDuration}>Reading & Listening</Text>
              </View>
              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.lessonCard}
              onPress={() => navigation.navigate('SpeakingPractice', { level: levelData.level })}
            >
              <View style={styles.lessonNumber}>
                <Text style={styles.lessonNumberText}>🎙️</Text>
              </View>
              <View style={styles.lessonInfo}>
                <Text style={styles.lessonTitle}>Speaking (Dialog) Practice</Text>
                <Text style={styles.lessonDuration}>Voice or text answer</Text>
              </View>
              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>

            {(levelData.level === 'A1' || levelData.level === 'A2') && (
              <TouchableOpacity
                style={styles.lessonCard}
                onPress={() => navigation.navigate('WritingPractice', { level: levelData.level })}
              >
                <View style={styles.lessonNumber}>
                  <Text style={styles.lessonNumberText}>✍️</Text>
                </View>
                <View style={styles.lessonInfo}>
                  <Text style={styles.lessonTitle}>Writing Practice</Text>
                  <Text style={styles.lessonDuration}>
                    {levelData.level === 'A1' ? 'Forms & simple messages' : 'Messages, emails & forms'}
                  </Text>
                </View>
                <Text style={styles.arrow}>→</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
  },
  levelBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  levelText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  lessonsContainer: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 15,
  },
  lessonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: 20,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: theme.mode === 'dark' ? 0.3 : 0.1,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  lessonNumber: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: theme.mode === 'dark' ? theme.colors.card : '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  lessonNumberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  lessonDuration: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  arrow: {
    fontSize: 24,
    color: theme.colors.textTertiary,
  },
});


