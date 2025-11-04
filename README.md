# Learn French AI - iOS App 📱🇫🇷

A comprehensive iPhone app to learn French with AI assistance, covering CEFR levels A1 (Beginner), A2 (Elementary), and B1 (Intermediate).

## Features ✨

### 📚 **Structured Learning Path**
- **A1 Level**: Complete DELF A1 preparation with 11 lessons covering greetings, numbers, family, food, colors, nationalities, questions, time, and essential grammar
- **A2 Level**: Build confidence with passé composé, future tense, shopping, directions, and daily routines
- **B1 Level**: Express yourself with conditional, subjunctive, relative pronouns, and opinion expressions

### 🎯 **Interactive Lessons**
- Clear explanations of grammar rules
- Vocabulary with audio pronunciation
- Topic-based learning modules
- Visual and engaging UI

### ✏️ **Practice Exercises**
- **Multiple Choice**: Test your understanding
- **Fill-in-the-Blank**: Complete sentences
- **Translation**: Practice writing French
- **Matching**: Connect French-English pairs
- Instant feedback and explanations
- Progress tracking

### ✍️ **Writing Practice** (A1 & A2)
- **Form Filling**: Personal information forms with AI validation
- **Short Messages**: Simple messages to friends with grammar checking
- **Postcards**: Vacation postcards with grammar checking
- **Emails**: Thank you emails and trip descriptions with grammar checking
- **Letters**: Formal invitation letters with grammar checking
- **AI Grammar Checking**: All writing tasks validated for grammar, format, and correctness
- **Form Validation**: All form fields validated for correct format (dates, postal codes, nationalities, etc.)
- **Detailed Feedback**: Score, strengths, errors, and suggestions for improvement
- **English Detection**: Critical feedback if user writes in English instead of French

### 🤖 **AI Assistant**
- Chat-based AI support
- Context-aware responses based on your current lesson
- Help with grammar, vocabulary, and pronunciation
- Practice conversations
- Personalized learning tips

### 📊 **Progress Tracking**
- Track completion of lessons
- View scores for each exercise
- Overall progress percentage
- Level-wise statistics

## Installation 🚀

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for testing) or physical iPhone

### Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd learn_french_app
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the Expo development server**
```bash
npm start
```

4. **Run on iOS**
```bash
npm run ios
```

Or scan the QR code with your iPhone using the Expo Go app.

## Project Structure 📁

```
learn_french_app/
├── App.js                    # Main app entry point
├── data/
│   ├── curriculum.js         # A1, A2, B1 curriculum data
│   └── exams/
│       ├── a1_exam_packs.js  # DELF A1 exam practice content
│       └── a2_exam_packs.js  # DELF A2 exam practice content
├── screens/
│   ├── HomeScreen.js         # Main home screen
│   ├── LevelScreen.js        # Level overview
│   ├── LessonScreen.js       # Individual lesson content
│   ├── ExerciseScreen.js     # Practice exercises
│   ├── ListeningPracticeScreen.js  # Listening practice with exercises
│   ├── ReadingPracticeScreen.js    # Reading practice with TTS and questions
│   ├── GrammarScreen.js           # Grammar explanations and examples
│   ├── SpeakingPracticeScreen.js  # Speaking dialog practice with STT/TTS
│   ├── WritingPracticeScreen.js   # Writing practice with AI validation
│   ├── A1ExamHubScreen.js         # DELF A1 exam hub
│   ├── A2ExamHubScreen.js         # DELF A2 exam hub
│   ├── AIChatScreen.js       # AI assistant chat
│   ├── ProgressScreen.js     # User progress tracking
│   └── SettingsScreen.js     # Theme settings (dark/light mode)
├── contexts/
│   └── ThemeContext.js       # Theme management (light/dark mode)
├── assets/                   # Images, icons, etc.
├── app.json                  # Expo configuration
├── package.json              # Dependencies
├── README.md                 # This file
├── EXERCISE_LAWS.md          # App-wide exercise rules and standards
└── WRITING_PRACTICE_RULES.md # Writing practice validation rules
```

## Technology Stack 🛠️

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform for React Native
- **React Navigation**: Navigation between screens
- **AsyncStorage**: Local data persistence
- **Expo Speech**: Text-to-speech for pronunciation
- **Web Speech API**: Speech-to-text for speaking practice (web)
- **Linear Gradient**: Beautiful UI gradients
- **Theme Context**: Dark/light mode support

## Writing Practice Validation 📝

All writing practices in the app include comprehensive AI validation:

### Form Validation
- Validates all form fields (name, address, postal code, nationality, etc.)
- Checks format requirements (dates: DD/MM/YYYY, postal codes: 5 digits, phone: 10 digits)
- Verifies capitalization and proper French formatting
- Provides detailed feedback with score, errors, and suggestions

### Grammar Checking
- Detects if user writes in English instead of French (critical error)
- Validates word count requirements (A1: 20-30 words, A2: 40-100 words)
- Checks for proper French greetings and closings
- Validates verb tense usage (passé composé for trip descriptions)
- Checks capitalization, punctuation, and grammar structure
- Provides detailed feedback with score, strengths, errors, and suggestions

See `WRITING_PRACTICE_RULES.md` for complete validation rules and requirements.

## Documentation 📚

- **README.md**: This file - general app overview
- **EXERCISE_LAWS.md**: App-wide exercise rules and standards
- **WRITING_PRACTICE_RULES.md**: Detailed writing practice validation rules

## Curriculum Details 📖

### A1 (Beginner) - 14 Lessons ✅ Complete DELF A1 Coverage
1. Greetings and Introductions
2. Numbers 0-100
3. Days, Months, and Seasons
4. Basic Verbs: Être and Avoir
5. Present Tense Regular Verbs
6. Family and Friends
7. Food and Drinks
8. Colors and Descriptions
9. Nationalities and Countries
10. Questions and Interrogatives
11. Asking for Time and Making Plans
12. Irregular Verbs: Aller, Prendre, Venir, Faire
13. Articles and Negation
14. Professions and Transportation

### A2 (Elementary) - 4 Lessons
1. Passé Composé (Past Tense)
2. Future Tense (Futur Simple)
3. Shopping and Directions
4. Daily Routines

### B1 (Intermediate) - 4 Lessons
1. Conditional Tense
2. Subjunctive Mood
3. Relative Pronouns
4. Expressing Opinions and Debating

## Usage Guide 📝

1. **Select Your Level**: Choose A1, A2, or B1 based on your proficiency
2. **Browse Lessons**: View all available lessons for your level
3. **Learn**: Study vocabulary, grammar, and topics
4. **Practice**: Complete exercises to reinforce learning
5. **Get Help**: Chat with AI assistant anytime
6. **Track Progress**: Monitor your learning journey

## Future Enhancements 🚀

- [ ] Speech recognition for pronunciation practice
- [ ] Advanced AI features with GPT integration
- [ ] Duolingo-style streak system
- [ ] Social features (leaderboards, friends)
- [ ] Offline mode with downloadable content
- [ ] Dark mode support
- [ ] More exercise types
- [ ] Cultural notes and videos
- [ ] Certificate generation upon level completion

## Contributing 🤝

Contributions are welcome! Please feel free to submit a Pull Request.

## License 📄

This project is licensed under the MIT License.

## Support 💬

For questions or support, please open an issue on GitHub.

---

**Bon courage! (Good luck!) Happy learning! 🎓✨**

