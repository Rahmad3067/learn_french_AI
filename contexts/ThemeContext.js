import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const lightTheme = {
  mode: 'light',
  colors: {
    // Backgrounds
    background: '#F9FAFB',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    
    // Text
    text: '#1F2937',
    textSecondary: '#6B7280',
    textTertiary: '#9CA3AF',
    
    // Primary
    primary: '#4F46E5',
    primaryLight: '#6366F1',
    primaryDark: '#4338CA',
    
    // Accents
    success: '#10B981',
    successLight: '#34D399',
    successDark: '#059669',
    error: '#EF4444',
    errorLight: '#F87171',
    errorDark: '#DC2626',
    warning: '#F59E0B',
    warningLight: '#FBBF24',
    warningDark: '#D97706',
    
    // Borders & Dividers
    border: '#E5E7EB',
    divider: '#E5E7EB',
    
    // Interactive
    button: '#4F46E5',
    buttonText: '#FFFFFF',
    buttonDisabled: '#9CA3AF',
    
    // Inputs
    inputBackground: '#FFFFFF',
    inputBorder: '#E5E7EB',
    inputText: '#1F2937',
    
    // Reading/Learning specific
    readingBox: '#F0FDF4',
    readingBorder: '#86EFAC',
    translationBox: '#FFFFFF',
    translationBorder: '#E5E7EB',
    highlightSentence: '#FEF3C7',
  },
};

export const darkTheme = {
  mode: 'dark',
  colors: {
    // Backgrounds
    background: '#111827',
    surface: '#1F2937',
    card: '#374151',
    
    // Text
    text: '#F9FAFB',
    textSecondary: '#D1D5DB',
    textTertiary: '#9CA3AF',
    
    // Primary
    primary: '#6366F1',
    primaryLight: '#818CF8',
    primaryDark: '#4F46E5',
    
    // Accents
    success: '#34D399',
    successLight: '#6EE7B7',
    successDark: '#10B981',
    error: '#F87171',
    errorLight: '#FCA5A5',
    errorDark: '#EF4444',
    warning: '#FBBF24',
    warningLight: '#FCD34D',
    warningDark: '#F59E0B',
    
    // Borders & Dividers
    border: '#374151',
    divider: '#4B5563',
    
    // Interactive
    button: '#6366F1',
    buttonText: '#FFFFFF',
    buttonDisabled: '#6B7280',
    
    // Inputs
    inputBackground: '#374151',
    inputBorder: '#4B5563',
    inputText: '#F9FAFB',
    
    // Reading/Learning specific
    readingBox: '#064E3B',
    readingBorder: '#10B981',
    translationBox: '#1F2937',
    translationBorder: '#374151',
    highlightSentence: '#78350F',
  },
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(lightTheme);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme');
      if (savedTheme === 'dark') {
        setTheme(darkTheme);
      } else {
        setTheme(lightTheme);
      }
    } catch (error) {
      // If AsyncStorage fails (e.g., on web), default to light theme
      console.error('Error loading theme:', error);
      setTheme(lightTheme);
    }
  };

  const toggleTheme = async (newMode) => {
    try {
      const newTheme = newMode === 'dark' ? darkTheme : lightTheme;
      setTheme(newTheme);
      await AsyncStorage.setItem('theme', newMode);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const value = {
    theme,
    isDark: theme.mode === 'dark',
    toggleTheme,
  };

  // Don't block rendering during loading - use default theme immediately
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

