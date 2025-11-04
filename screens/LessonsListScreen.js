import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export default function LessonsListScreen({ route, navigation }) {
  const { theme } = useTheme();
  const { levelId } = route.params;
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <Text style={{ color: theme.colors.text }}>Lessons List for {levelId}</Text>
    </View>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
});


