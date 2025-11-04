import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';
import { useTheme } from '../contexts/ThemeContext';

export default function ExerciseScreen({ route, navigation }) {
  const { theme } = useTheme();
  const { exercises } = route.params;
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const styles = createStyles(theme);

  const currentExercise = exercises[currentExerciseIndex];
  const isLastExercise = currentExerciseIndex === exercises.length - 1;

  const handlePlayPrompt = () => {
    if (currentExercise?.promptAudio) {
      Speech.speak(currentExercise.promptAudio, { language: 'fr', rate: 0.95 });
    }
  };

  const handleAnswer = (answer) => {
    const isCorrect = checkAnswer(currentExercise, answer);
    
    setUserAnswers({
      ...userAnswers,
      [currentExerciseIndex]: answer
    });

    if (isCorrect) {
      setScore(score + 1);
      setShowCelebration(true);
      Alert.alert(
        'Excellent! 🎉🌟',
        `${currentExercise.explanation}\n\nKeep up the great work!`,
        [{ text: 'Continue' }]
      );
      // Hide celebration after 2 seconds
      setTimeout(() => setShowCelebration(false), 2000);
    } else {
      let correctAnswerText = '';
      if (currentExercise.type === 'multiple_choice' || currentExercise.type === 'fill_in_blank') {
        const correctOption = currentExercise.options[currentExercise.correctAnswer];
        correctAnswerText = typeof correctOption === 'object' 
          ? `Correct answer: ${correctOption.french || correctOption.english}` 
          : `Correct answer: ${correctOption}`;
      } else if (currentExercise.type === 'translation') {
        correctAnswerText = `Correct answer: ${currentExercise.expectedAnswer}`;
      }
      
      Alert.alert(
        'Incorrect ❌', 
        `${currentExercise.explanation}\n\n${correctAnswerText}`, 
        [{ text: 'Continue' }]
      );
    }

    setShowExplanation(true);
  };

  const checkAnswer = (exercise, answer) => {
    switch (exercise.type) {
      case 'multiple_choice':
        return answer === exercise.correctAnswer;
      case 'fill_in_blank':
        return answer === exercise.correctAnswer;
      case 'translation':
        return answer.toLowerCase().trim() === exercise.expectedAnswer.toLowerCase();
      default:
        return false;
    }
  };

  const handleCheckTranslation = () => {
    const userAnswer = userAnswers[currentExerciseIndex] || '';
    if (!userAnswer.trim()) {
      Alert.alert('No Answer', 'Please enter an answer before checking.');
      return;
    }
    handleAnswer(userAnswer);
  };

  const handleNext = () => {
    if (isLastExercise) {
      completeExercise();
    } else {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setShowExplanation(false);
      setShowCelebration(false);
    }
  };

  const completeExercise = async () => {
    const calculatedFinalScore = score + (userAnswers[currentExerciseIndex] !== undefined && 
                      checkAnswer(currentExercise, userAnswers[currentExerciseIndex]) ? 1 : 0);
    
    setFinalScore(calculatedFinalScore);
    
    const percentage = Math.round((calculatedFinalScore / exercises.length) * 100);
    
    // Save progress to AsyncStorage
    try {
      const progressKey = `progress_${route.params.lesson.id}`;
      await AsyncStorage.setItem(progressKey, JSON.stringify({
        completed: true,
        score: calculatedFinalScore,
        total: exercises.length,
        percentage: percentage,
        date: new Date().toISOString()
      }));
    } catch (error) {
      console.log('Error saving progress:', error);
    }

    setCompleted(true);
  };

  const renderExercise = () => {
    if (completed) {
      const percentage = Math.round((finalScore / exercises.length) * 100);
      return (
        <View style={styles.exerciseContainer}>
          <View style={styles.completionMessage}>
            <Text style={styles.completionIcon}>🎓</Text>
            <Text style={styles.completionTitle}>Exercise Complete!</Text>
            <Text style={styles.completionScore}>
              You got {finalScore} out of {exercises.length} correct
            </Text>
            <Text style={styles.completionPercentage}>{percentage}%</Text>
            <TouchableOpacity
              style={styles.backToLessonButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backToLessonText}>Back to Lesson</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    switch (currentExercise.type) {
      case 'multiple_choice':
        return (
          <View style={styles.exerciseContainer}>
            {currentExercise.promptAudio && (
              <TouchableOpacity style={styles.audioPromptButton} onPress={handlePlayPrompt}>
                <Text style={styles.audioPromptIcon}>🎧</Text>
                <Text style={styles.audioPromptText}>Play audio prompt</Text>
              </TouchableOpacity>
            )}
            <Text style={styles.question}>{currentExercise.question}</Text>
            {currentExercise.options.map((option, index) => {
              const isObject = typeof option === 'object' && option !== null && option.french;
              const optionText = isObject ? option.english : option;
              const isSelected = userAnswers[currentExerciseIndex] === index;
              const isCorrect = currentExercise.correctAnswer === index;
              
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.option,
                    isSelected && styles.selectedOption,
                    showExplanation && isCorrect && styles.correctOption,
                    showExplanation && isSelected && !isCorrect && styles.incorrectOption
                  ]}
                  onPress={() => !showExplanation && handleAnswer(index)}
                  disabled={showExplanation}
                >
                  {isObject ? (
                    <>
                      <Text style={styles.optionFrenchText}>{option.french}</Text>
                      <Text style={styles.optionEnglishText}>{option.english}</Text>
                    </>
                  ) : (
                    <Text style={styles.optionText}>{optionText}</Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        );

      case 'fill_in_blank':
        return (
          <View style={styles.exerciseContainer}>
            {currentExercise.promptAudio && (
              <TouchableOpacity style={styles.audioPromptButton} onPress={handlePlayPrompt}>
                <Text style={styles.audioPromptIcon}>🎧</Text>
                <Text style={styles.audioPromptText}>Play audio prompt</Text>
              </TouchableOpacity>
            )}
            <Text style={styles.question}>{currentExercise.question}</Text>
            <View style={styles.optionsContainer}>
              {currentExercise.options.map((option, index) => {
                const isObject = typeof option === 'object' && option !== null && option.french;
                const optionText = isObject ? option.english : option;
                const isSelected = userAnswers[currentExerciseIndex] === index;
                const isCorrect = currentExercise.correctAnswer === index;
                
                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.optionButton,
                      isSelected && styles.selectedOption,
                      showExplanation && isCorrect && styles.correctOption,
                      showExplanation && isSelected && !isCorrect && styles.incorrectOption
                    ]}
                    onPress={() => !showExplanation && handleAnswer(index)}
                    disabled={showExplanation}
                  >
                    {isObject ? (
                      <>
                        <Text style={styles.optionFrenchText}>{option.french}</Text>
                        <Text style={styles.optionEnglishText}>{option.english}</Text>
                      </>
                    ) : (
                      <Text style={styles.optionButtonText}>{optionText}</Text>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        );

      case 'translation':
        return (
          <View style={styles.exerciseContainer}>
            {currentExercise.promptAudio && (
              <TouchableOpacity style={styles.audioPromptButton} onPress={handlePlayPrompt}>
                <Text style={styles.audioPromptIcon}>🎧</Text>
                <Text style={styles.audioPromptText}>Play audio prompt</Text>
              </TouchableOpacity>
            )}
            <Text style={styles.question}>{currentExercise.question}</Text>
            <TextInput
              style={[
                styles.textInput,
                showExplanation && checkAnswer(currentExercise, userAnswers[currentExerciseIndex]) && styles.textInputCorrect,
                showExplanation && !checkAnswer(currentExercise, userAnswers[currentExerciseIndex]) && styles.textInputIncorrect
              ]}
              placeholder="Type your answer..."
              onChangeText={(text) => {
                if (!showExplanation) {
                  setUserAnswers({ ...userAnswers, [currentExerciseIndex]: text });
                }
              }}
              value={userAnswers[currentExerciseIndex] || ''}
              editable={!showExplanation}
            />
            {!showExplanation && (
              <TouchableOpacity
                style={styles.submitButton}
                onPress={handleCheckTranslation}
              >
                <Text style={styles.submitButtonText}>Check Answer</Text>
              </TouchableOpacity>
            )}
            {showExplanation && (
              <>
                {checkAnswer(currentExercise, userAnswers[currentExerciseIndex]) ? (
                  <View style={styles.feedbackBoxCorrect}>
                    <Text style={styles.feedbackTitle}>✓ Correct!</Text>
                    <Text style={styles.feedbackText}>{currentExercise.explanation}</Text>
                  </View>
                ) : (
                  <View style={styles.feedbackBoxIncorrect}>
                    <Text style={styles.feedbackTitle}>✗ Incorrect</Text>
                    <Text style={styles.feedbackText}>Correct answer: {currentExercise.expectedAnswer}</Text>
                    <Text style={styles.feedbackExplanation}>{currentExercise.explanation}</Text>
                  </View>
                )}
                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleNext}
                >
                  <Text style={styles.submitButtonText}>
                    {isLastExercise ? 'Finish' : 'Next'}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        );

      default:
        return (
          <View style={styles.exerciseContainer}>
            <View style={styles.noSupportMessage}>
              <Text style={styles.noSupportIcon}>🎓</Text>
              <Text style={styles.noSupportText}>Congratulations! 🎉</Text>
              <Text style={styles.noSupportSubtext}>You've completed all available exercises for this lesson.</Text>
              <Text style={styles.noSupportSubtext}>Great job practicing your French!</Text>
            </View>
          </View>
        );
    }
  };

  // Create next button for non-translation exercises, or for default/unsupported types
  var nextButton = null;
  if (!completed && currentExercise.type !== 'translation') {
    // For unsupported types, don't require explanation to be shown
    const shouldDisable = currentExercise.type === 'matching' ? false : !showExplanation;
    nextButton = (
      <TouchableOpacity
        style={styles.nextButton}
        onPress={handleNext}
        disabled={shouldDisable}
      >
        <Text style={styles.nextButtonText}>
          {isLastExercise ? 'Finish' : 'Next →'}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      {showCelebration && (
        <View style={styles.celebrationOverlay}>
          <Text style={styles.celebrationEmoji}>🎉</Text>
          <Text style={styles.celebrationText}>Excellent!</Text>
        </View>
      )}
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${((currentExerciseIndex + 1) / exercises.length) * 100}%` }]} />
      </View>

      <Text style={styles.progressText}>
        Question {currentExerciseIndex + 1} of {exercises.length}
      </Text>

      <ScrollView style={styles.content}>
        {renderExercise()}
      </ScrollView>

      {nextButton}
    </View>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  progressBar: {
    height: 4,
    backgroundColor: theme.colors.border,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
  },
  progressText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    padding: 15,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  exerciseContainer: {
    padding: 20,
  },
  audioSection: {
    marginBottom: 20,
  },
  audioPromptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '30' : '#EEF2FF',
    borderColor: theme.colors.primary,
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  audioPromptIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  audioPromptText: {
    fontSize: 14,
    color: theme.colors.text,
    fontWeight: '600',
  },
  frenchTranscriptBox: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '20' : '#F0F9FF',
    borderColor: theme.colors.primary,
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
    marginTop: 8,
  },
  frenchText: {
    fontSize: 20,
    color: theme.colors.primary,
    fontWeight: '600',
    marginBottom: 8,
    lineHeight: 28,
  },
  translationText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  question: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 30,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  option: {
    backgroundColor: theme.colors.surface,
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: theme.colors.border,
  },
  selectedOption: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '30' : '#EEF2FF',
  },
  correctOption: {
    borderColor: theme.colors.success,
    backgroundColor: theme.mode === 'dark' ? theme.colors.success + '30' : '#D1FAE5',
  },
  incorrectOption: {
    borderColor: theme.colors.error,
    backgroundColor: theme.mode === 'dark' ? theme.colors.error + '30' : '#FEE2E2',
  },
  optionText: {
    fontSize: 16,
    color: theme.colors.text,
  },
  optionFrenchText: {
    fontSize: 18,
    color: theme.colors.primary,
    fontWeight: '600',
    marginBottom: 4,
  },
  optionEnglishText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },
  optionButton: {
    backgroundColor: theme.colors.surface,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: theme.colors.border,
    minWidth: '48%',
  },
  optionButtonText: {
    fontSize: 16,
    color: theme.colors.text,
  },
  textInput: {
    backgroundColor: theme.colors.surface,
    padding: 18,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 2,
    borderColor: theme.colors.border,
    marginBottom: 20,
    color: theme.colors.text,
  },
  textInputCorrect: {
    borderColor: theme.colors.success,
    backgroundColor: theme.mode === 'dark' ? theme.colors.success + '30' : '#F0FDF4',
  },
  textInputIncorrect: {
    borderColor: theme.colors.error,
    backgroundColor: theme.mode === 'dark' ? theme.colors.error + '30' : '#FEF2F2',
  },
  nextButton: {
    backgroundColor: theme.colors.primary,
    padding: 18,
    margin: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  completionMessage: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  completionIcon: {
    fontSize: 100,
    marginBottom: 20,
  },
  completionTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 20,
    textAlign: 'center',
  },
  completionScore: {
    fontSize: 20,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '600',
  },
  completionPercentage: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.colors.success,
    marginBottom: 40,
  },
  backToLessonButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginTop: 20,
  },
  backToLessonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  noSupportMessage: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  noSupportIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  noSupportText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 15,
    textAlign: 'center',
  },
  noSupportSubtext: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 10,
  },
  celebrationOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  celebrationEmoji: {
    fontSize: 100,
    marginBottom: 20,
  },
  celebrationText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  feedbackBoxCorrect: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.success + '30' : '#D1FAE5',
    borderColor: theme.colors.success,
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  feedbackBoxIncorrect: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.error + '30' : '#FEE2E2',
    borderColor: theme.colors.error,
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  feedbackTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: theme.colors.text,
  },
  feedbackText: {
    fontSize: 16,
    color: theme.colors.text,
    marginBottom: 4,
  },
  feedbackExplanation: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },
});

