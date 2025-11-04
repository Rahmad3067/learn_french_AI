import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

// Simulated AI responses based on context
const getAIResponse = (userMessage, lessonContext) => {
  const message = userMessage.toLowerCase();
  
  // Basic AI responses
  if (message.includes('hello') || message.includes('hi') || message.includes('bonjour')) {
    return "Bonjour! Je suis votre assistant AI pour apprendre le français. Comment puis-je vous aider aujourd'hui? (Hello! I'm your AI assistant for learning French. How can I help you today?)";
  }
  
  if (message.includes('explain') || message.includes('what is') || message.includes('meaning')) {
    return "I'd be happy to explain! Could you be more specific about which topic or word you'd like me to explain? Feel free to ask about any French grammar, vocabulary, or phrase.";
  }
  
  if (message.includes('help') || message.includes('practice')) {
    return "I can help you practice French! Here are some things I can do:\n\n• Explain grammar rules\n• Help with pronunciation\n• Provide example sentences\n• Answer questions about vocabulary\n• Give you practice exercises\n\nWhat would you like to work on?";
  }
  
  if (message.includes('merci') || message.includes('thanks') || message.includes('thank')) {
    return "De rien! (You're welcome!) I'm here to help you learn French. Feel free to ask me anything!";
  }
  
  // Context-aware responses based on lesson
  if (lessonContext) {
    if (message.includes('conjugate') || message.includes('verb')) {
      return `Based on the current lesson (${lessonContext.title}), I can help you with verb conjugation. Would you like me to explain the present tense, past tense (passé composé), or another tense?`;
    }
    
    if (message.includes('vocabulary') || message.includes('words')) {
      return `For this lesson on ${lessonContext.title}, we're learning vocabulary related to ${lessonContext.topics.join(', ')}. Would you like me to explain any specific word or give you example sentences?`;
    }
  }
  
  // Default response
  return "That's interesting! Could you rephrase your question? I can help with:\n\n✓ Grammar explanations\n✓ Vocabulary meanings\n✓ Pronunciation tips\n✓ Practice sentences\n✓ Answering questions about French\n\nHow would you like me to assist?";
};

export default function AIChatScreen({ route }) {
  const { theme } = useTheme();
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Bonjour! I'm your French AI assistant. I can help you with grammar, vocabulary, pronunciation, and practice exercises. How can I assist you today?",
      isAI: true
    }
  ]);
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef();
  const styles = createStyles(theme);

  const lessonContext = route.params?.lesson;

  const handleSend = () => {
    if (inputText.trim() === '') return;

    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      isAI: false
    };

    const aiResponse = {
      id: messages.length + 2,
      text: getAIResponse(inputText, lessonContext),
      isAI: true
    };

    setMessages([...messages, userMessage, aiResponse]);
    setInputText('');

    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
      >
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageContainer,
              message.isAI ? styles.aiMessage : styles.userMessage
            ]}
          >
            <Text style={styles.messageText}>{message.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Ask me anything about French..."
          multiline
          placeholderTextColor={theme.colors.textTertiary}
        />
        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSend}
        >
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 20,
  },
  messageContainer: {
    maxWidth: '80%',
    padding: 15,
    borderRadius: 20,
    marginBottom: 10,
  },
  aiMessage: {
    backgroundColor: theme.colors.surface,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 5,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  userMessage: {
    backgroundColor: theme.colors.primary,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 5,
  },
  messageText: {
    fontSize: 16,
    color: theme.colors.text,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  input: {
    flex: 1,
    backgroundColor: theme.colors.inputBackground,
    padding: 12,
    borderRadius: 20,
    fontSize: 16,
    maxHeight: 100,
    marginRight: 10,
    color: theme.colors.inputText,
    borderWidth: 1,
    borderColor: theme.colors.inputBorder,
  },
  sendButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    justifyContent: 'center',
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});


