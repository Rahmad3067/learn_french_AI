import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert
} from 'react-native';
import * as Speech from 'expo-speech';
import { useTheme } from '../contexts/ThemeContext';

export default function ListeningPracticeScreen({ route, navigation }) {
  const { theme } = useTheme();
  const { lesson } = route.params;
  const styles = createStyles(theme);
  const [currentListeningIndex, setCurrentListeningIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState({});
  const [userAnswers, setUserAnswers] = useState({});
  const [playingAudio, setPlayingAudio] = useState(false);
  const [scores, setScores] = useState({}); // Track scores for each practice: {practiceIndex: {total: X, correct: Y}}
  const [exerciseResults, setExerciseResults] = useState({}); // Track which exercises are correct: {'practiceIndex-exIndex': true/false}
  const [completed, setCompleted] = useState(false); // Track if all practices are completed
  const [finalScore, setFinalScore] = useState(null); // Final score summary
  const audioTimeoutRef = useRef(null);

  if (!lesson.listenings || lesson.listenings.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.noContent}>No listening practices available for this lesson.</Text>
      </View>
    );
  }

  const currentListening = lesson.listenings[currentListeningIndex];
  const isLastListening = currentListeningIndex === lesson.listenings.length - 1;

  const handlePlayAudio = () => {
    if (currentListening.script) {
      // Clear any existing timeout
      if (audioTimeoutRef.current) {
        clearTimeout(audioTimeoutRef.current);
        audioTimeoutRef.current = null;
      }
      
      // Stop any ongoing speech first
      try {
        Speech.stop();
      } catch (error) {
        // Ignore errors
      }
      
      // Reset state immediately to ensure clean start
      setPlayingAudio(false);
      
      // Small delay to ensure previous speech is stopped, then start
      setTimeout(() => {
        setPlayingAudio(true);
        
        const resetPlayingState = () => {
          setPlayingAudio(false);
          if (audioTimeoutRef.current) {
            clearTimeout(audioTimeoutRef.current);
            audioTimeoutRef.current = null;
          }
        };
        
        Speech.speak(currentListening.script, {
          language: 'fr',
          pitch: 1.0,
          rate: 0.9,
          onStart: () => {
            setPlayingAudio(true);
          },
          onDone: () => {
            resetPlayingState();
          },
          onStopped: () => {
            resetPlayingState();
          },
          onError: () => {
            resetPlayingState();
          },
        });
        
        // Fallback: Reset state after estimated duration
        // At rate 0.9, estimate ~80ms per character (more conservative)
        const chars = currentListening.script.length;
        const estimatedDuration = Math.max(chars * 80, 2000); // At least 2 seconds minimum
        audioTimeoutRef.current = setTimeout(() => {
          // Force reset after estimated time - ensures button resets even if callbacks fail
          setPlayingAudio(false);
          audioTimeoutRef.current = null;
        }, estimatedDuration + 500); // Add 500ms buffer only
      }, 150); // Small delay to ensure clean start
    }
  };

  // Stop any ongoing speech and reset state when switching practices
  useEffect(() => {
    (async () => {
      try {
        await Speech.stop();
      } catch (_) {}
      setPlayingAudio(false);
      if (audioTimeoutRef.current) {
        clearTimeout(audioTimeoutRef.current);
        audioTimeoutRef.current = null;
      }
    })();
  }, [currentListeningIndex]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      try { Speech.stop(); } catch (_) {}
      if (audioTimeoutRef.current) {
        clearTimeout(audioTimeoutRef.current);
      }
    };
  }, []);

  const toggleTranslation = (index) => {
    setShowTranslation({
      ...showTranslation,
      [index]: !showTranslation[index]
    });
  };

  const handleNext = () => {
    try { Speech.stop(); } catch (_) {}
    if (isLastListening) {
      // Calculate total score across all practices
      let totalCorrect = 0;
      let totalQuestions = 0;
      Object.values(scores).forEach(score => {
        totalCorrect += score.correct || 0;
        totalQuestions += score.total || 0;
      });
      
      const percentage = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
      
      setFinalScore({
        correct: totalCorrect,
        total: totalQuestions,
        percentage: percentage
      });
      setCompleted(true);
    } else {
      // Initialize score for next practice if not exists
      const nextIndex = currentListeningIndex + 1;
      const nextListening = lesson.listenings[nextIndex];
      if (nextListening) {
        const nextExercises = generateExercises(nextListening, nextIndex);
        if (!scores[nextIndex]) {
          setScores({
            ...scores,
            [nextIndex]: { total: nextExercises.length, correct: 0 }
          });
        }
      }
      
      setCurrentListeningIndex(nextIndex);
      setShowTranslation({});
      setPlayingAudio(false);
    }
  };

  const handlePrevious = () => {
    try { Speech.stop(); } catch (_) {}
    if (currentListeningIndex > 0) {
      setCurrentListeningIndex(currentListeningIndex - 1);
      setShowTranslation({});
      setPlayingAudio(false);
    }
  };

  // Translation helper functions
  const translateToFrench = (englishText) => {
    const translations = {
      'After listening, what is this dialogue mainly about?': {
        french: 'Après avoir écouté, de quoi parle principalement ce dialogue?',
        english: 'After listening, what is this dialogue mainly about?'
      },
      'True or False: This dialogue mentions': {
        french: 'Vrai ou Faux: Ce dialogue mentionne',
        english: 'True or False: This dialogue mentions'
      },
      'What are the people doing in this dialogue?': {
        french: 'Que font les personnes dans ce dialogue?',
        english: 'What are the people doing in this dialogue?'
      },
      'What is the dialogue about?': {
        french: 'De quoi parle ce dialogue?',
        english: 'What is the dialogue about?'
      },
      'What topic is discussed?': {
        french: 'Quel sujet est discuté?',
        english: 'What topic is discussed?'
      },
      'What number(s) are mentioned in the dialogue?': {
        french: 'Quel(s) nombre(s) sont mentionnés dans le dialogue?',
        english: 'What number(s) are mentioned in the dialogue?'
      },
      'What is the main topic of this dialogue? (one or two words)': {
        french: 'Quel est le sujet principal de ce dialogue? (un ou deux mots)',
        english: 'What is the main topic of this dialogue? (one or two words)'
      }
    };
    return translations[englishText] || { french: englishText, english: englishText };
  };

  const translateOption = (englishOption) => {
    const optionTranslations = {
      'greetings and introductions': { french: 'salutations et présentations', english: 'greetings and introductions' },
      'A shopping conversation': { french: 'Une conversation d\'achat', english: 'A shopping conversation' },
      'A weather discussion': { french: 'Une discussion sur la météo', english: 'A weather discussion' },
      'A medical appointment': { french: 'Un rendez-vous médical', english: 'A medical appointment' },
      'True': { french: 'Vrai', english: 'True' },
      'False': { french: 'Faux', english: 'False' },
      'Greeting and introducing themselves': { french: 'Se saluer et se présenter', english: 'Greeting and introducing themselves' },
      'Ordering food': { french: 'Commander de la nourriture', english: 'Ordering food' },
      'Asking for directions': { french: 'Demander son chemin', english: 'Asking for directions' },
      'Shopping': { french: 'Faire du shopping', english: 'Shopping' },
      'Telling time': { french: 'Dire l\'heure', english: 'Telling time' },
      'Greeting someone': { french: 'Saluer quelqu\'un', english: 'Greeting someone' },
      'Introducing': { french: 'Se présenter', english: 'Introducing' },
      'Family members': { french: 'Les membres de la famille', english: 'Family members' },
      'Food preferences': { french: 'Les préférences alimentaires', english: 'Food preferences' },
      'Travel plans': { french: 'Les plans de voyage', english: 'Travel plans' },
      'Weather': { french: 'La météo', english: 'Weather' },
      'No numbers': { french: 'Aucun nombre', english: 'No numbers' },
      'Only zero': { french: 'Seulement zéro', english: 'Only zero' },
      'Only ten': { french: 'Seulement dix', english: 'Only ten' },
      'Several numbers': { french: 'Plusieurs nombres', english: 'Several numbers' }
    };
    return optionTranslations[englishOption] || { french: englishOption, english: englishOption };
  };

  const translateTopic = (topic) => {
    const topicTranslations = {
      'greetings and introductions': { french: 'salutations et présentations', english: 'greetings and introductions' },
      'numbers and quantities': { french: 'nombres et quantités', english: 'numbers and quantities' },
      'days and dates': { french: 'jours et dates', english: 'days and dates' },
      'family': { french: 'la famille', english: 'family' },
      'food and drinks': { french: 'nourriture et boissons', english: 'food and drinks' },
      'colors': { french: 'couleurs', english: 'colors' },
      'countries and nationalities': { french: 'pays et nationalités', english: 'countries and nationalities' },
      'time': { french: 'l\'heure', english: 'time' },
      'conversation': { french: 'une conversation', english: 'conversation' }
    };
    return topicTranslations[topic] || { french: topic, english: topic };
  };

  // Generate exercises based on the listening script
  const generateExercises = (listening, index) => {
    const exercises = [];
    const lowerTranslation = listening.translation.toLowerCase();
    
    // Exercise 1: Multiple choice - comprehension question about topic
    const topic = getTopic(listening.translation);
    const topicTranslated = translateTopic(topic);
    const question1 = translateToFrench('After listening, what is this dialogue mainly about?');
    
    exercises.push({
      type: 'multiple_choice',
      question: question1.french,
      questionEnglish: question1.english,
      options: [
        { french: topicTranslated.french, english: topicTranslated.english },
        translateOption('A shopping conversation'),
        translateOption('A weather discussion'),
        translateOption('A medical appointment')
      ],
      correctAnswer: 0,
      explanation: `Correct! This dialogue is about ${topic}.`
    });

    // Exercise 2: True/False about specific content
    const keyPhrases = getKeyPhrases(lowerTranslation);
    if (keyPhrases.length > 0) {
      const phraseTranslation = translateKeyPhrase(keyPhrases[0]);
      const question2 = translateToFrench('True or False: This dialogue mentions');
      
      exercises.push({
        type: 'fill_in_blank',
        question: `${question2.french} "${phraseTranslation.french}"`,
        questionEnglish: `${question2.english} "${phraseTranslation.english}"`,
        options: [translateOption('True'), translateOption('False')],
        correctAnswer: 0,
        explanation: `Correct! The dialogue does mention "${keyPhrases[0]}".`
      });
    }

    // Exercise 3: Multiple choice about details
    const detailQuestion = getDetailQuestion(listening.translation);
    if (detailQuestion) {
      const questionTranslated = detailQuestion.questionFrench 
        ? { french: detailQuestion.questionFrench, english: detailQuestion.question }
        : translateToFrench(detailQuestion.question);
      
      // Check if options already have french/english structure
      const optionsTranslated = detailQuestion.options[0] && typeof detailQuestion.options[0] === 'object' && detailQuestion.options[0].french
        ? detailQuestion.options
        : detailQuestion.options.map(opt => translateOption(opt));
      
      exercises.push({
        type: 'multiple_choice',
        question: questionTranslated.french,
        questionEnglish: questionTranslated.english,
        options: optionsTranslated,
        correctAnswer: detailQuestion.correctAnswer,
        explanation: detailQuestion.explanation
      });
    } else {
      // Fallback: topic identification
      const question3 = translateToFrench('What is the main topic of this dialogue? (one or two words)');
      
      exercises.push({
        type: 'translation',
        question: question3.french,
        questionEnglish: question3.english,
        expectedAnswer: getMainTopic(listening.translation),
        explanation: `The dialogue is about ${getMainTopic(listening.translation)}`
      });
    }

    return exercises;
  };

  const translateKeyPhrase = (phrase) => {
    const phraseTranslations = {
      'greetings': { french: 'salutations', english: 'greetings' },
      'introductions': { french: 'présentations', english: 'introductions' },
      'asking about someone': { french: 'demander des nouvelles de quelqu\'un', english: 'asking about someone' },
      'being polite': { french: 'être poli', english: 'being polite' },
      'family members': { french: 'membres de la famille', english: 'family members' },
      'objects': { french: 'objets', english: 'objects' },
      'food and drinks': { french: 'nourriture et boissons', english: 'food and drinks' }
    };
    return phraseTranslations[phrase] || { french: phrase, english: phrase };
  };

  const getKeyPhrases = (translation) => {
    const phrases = [];
    if (translation.includes('hello') || translation.includes('bonjour')) phrases.push('greetings');
    if (translation.includes('name')) phrases.push('introductions');
    if (translation.includes('how are you') || translation.includes('comment')) phrases.push('asking about someone');
    if (translation.includes('thank you') || translation.includes('merci')) phrases.push('being polite');
    if (translation.includes('family')) phrases.push('family members');
    if (translation.includes('book') || translation.includes('pens')) phrases.push('objects');
    if (translation.includes('coffee') || translation.includes('eat')) phrases.push('food and drinks');
    return phrases;
  };

  const getDetailQuestion = (translation) => {
    const lower = translation.toLowerCase();
    
    // Question about greetings
    if (lower.includes('hello') && lower.includes('name')) {
      return {
        question: 'What are the people doing in this dialogue?',
        options: ['Greeting and introducing themselves', 'Ordering food', 'Asking for directions', 'Shopping'],
        correctAnswer: 0,
        explanation: 'They are greeting each other and introducing themselves.'
      };
    }
    
    // Question about numbers
    if (lower.includes('number') || lower.includes('many') || lower.match(/\d+/)) {
      const numbers = translation.match(/\d+/g) || [];
      if (numbers.length > 0) {
        const numbersText = numbers.join(' et ');
        return {
          question: `What number(s) are mentioned in the dialogue?`,
          questionFrench: `Quel(s) nombre(s) sont mentionnés dans le dialogue?`,
          options: [
            { french: numbersText || 'Plusieurs nombres', english: numbers.join(' and ') || 'Several numbers' },
            { french: 'Aucun nombre', english: 'No numbers' },
            { french: 'Seulement zéro', english: 'Only zero' },
            { french: 'Seulement dix', english: 'Only ten' }
          ],
          correctAnswer: 0,
          explanation: `The dialogue mentions the number(s): ${numbers.join(', ')}.`
        };
      }
    }
    
    // Question about time
    if (lower.includes('time') || lower.includes('hour') || lower.includes('clock')) {
      return {
        question: 'What is the dialogue about?',
        options: ['Telling time', 'Greeting someone', 'Shopping', 'Introducing'],
        correctAnswer: 0,
        explanation: 'The dialogue is about telling time.'
      };
    }
    
    // Question about family
    if (lower.includes('family') || lower.includes('brother') || lower.includes('sister')) {
      return {
        question: 'What topic is discussed?',
        options: ['Family members', 'Food preferences', 'Travel plans', 'Weather'],
        correctAnswer: 0,
        explanation: 'The dialogue discusses family members.'
      };
    }
    
    return null;
  };

  const getTopic = (translation) => {
    const lower = translation.toLowerCase();
    if (lower.includes('hello') || lower.includes('greeting') || lower.includes('name')) {
      return 'greetings and introductions';
    }
    if (lower.includes('number') || lower.includes('have') || lower.includes('many')) {
      return 'numbers and quantities';
    }
    if (lower.includes('day') || lower.includes('month') || lower.includes('season')) {
      return 'days and dates';
    }
    if (lower.includes('family') || lower.includes('brother') || lower.includes('sister')) {
      return 'family';
    }
    if (lower.includes('food') || lower.includes('eat') || lower.includes('coffee')) {
      return 'food and drinks';
    }
    if (lower.includes('color') || lower.includes('red') || lower.includes('blue')) {
      return 'colors';
    }
    if (lower.includes('country') || lower.includes('from') || lower.includes('nationality')) {
      return 'countries and nationalities';
    }
    if (lower.includes('time') || lower.includes('hour') || lower.includes('clock')) {
      return 'time';
    }
    return 'conversation';
  };

  const getMainTopic = (translation) => {
    return getTopic(translation);
  };

  // Generate exercises
  const exercises = generateExercises(currentListening, currentListeningIndex);
  
  // Initialize score for current practice if not exists (using useEffect to avoid infinite loop)
  useEffect(() => {
    if (!scores[currentListeningIndex] && exercises.length > 0) {
      setScores(prev => ({
        ...prev,
        [currentListeningIndex]: { total: exercises.length, correct: 0 }
      }));
    }
  }, [currentListeningIndex, exercises.length]);

  // Show completion/results screen
  if (completed && finalScore) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.completionContainer}>
          <View style={styles.completionMessage}>
            <Text style={styles.completionIcon}>🎓</Text>
            <Text style={styles.completionTitle}>Practice Complete! 🎉</Text>
            
            <View style={styles.scoreBox}>
              <Text style={styles.scoreLabel}>Your Score</Text>
              <Text style={styles.scoreText}>
                {finalScore.correct} / {finalScore.total}
              </Text>
              <Text style={styles.percentageText}>{finalScore.percentage}%</Text>
            </View>
            
            {finalScore.percentage === 100 && (
              <Text style={styles.encouragementText}>Perfect Score! 🌟 You're amazing!</Text>
            )}
            {finalScore.percentage >= 80 && finalScore.percentage < 100 && (
              <Text style={styles.encouragementText}>Excellent work! 🎊 You're doing great!</Text>
            )}
            {finalScore.percentage >= 60 && finalScore.percentage < 80 && (
              <Text style={styles.encouragementText}>Good job! 👍 Keep practicing!</Text>
            )}
            {finalScore.percentage < 60 && (
              <Text style={styles.encouragementText}>Keep practicing! 💪 You'll improve!</Text>
            )}
            
            <TouchableOpacity
              style={styles.backToLessonButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backToLessonText}>Retour à la leçon</Text>
              <Text style={styles.backToLessonTextTranslation}>Back to Lesson</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Progress Indicator */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Practice {currentListeningIndex + 1} of {lesson.listenings.length}
        </Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${((currentListeningIndex + 1) / lesson.listenings.length) * 100}%` }
            ]} 
          />
        </View>
      </View>

      {/* Listening Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎧 Listening Practice</Text>
        <View style={styles.listeningBox}>
          <TouchableOpacity
            style={[styles.listenButton, playingAudio && styles.listenButtonPlaying]}
            onPress={handlePlayAudio}
          >
            <Text style={styles.listenIcon}>🎧</Text>
            <Text style={styles.listenButtonText}>
              {playingAudio ? 'Playing...' : 'Listen to Dialogue'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.translationToggle}
            onPress={() => toggleTranslation(currentListeningIndex)}
          >
            <Text style={styles.translationToggleText}>
              {showTranslation[currentListeningIndex] ? 'Hide' : 'Show'} Translation
            </Text>
          </TouchableOpacity>

          {showTranslation[currentListeningIndex] && currentListening.translation && (
            <View style={styles.translationBox}>
              <Text style={styles.translationLabel}>Translation:</Text>
              <Text style={styles.translationText}>{currentListening.translation}</Text>
            </View>
          )}
        </View>
      </View>

      {/* Exercises Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📝 Exercises</Text>
        {exercises.map((exercise, exIndex) => (
          <View key={exIndex} style={styles.exerciseCard}>
            {/* Question in French with English translation */}
            <Text style={styles.exerciseQuestion}>{exercise.question}</Text>
            {exercise.questionEnglish && (
              <Text style={styles.exerciseQuestionTranslation}>{exercise.questionEnglish}</Text>
            )}
            
            {exercise.type === 'multiple_choice' && (
              <View style={styles.optionsContainer}>
                {exercise.options.map((option, optIndex) => {
                  const isObject = typeof option === 'object' && option !== null && option.french;
                  const answerKey = `${currentListeningIndex}-${exIndex}`;
                  const userAnswer = userAnswers[answerKey];
                  const isSelected = userAnswer === optIndex;
                  const isCorrect = optIndex === exercise.correctAnswer;
                  const isAnswered = userAnswer !== undefined;
                  
                  return (
                    <TouchableOpacity
                      key={optIndex}
                      style={[
                        styles.optionButton,
                        isSelected && !isAnswered && styles.optionButtonSelected,
                        isAnswered && isCorrect && styles.optionButtonCorrect,
                        isAnswered && isSelected && !isCorrect && styles.optionButtonIncorrect
                      ]}
                      onPress={() => {
                        const isAnswerCorrect = optIndex === exercise.correctAnswer;
                        const newAnswers = {
                          ...userAnswers,
                          [answerKey]: optIndex
                        };
                        setUserAnswers(newAnswers);
                        
                        // Track result
                        setExerciseResults({
                          ...exerciseResults,
                          [answerKey]: isAnswerCorrect
                        });
                        
                        // Update score
                        const currentExercises = generateExercises(currentListening, currentListeningIndex);
                        const prevScore = scores[currentListeningIndex] || { total: currentExercises.length, correct: 0 };
                        const newCorrect = isAnswerCorrect ? prevScore.correct + 1 : prevScore.correct;
                        setScores({
                          ...scores,
                          [currentListeningIndex]: { ...prevScore, correct: newCorrect }
                        });
                        
                        // Show celebration or feedback
                        if (isAnswerCorrect) {
                          Alert.alert(
                            'Excellent! 🎉🌟',
                            `${exercise.explanation}\n\nKeep up the great work!`,
                            [{ text: 'Continue' }]
                          );
                        } else {
                          const correctOption = exercise.options[exercise.correctAnswer];
                          const correctText = isObject 
                            ? `${correctOption.french} (${correctOption.english})`
                            : correctOption;
                          Alert.alert(
                            'Incorrect ❌',
                            `${exercise.explanation}\n\nCorrect answer: ${correctText}`,
                            [{ text: 'Continue' }]
                          );
                        }
                      }}
                      disabled={isAnswered}
                    >
                      {isObject ? (
                        <>
                          <Text style={styles.optionText}>{option.french}</Text>
                          <Text style={styles.optionTextTranslation}>{option.english}</Text>
                        </>
                      ) : (
                        <Text style={styles.optionText}>{option}</Text>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}

            {exercise.type === 'fill_in_blank' && (
              <View style={styles.optionsContainer}>
                {exercise.options.map((option, optIndex) => {
                  const isObject = typeof option === 'object' && option !== null && option.french;
                  const answerKey = `${currentListeningIndex}-${exIndex}`;
                  const userAnswer = userAnswers[answerKey];
                  const isSelected = userAnswer === optIndex;
                  const isCorrect = optIndex === exercise.correctAnswer;
                  const isAnswered = userAnswer !== undefined;
                  
                  return (
                    <TouchableOpacity
                      key={optIndex}
                      style={[
                        styles.optionButton,
                        isSelected && !isAnswered && styles.optionButtonSelected,
                        isAnswered && isCorrect && styles.optionButtonCorrect,
                        isAnswered && isSelected && !isCorrect && styles.optionButtonIncorrect
                      ]}
                      onPress={() => {
                        const isAnswerCorrect = optIndex === exercise.correctAnswer;
                        const newAnswers = {
                          ...userAnswers,
                          [answerKey]: optIndex
                        };
                        setUserAnswers(newAnswers);
                        
                        // Track result
                        setExerciseResults({
                          ...exerciseResults,
                          [answerKey]: isAnswerCorrect
                        });
                        
                        // Update score
                        const currentExercises = generateExercises(currentListening, currentListeningIndex);
                        const prevScore = scores[currentListeningIndex] || { total: currentExercises.length, correct: 0 };
                        const newCorrect = isAnswerCorrect ? prevScore.correct + 1 : prevScore.correct;
                        setScores({
                          ...scores,
                          [currentListeningIndex]: { ...prevScore, correct: newCorrect }
                        });
                        
                        // Show celebration or feedback
                        if (isAnswerCorrect) {
                          Alert.alert(
                            'Excellent! 🎉🌟',
                            `${exercise.explanation}\n\nKeep up the great work!`,
                            [{ text: 'Continue' }]
                          );
                        } else {
                          const correctOption = exercise.options[exercise.correctAnswer];
                          const correctText = isObject 
                            ? `${correctOption.french} (${correctOption.english})`
                            : correctOption;
                          Alert.alert(
                            'Incorrect ❌',
                            `${exercise.explanation}\n\nCorrect answer: ${correctText}`,
                            [{ text: 'Continue' }]
                          );
                        }
                      }}
                      disabled={isAnswered}
                    >
                      {isObject ? (
                        <>
                          <Text style={styles.optionText}>{option.french}</Text>
                          <Text style={styles.optionTextTranslation}>{option.english}</Text>
                        </>
                      ) : (
                        <Text style={styles.optionText}>{option}</Text>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}

            {exercise.type === 'translation' && (
              <View style={styles.translationExercise}>
                <Text style={styles.hintText}>Tapez votre réponse:</Text>
                <Text style={styles.hintTextTranslation}>Type your answer:</Text>
                <View style={styles.translationInputContainer}>
                  <TextInput
                    style={[
                      styles.textInput,
                      exerciseResults[`${currentListeningIndex}-${exIndex}`] === false && styles.textInputIncorrect,
                      exerciseResults[`${currentListeningIndex}-${exIndex}`] === true && styles.textInputCorrect
                    ]}
                    placeholder="Entrez le sujet principal"
                    value={userAnswers[`${currentListeningIndex}-${exIndex}`] || ''}
                    onChangeText={(text) => {
                      setUserAnswers({
                        ...userAnswers,
                        [`${currentListeningIndex}-${exIndex}`]: text
                      });
                    }}
                    editable={exerciseResults[`${currentListeningIndex}-${exIndex}`] === undefined}
                  />
                  <TouchableOpacity
                    style={[
                      styles.checkButtonCompact,
                      exerciseResults[`${currentListeningIndex}-${exIndex}`] === true && styles.checkButtonCompactCorrect,
                      exerciseResults[`${currentListeningIndex}-${exIndex}`] === false && styles.checkButtonCompactIncorrect
                    ]}
                    onPress={() => {
                      const answerKey = `${currentListeningIndex}-${exIndex}`;
                      const answer = (userAnswers[answerKey] || '').toLowerCase().trim();
                      if (!answer) {
                        Alert.alert('No Answer', 'Please enter an answer before checking.');
                        return;
                      }
                      
                      const isAnswerCorrect = answer.includes(exercise.expectedAnswer.toLowerCase()) || 
                                             exercise.expectedAnswer.toLowerCase().includes(answer);
                      
                      // Track result
                      setExerciseResults({
                        ...exerciseResults,
                        [answerKey]: isAnswerCorrect
                      });
                      
                      // Update score
                      const currentExercises = generateExercises(currentListening, currentListeningIndex);
                      const prevScore = scores[currentListeningIndex] || { total: currentExercises.length, correct: 0 };
                      const newCorrect = isAnswerCorrect ? prevScore.correct + 1 : prevScore.correct;
                      setScores({
                        ...scores,
                        [currentListeningIndex]: { ...prevScore, correct: newCorrect }
                      });
                      
                      // Show celebration or feedback
                      if (isAnswerCorrect) {
                        Alert.alert(
                          'Excellent! 🎉🌟',
                          `${exercise.explanation}\n\nKeep up the great work!`,
                          [{ text: 'Continue' }]
                        );
                      } else {
                        Alert.alert(
                          'Incorrect ❌',
                          `${exercise.explanation}\n\nCorrect answer: "${exercise.expectedAnswer}"`,
                          [{ text: 'Continue' }]
                        );
                      }
                    }}
                    disabled={exerciseResults[`${currentListeningIndex}-${exIndex}`] !== undefined}
                  >
                    <Text style={styles.checkButtonCompactText}>
                      {exerciseResults[`${currentListeningIndex}-${exIndex}`] === true ? '✓' : 
                       exerciseResults[`${currentListeningIndex}-${exIndex}`] === false ? '✗' : '✓'}
                    </Text>
                  </TouchableOpacity>
                </View>
                {/* Show correct answer if wrong */}
                {exerciseResults[`${currentListeningIndex}-${exIndex}`] === false && (
                  <View style={styles.correctAnswerBox}>
                    <Text style={styles.correctAnswerLabel}>Réponse correcte:</Text>
                    <Text style={styles.correctAnswerLabelTranslation}>Correct answer:</Text>
                    <Text style={styles.correctAnswerText}>{exercise.expectedAnswer}</Text>
                    <Text style={styles.correctAnswerExplanation}>{exercise.explanation}</Text>
                  </View>
                )}
              </View>
            )}
          </View>
        ))}
      </View>

      {/* Navigation Buttons */}
      <View style={styles.navigationContainer}>
        <TouchableOpacity
          style={[styles.navButton, styles.navButtonSecondary, currentListeningIndex === 0 && styles.navButtonDisabled]}
          onPress={handlePrevious}
          disabled={currentListeningIndex === 0}
        >
          <Text style={styles.navButtonSecondaryText}>←</Text>
        </TouchableOpacity>
        
        <View style={styles.navButtonSpacer} />
        
        <TouchableOpacity
          style={[styles.navButton, styles.navButtonPrimary]}
          onPress={handleNext}
        >
          <Text style={styles.navButtonText}>
            {isLastListening ? 'Terminer' : 'Suivant'}
          </Text>
          <Text style={styles.navButtonTextTranslation}>
            {isLastListening ? 'Finish' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  noContent: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 50,
    padding: 20,
  },
  progressContainer: {
    backgroundColor: theme.colors.surface,
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  progressText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: theme.colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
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
  listeningBox: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.warning + '20' : '#FEF3C7',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.warning,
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
  listenButtonPlaying: {
    backgroundColor: theme.colors.primaryLight,
    opacity: 0.8,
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
  translationToggle: {
    alignItems: 'center',
    padding: 10,
    marginBottom: 10,
  },
  translationToggleText: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  translationBox: {
    marginTop: 10,
    padding: 12,
    backgroundColor: theme.colors.translationBox,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.translationBorder,
  },
  translationLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.success,
    marginBottom: 8,
  },
  translationText: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  exerciseCard: {
    backgroundColor: theme.colors.background,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  exerciseQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  exerciseQuestionTranslation: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: 12,
  },
  optionsContainer: {
    marginTop: 8,
  },
  optionButton: {
    backgroundColor: theme.colors.surface,
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: theme.colors.border,
  },
  optionButtonSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '30' : '#EEF2FF',
  },
  optionButtonCorrect: {
    borderColor: theme.colors.success,
    backgroundColor: theme.mode === 'dark' ? theme.colors.success + '30' : '#D1FAE5',
  },
  optionButtonIncorrect: {
    borderColor: theme.colors.error,
    backgroundColor: theme.mode === 'dark' ? theme.colors.error + '30' : '#FEE2E2',
  },
  optionText: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.primary,
    marginBottom: 2,
  },
  optionTextTranslation: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },
  translationExercise: {
    marginTop: 8,
  },
  hintText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 2,
  },
  hintTextTranslation: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  translationInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInput: {
    backgroundColor: theme.colors.inputBackground,
    borderWidth: 1,
    borderColor: theme.colors.inputBorder,
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    flex: 1,
    marginRight: 10,
    color: theme.colors.inputText,
  },
  textInputCorrect: {
    borderColor: theme.colors.success,
    backgroundColor: theme.mode === 'dark' ? theme.colors.success + '30' : '#F0FDF4',
  },
  textInputIncorrect: {
    borderColor: theme.colors.error,
    backgroundColor: theme.mode === 'dark' ? theme.colors.error + '30' : '#FEF2F2',
  },
  correctAnswerBox: {
    marginTop: 12,
    padding: 12,
    backgroundColor: theme.mode === 'dark' ? theme.colors.warning + '20' : '#FEF3C7',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.warning,
  },
  correctAnswerLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.success,
    marginBottom: 2,
  },
  correctAnswerLabelTranslation: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  correctAnswerText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  correctAnswerExplanation: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },
  checkButtonCompact: {
    backgroundColor: theme.colors.primary,
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  checkButtonCompactText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  checkButtonCompactCorrect: {
    backgroundColor: theme.colors.success,
  },
  checkButtonCompactIncorrect: {
    backgroundColor: theme.colors.error,
  },
  navigationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 30,
    marginTop: 10,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  navButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    minHeight: 50,
  },
  navButtonPrimary: {
    backgroundColor: theme.colors.primary,
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    elevation: 2,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  navButtonSecondary: {
    backgroundColor: theme.colors.surface,
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  navButtonSpacer: {
    width: 12,
  },
  navButtonDisabled: {
    backgroundColor: theme.colors.surface,
    opacity: 0.5,
  },
  navButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  navButtonTextTranslation: {
    color: '#fff',
    fontSize: 12,
    fontStyle: 'italic',
    opacity: 0.9,
  },
  navButtonSecondaryText: {
    color: theme.colors.textSecondary,
    fontSize: 20,
    fontWeight: '600',
  },
  completionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    minHeight: '100%',
  },
  completionMessage: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    width: '100%',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: theme.mode === 'dark' ? 0.3 : 0.1,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  completionIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  completionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 30,
    textAlign: 'center',
  },
  scoreBox: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '20' : '#F0F9FF',
    borderRadius: 15,
    padding: 25,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  scoreLabel: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    marginBottom: 10,
  },
  scoreText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 5,
  },
  percentageText: {
    fontSize: 24,
    fontWeight: '600',
    color: theme.colors.success,
  },
  encouragementText: {
    fontSize: 18,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: '500',
  },
  backToLessonButton: {
    backgroundColor: theme.colors.primary,
    padding: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    elevation: 2,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  backToLessonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 2,
  },
  backToLessonTextTranslation: {
    color: '#fff',
    fontSize: 14,
    fontStyle: 'italic',
    opacity: 0.9,
  },
});

