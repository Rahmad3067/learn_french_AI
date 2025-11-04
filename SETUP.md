# Setup Instructions 📱

## Complete Setup Guide for Learn French AI App

### Requirements Check ✅

Before you begin, make sure you have:
- [ ] **macOS** (for iOS development)
- [ ] **Xcode** installed from Mac App Store
- [ ] **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- [ ] **npm** (comes with Node.js)
- [ ] **Expo CLI** (we'll install this)
- [ ] **Git** (for version control)

### Installation Steps

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd learn_french_app
```

#### 2. Install Dependencies
```bash
npm install
```

This will install all required packages:
- React Native
- Expo
- React Navigation
- AsyncStorage
- Expo Speech
- Linear Gradient
- And more...

#### 3. Start the App
```bash
npm start
```

This launches the Expo development server.

#### 4. Run on iOS Simulator

**Option A: From terminal**
```bash
npm run ios
```

**Option B: From Expo DevTools**
- Press `i` when the terminal shows the options
- Or scan the QR code with Expo Go app

#### 5. For Physical iPhone Testing

1. Download **Expo Go** from the App Store
2. Connect to the same WiFi as your computer
3. Scan the QR code from the terminal/browser
4. The app will load on your phone!

### Project Structure Explained

```
learn_french_app/
├── App.js                    # Main app, navigation setup
├── data/
│   └── curriculum.js         # All lessons, exercises, vocabulary
├── screens/
│   ├── HomeScreen.js         # Welcome screen with level selection
│   ├── LevelScreen.js        # Shows all lessons in a level
│   ├── LessonScreen.js       # Displays lesson content
│   ├── ExerciseScreen.js     # Practice exercises UI
│   ├── AIChatScreen.js       # AI assistant interface
│   └── ProgressScreen.js     # User progress tracking
├── assets/                   # Images, icons (add your own)
├── app.json                  # App configuration
├── package.json              # Dependencies
└── README.md                 # Documentation
```

### App Features Overview

#### 🎯 **Learning Path**
- **A1 (Beginner)**: 5 lessons covering basics
- **A2 (Elementary)**: 4 lessons for intermediate
- **B1 (Intermediate)**: 4 lessons for advanced

#### 📚 **Each Lesson Includes**
- Vocabulary with audio pronunciation
- Grammar explanations
- Practice exercises
- Instant feedback
- AI assistance

#### 🤖 **AI Assistant**
- Context-aware responses
- Help with any French question
- Personalized learning tips

#### 📊 **Progress Tracking**
- Lesson completion status
- Scores for exercises
- Overall statistics
- Level progress

### Development Workflow

#### Making Changes
1. Edit files in `screens/` or `data/`
2. Save the file
3. Watch the app reload automatically (Hot Reload)

#### Adding New Lessons
Edit `data/curriculum.js` and add lesson objects with:
- `id`: unique identifier
- `title`: lesson name
- `topics`: array of topics
- `grammar`: grammar rules
- `vocabularies`: word list
- `exercises`: practice questions

#### Testing Changes
- Shake your device or press `Cmd+D` in simulator
- Select "Reload" to refresh the app
- Use "Debug" for debugging tools

### Common Commands

```bash
# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android (if Android Studio installed)
npm run android

# Clear cache and restart
npx expo start --clear

# Install new package
npm install package-name

# Run app in web browser
npm run web
```

### Troubleshooting

#### Metro bundler issues
```bash
npx expo start --clear
```

#### Port conflict
```bash
# Kill process on port 8081
kill -9 $(lsof -ti:8081)
npm start
```

#### Node modules issues
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

#### Xcode/CocoaPods issues
```bash
cd ios
pod install
cd ..
npm run ios
```

### Next Steps After Setup

1. ✅ Verify the app launches successfully
2. ✅ Navigate through all screens
3. ✅ Try completing a lesson
4. ✅ Test exercises
5. ✅ Chat with AI assistant
6. ✅ Check progress tracking

### Customization Tips

#### Change Colors
Edit colors in `data/curriculum.js` under each level's `color` property.

#### Add More Vocabulary
Add entries to the `vocabularies` array in each lesson.

#### Create New Exercises
Add exercise objects to the `exercises` array with proper structure.

#### Modify AI Responses
Edit `getAIResponse()` function in `AIChatScreen.js`.

### Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [AsyncStorage Docs](https://react-native-async-storage.github.io/async-storage/)

### Support

If you encounter any issues:
1. Check the console for error messages
2. Review the troubleshooting section above
3. Open an issue on GitHub
4. Check Expo's documentation

---

**Ready to start learning French? Bon apprentissage! 🚀🇫🇷**


