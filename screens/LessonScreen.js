import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert
} from 'react-native';
import * as Speech from 'expo-speech';
import { useTheme } from '../contexts/ThemeContext';

export default function LessonScreen({ route, navigation }) {
  const { theme } = useTheme();
  const { lesson } = route.params;
  const [playingAudio, setPlayingAudio] = useState(false);
  const styles = createStyles(theme);

  const speak = (text, language = 'fr') => {
    Speech.speak(text, {
      language: language,
      pitch: 1.0,
      rate: 0.9,
    });
  };

  const handleStartExercise = () => {
    if (lesson.exercises && lesson.exercises.length > 0) {
      navigation.navigate('Exercise', { 
        lesson: lesson,
        exercises: lesson.exercises
      });
    } else {
      Alert.alert('No Exercises', 'This lesson doesn\'t have exercises yet.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{lesson.title}</Text>
        <Text style={styles.duration}>Duration: {lesson.duration}</Text>
      </View>

      {/* Topics Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Topics Covered</Text>
        {lesson.topics.map((topic, index) => (
          <View key={index} style={styles.topicItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.topicText}>{topic}</Text>
          </View>
        ))}
      </View>

      {/* Grammar Section (entry card) */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📘 Grammar</Text>
        <View style={styles.readingBox}>
          <TouchableOpacity
            style={styles.listenButton}
            onPress={() => navigation.navigate('Grammar', { lesson })}
          >
            <Text style={styles.listenIcon}>📘</Text>
            <Text style={styles.listenButtonText}>Open Grammar</Text>
          </TouchableOpacity>
          <Text style={styles.listeningDescription}>
            View detailed explanations and examples for this lesson's grammar
          </Text>
        </View>
      </View>

      {/* Vocabulary Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Vocabulary</Text>
        {lesson.vocabularies.map((vocab, index) => (
          <TouchableOpacity
            key={index}
            style={styles.vocabCard}
            onPress={() => speak(vocab.french)}
          >
            <View style={styles.vocabContent}>
              <Text style={styles.frenchWord}>{vocab.french}</Text>
              <Text style={styles.englishWord}>{vocab.english}</Text>
            </View>
            <Text style={styles.soundIcon}>🔊</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Reading Section (supports multiple readings + bilingual questions) */}
      {(() => {
        // Reading Practice entry card
        let readingCount = 0;
        if (lesson.readings && Array.isArray(lesson.readings)) readingCount = lesson.readings.length;
        else if (lesson.reading) readingCount = 1;
        else readingCount = 3; // default with extras on the practice screen

        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📖 Reading Comprehension</Text>
            <View style={styles.readingBox}>
              <TouchableOpacity
                style={styles.listenButton}
                onPress={() => navigation.navigate('ReadingPractice', { lesson })}
              >
                <Text style={styles.listenIcon}>📖</Text>
                <Text style={styles.listenButtonText}>Start Reading Practice</Text>
              </TouchableOpacity>
              <Text style={styles.listeningDescription}>
                Practice reading with {readingCount}+ passages and interactive questions
              </Text>
            </View>
          </View>
        );
      })()}

      {/* Listening Section */}
      {lesson.listenings && lesson.listenings.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎧 Listening Practice</Text>
          <View style={styles.listeningBox}>
            <TouchableOpacity
              style={styles.listenButton}
              onPress={() => navigation.navigate('ListeningPractice', { lesson: lesson })}
            >
              <Text style={styles.listenIcon}>🎧</Text>
              <Text style={styles.listenButtonText}>Start Listening Practice</Text>
            </TouchableOpacity>
            <Text style={styles.listeningDescription}>
              Practice listening with {lesson.listenings.length} dialogue{lesson.listenings.length > 1 ? 's' : ''} and interactive exercises
            </Text>
          </View>
        </View>
      )}

      {/* Exercise Button */}
      <TouchableOpacity
        style={styles.exerciseButton}
        onPress={handleStartExercise}
      >
        <Text style={styles.exerciseButtonText}>
          Start Exercises →
        </Text>
      </TouchableOpacity>

      {/* AI Assistant Button */}
      <TouchableOpacity
        style={styles.aiButton}
        onPress={() => navigation.navigate('AIChat', { lesson: lesson })}
      >
        <Text style={styles.aiButtonText}>
          💬 Ask AI Assistant
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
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
    marginBottom: 5,
  },
  duration: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  section: {
    backgroundColor: theme.colors.surface,
    padding: 20,
    marginTop: 10,
    marginHorizontal: 10,
    borderRadius: 15,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: theme.mode === 'dark' ? 0.3 : 0.05,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 15,
  },
  topicItem: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 18,
    color: theme.colors.primary,
    marginRight: 10,
  },
  topicText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    flex: 1,
  },
  grammarCard: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '20' : '#F0F9FF',
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: theme.colors.primary,
  },
  grammarItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  grammarTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: theme.colors.text,
    flex: 1,
    marginBottom: 8,
  },
  grammarExplanation: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    lineHeight: 22,
    marginLeft: 28,
    marginTop: 4,
  },
  examplesContainer: {
    marginTop: 10,
    marginLeft: 28,
  },
  exampleItem: {
    backgroundColor: theme.colors.surface,
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  exampleFrench: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  exampleEnglish: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },
  vocabCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: theme.colors.background,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  vocabContent: {
    flex: 1,
  },
  frenchWord: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  englishWord: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  soundIcon: {
    fontSize: 24,
  },
  readingBox: {
    backgroundColor: theme.colors.readingBox,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.readingBorder,
  },
  readingText: {
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.text,
    marginBottom: 15,
  },
  readingQuestions: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  readingSubtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.success,
    marginBottom: 10,
  },
  questionItem: {
    marginBottom: 10,
    paddingLeft: 10,
  },
  questionText: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    lineHeight: 22,
  },
  questionTextTranslation: {
    fontSize: 13,
    color: theme.colors.textTertiary,
    fontStyle: 'italic',
  },
  listeningBox: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.warning + '20' : '#FEF3C7',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.warning,
  },
  listeningBoxSpacing: {
    marginTop: 15,
  },
  listenButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  listenIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  listenButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  listeningTranslation: {
    marginTop: 10,
  },
  listeningDescription: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 10,
  },
  translationText: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  exerciseButton: {
    backgroundColor: theme.colors.primary,
    padding: 18,
    borderRadius: 15,
    margin: 20,
    marginTop: 30,
    alignItems: 'center',
    elevation: 3,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  exerciseButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  aiButton: {
    backgroundColor: theme.colors.success,
    padding: 18,
    borderRadius: 15,
    margin: 20,
    marginTop: 10,
    alignItems: 'center',
    elevation: 3,
    shadowColor: theme.colors.success,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  aiButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});

