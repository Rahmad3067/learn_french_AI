import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { a1ExamPacks } from '../data/exams/a1_exam_packs';
import { useTheme } from '../contexts/ThemeContext';

export default function A1ExamHubScreen({ navigation }) {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  // Sample exam content (lightweight, can be extended later)
  const examLessonForReading = {
    title: 'DELF A1 – Past Exam (Reading)',
    readings: [
      {
        text:
          "Bonjour! Je m'appelle Thomas. Je viens de Lille et j'habite maintenant à Toulouse pour mon travail. Le matin, je prends le bus et j'arrive au bureau à huit heures.",
        translation:
          'Hello! My name is Thomas. I come from Lille and I now live in Toulouse for my job. In the morning, I take the bus and arrive at the office at eight o\'clock.',
      },
      {
        text:
          "Nous sommes dimanche. Emma va au parc avec son chien. Elle rencontre ses amis et ils jouent au foot. Après, ils boivent un jus d'orange au café.",
        translation:
          'It is Sunday. Emma goes to the park with her dog. She meets her friends and they play football. Afterwards, they drink an orange juice at the café.',
      },
      {
        text:
          "Je cherche un appartement. Je veux un petit studio près du métro. Le loyer est important, mais je préfère un quartier calme.",
        translation:
          'I am looking for an apartment. I want a small studio near the metro. The rent is important, but I prefer a quiet neighborhood.',
      },
    ]
  };

  const examLessonForListening = {
    title: 'DELF A1 – Past Exam (Listening)',
    listenings: [
      {
        script:
          "Bonjour! Vous êtes bien à la boulangerie Martin. Nous sommes ouverts de sept heures à dix-neuf heures du lundi au samedi.",
        translation:
          'Hello! You have reached Martin bakery. We are open from seven a.m. to seven p.m. from Monday to Saturday.'
      },
      {
        script:
          "Excusez-moi, où est la gare, s'il vous plaît? — La gare est tout droit puis à gauche après le pont.",
        translation:
          'Excuse me, where is the train station, please? — The station is straight ahead then left after the bridge.'
      },
      {
        script:
          "Bonsoir! Je voudrais réserver une table pour deux personnes demain à vingt heures.",
        translation:
          'Good evening! I would like to book a table for two people tomorrow at eight p.m.'
      }
    ]
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>DELF A1 – Past Exams</Text>
        <Text style={styles.subtitle}>Practice with sample Reading and Listening tasks inspired by DELF A1 past exams.</Text>
      </View>

      {a1ExamPacks.map((pack) => (
        <View key={pack.id} style={styles.card}>
          <Text style={styles.cardTitle}>{pack.title}</Text>
          <Text style={styles.cardText}>Reading and Listening exam‑style practices.</Text>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              style={[styles.cardButton, { flex: 1, marginRight: 8 }]}
              onPress={() => navigation.navigate('ReadingPractice', { lesson: { title: pack.title, ...pack.reading } })}
            >
              <Text style={styles.cardButtonText}>Reading</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.cardButton, { flex: 1, marginLeft: 8 }]}
              onPress={() => navigation.navigate('ListeningPractice', { lesson: { title: pack.title, ...pack.listening } })}
            >
              <Text style={styles.cardButtonText}>Listening</Text>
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
  card: {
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
  cardTitle: { fontSize: 18, fontWeight: '700', color: theme.colors.text, marginBottom: 4 },
  cardText: { fontSize: 13, color: theme.colors.textSecondary, marginBottom: 10 },
  cardButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  cardButtonText: { color: '#fff', fontWeight: '700', fontSize: 14 }
});


