import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { a2ExamPacks } from '../data/exams/a2_exam_packs';
import { useTheme } from '../contexts/ThemeContext';

export default function A2ExamHubScreen({ navigation }) {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>DELF A2 Exam Practice</Text>
        <Text style={styles.subtitle}>
          Practice reading and listening comprehension for the DELF A2 exam
        </Text>
      </View>

      {a2ExamPacks.map((pack, index) => (
        <View key={pack.id} style={styles.examPackCard}>
          <Text style={styles.packTitle}>{pack.title}</Text>
          <Text style={styles.packDescription}>{pack.description}</Text>
          <View style={styles.packButtons}>
            <TouchableOpacity
              style={styles.packButton}
              onPress={() => navigation.navigate('ReadingPractice', { lesson: { readings: [pack.reading] } })}
            >
              <Text style={styles.packButtonText}>Reading</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.packButton}
              onPress={() => navigation.navigate('ListeningPractice', { lesson: { listenings: [pack.listening] } })}
            >
              <Text style={styles.packButtonText}>Listening</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { padding: 20 },
  title: { fontSize: 26, fontWeight: '800', color: theme.colors.text, marginBottom: 6 },
  subtitle: { fontSize: 14, color: theme.colors.textSecondary, marginBottom: 8 },
  examPackCard: {
    backgroundColor: theme.colors.surface,
    marginHorizontal: 16,
    marginTop: 10,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: theme.mode === 'dark' ? 0.3 : 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 }
  },
  packTitle: { fontSize: 18, fontWeight: '700', color: theme.colors.text, marginBottom: 4 },
  packDescription: { fontSize: 13, color: theme.colors.textSecondary, marginBottom: 10 },
  packButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8
  },
  packButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1
  },
  packButtonText: { color: '#fff', fontWeight: '700', fontSize: 14 }
});

