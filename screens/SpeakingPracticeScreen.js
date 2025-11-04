import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert, Platform, Animated, Dimensions } from 'react-native';
import * as Speech from 'expo-speech';
import { useTheme } from '../contexts/ThemeContext';

// Hybrid dialog practice: uses Web Speech API for STT on web; text fallback otherwise

export default function SpeakingPracticeScreen({ route, navigation }) {
  const { theme } = useTheme();
  const level = route.params?.level || 'A1';
  const prompts = (route.params && route.params.prompts) || getDefaultPrompts(level);
  const styles = createStyles(theme);
  const [idx, setIdx] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [userAnswers, setUserAnswers] = useState({}); // key: idx -> transcript or text
  const [results, setResults] = useState({}); // key: idx -> boolean
  const [scores, setScores] = useState({ correct: 0, total: prompts.length });
  const [completed, setCompleted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const confettiAnims = useRef([...Array(12)].map(() => new Animated.Value(0))).current;

  // Web Speech API (web only)
  const recognitionRef = useRef(null);
  const lastTranscriptRef = useRef('');
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR) {
        const rec = new SR();
        rec.lang = 'fr-FR';
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        rec.onresult = (e) => {
          const transcript = e.results[0][0].transcript || '';
          lastTranscriptRef.current = transcript;
          // keep the typed field in sync so user can see what was heard
          setUserAnswers(prev => ({ ...prev, [idx]: transcript }));
          setListening(false);
          handleCheck(transcript);
        };
        rec.onend = () => setListening(false);
        rec.onerror = () => setListening(false);
        recognitionRef.current = rec;
      }
    }
    return () => {
      try { Speech.stop(); } catch (_) {}
      if (recognitionRef.current) try { recognitionRef.current.abort(); } catch (_) {}
    };
  }, []);

  // Reset voice states when moving between prompts
  useEffect(() => {
    try { Speech.stop(); } catch (_) {}
    if (recognitionRef.current) try { recognitionRef.current.abort(); } catch (_) {}
    setIsSpeaking(false);
    setListening(false);
  }, [idx]);

  const speak = (text) => {
    try { Speech.stop(); } catch (_) {}
    setIsSpeaking(true);
    Speech.speak(text, { language: 'fr', rate: 0.95, onDone: () => setIsSpeaking(false), onError: () => setIsSpeaking(false) });
  };

  const current = prompts[idx];

  const startListening = () => {
    if (typeof window === 'undefined') {
      Alert.alert('Speech not available', 'Your device does not support voice recognition here. Please type your answer below.');
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      Alert.alert('Speech not available', 'Your device does not support voice recognition here. Please type your answer below.');
      return;
    }
    try {
      // Create a FRESH recognizer each time to avoid the stuck second-call issue
      const rec = new SR();
      rec.lang = 'fr-FR';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      lastTranscriptRef.current = '';
      rec.onresult = (e) => {
        const transcript = e.results[0][0].transcript || '';
        lastTranscriptRef.current = transcript;
        setUserAnswers(prev => ({ ...prev, [idx]: transcript }));
      };
      rec.onend = () => {
        setListening(false);
        if (lastTranscriptRef.current && results[idx] === undefined) {
          handleCheck(lastTranscriptRef.current);
        }
      };
      rec.onerror = () => setListening(false);
      // swap in the new recognizer and start
      recognitionRef.current = rec;
      setListening(true);
      rec.start();
    } catch (e) {
      setListening(false);
      Alert.alert('Speech not available', 'Voice recognition could not start. Please try again or type your answer.');
    }
  };

  const normalize = (s) => (s || '').toLowerCase().trim();
  const triggerCelebration = () => {
    setShowConfetti(true);
    confettiAnims.forEach((a) => a.setValue(0));
    Animated.stagger(
      40,
      confettiAnims.map((a) =>
        Animated.timing(a, { toValue: 1, duration: 1200, useNativeDriver: true })
      )
    ).start(() => setShowConfetti(false));
  };
  const evaluateAnswer = (answer) => {
    const ans = normalize(answer);
    const expected = normalize(current.expected);
    if (!ans) return false;
    // If a strict pattern is provided, enforce it
    if (current.pattern) {
      try {
        const re = new RegExp(current.pattern, 'i');
        if (re.test(answer)) return true;
      } catch (_) {}
    }
    if (ans.includes(expected) || expected.includes(ans)) return true;
    for (const alt of current.alternatives || []) {
      const a = normalize(alt);
      if (ans.includes(a) || a.includes(ans)) return true;
    }
    return false;
  };

  const handleCheck = (answerOverride) => {
    if (results[idx] !== undefined) return; // already answered
    const answer = answerOverride !== undefined ? answerOverride : userAnswers[idx] || '';
    const ok = evaluateAnswer(answer);
    setResults(prev => ({ ...prev, [idx]: ok }));
    setScores(prev => ({ correct: (prev.correct || 0) + (ok ? 1 : 0), total: prev.total }));
    // persist the final answer used for evaluation
    setUserAnswers(prev => ({ ...prev, [idx]: answer }));
    if (ok) {
      triggerCelebration();
      Alert.alert('Excellent! 🎉', 'Bonne réponse!', [{ text: 'Continue' }]);
    } else {
      const example = current.correctExample ? `\nExemple: "${current.correctExample}"` : '';
      Alert.alert('Incorrect ❌', `Réponse correcte attendue: commencez par "${current.expected}"${example}`, [{ text: 'Continue' }]);
    }
  };

  const handleNext = () => {
    // Always stop any ongoing TTS or STT when moving on
    try { Speech.stop(); } catch (_) {}
    if (recognitionRef.current) try { recognitionRef.current.abort(); } catch (_) {}
    setIsSpeaking(false);
    setListening(false);

    // If the current item hasn't been evaluated but we have an answer, evaluate first
    if (results[idx] === undefined) {
      const pending = userAnswers[idx];
      if (pending && pending.trim().length > 0) {
        handleCheck();
        return; // show feedback first; user can press Next again afterwards
      }
      if (lastTranscriptRef.current && lastTranscriptRef.current.trim().length > 0) {
        handleCheck(lastTranscriptRef.current);
        return;
      }
    }

    if (idx === prompts.length - 1) {
      setCompleted(true);
      return;
    }
    setIdx(idx + 1);
  };

  if (completed) {
    const safeTotal = Math.max(1, Number(scores.total) || 1);
    const percent = Math.round(((Number(scores.correct) || 0) / safeTotal) * 100);
    return (
      <ScrollView style={styles.container}>
        <View style={styles.resultBox}>
          <Text style={styles.bigIcon}>🗣️</Text>
          <Text style={styles.resultTitle}>Speaking Practice Complete!</Text>
          <Text style={styles.scoreLine}>{scores.correct} / {scores.total}</Text>
          <Text style={styles.percentLine}>{percent}%</Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.primaryBtnText}>Back to Level</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  const progress = `${idx + 1} / ${prompts.length}`;

  return (
    <View style={{ flex: 1 }}>
      {showConfetti && (
        <View style={[StyleSheet.absoluteFillObject, { zIndex: 9999, elevation: 9999 }]} pointerEvents="none">
          <ConfettiOverlay anims={confettiAnims} />
        </View>
      )}
      <ScrollView style={styles.container}>
      <View style={styles.progressWrap}>
        <Text style={styles.progressText}>Dialog {progress}</Text>
        <View style={styles.progressBar}><View style={[styles.progressFill, { width: `${((idx + 1)/prompts.length)*100}%` }]} /></View>
      </View>

      <View style={styles.section}>
        <Text style={styles.promptLabel}>Question</Text>
        <Text style={styles.promptFr}>{current.fr}</Text>
        {current.en ? <Text style={styles.promptEn}>{current.en}</Text> : null}
        <View style={styles.inlineBtns}>
          <TouchableOpacity style={[styles.secondaryBtn, isSpeaking && { opacity: 0.7 }]} onPress={() => speak(current.fr)} disabled={isSpeaking}>
            <Text style={styles.secondaryBtnText}>{isSpeaking ? '...' : '🔊 Écouter'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.secondaryBtn, listening && { opacity: 0.7 }]} onPress={startListening}>
            <Text style={styles.secondaryBtnText}>{listening ? '🎙️ En cours...' : '🎙️ Répondre'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.promptLabel}>Your answer (fallback)</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TextInput
            style={styles.textInput}
            placeholder="Tapez ici si vous ne pouvez pas parler / Type here if you cannot speak"
            value={userAnswers[idx] || ''}
            onChangeText={(t) => setUserAnswers({ ...userAnswers, [idx]: t })}
            editable={results[idx] === undefined}
          />
          {results[idx] === undefined && (
            <TouchableOpacity style={styles.checkBtn} onPress={() => handleCheck()}>
              <Text style={styles.checkBtnText}>✓</Text>
            </TouchableOpacity>
          )}
        </View>
        {results[idx] !== undefined && !results[idx] && (
          <Text style={styles.correctLine}>Correct: {current.expected}</Text>
        )}
      </View>

      <View style={styles.navRow}>
        <TouchableOpacity style={[styles.navSmall, idx === 0 && { opacity: 0.5 }]} disabled={idx === 0} onPress={() => setIdx(idx - 1)}>
          <Text style={styles.navSmallText}>←</Text>
        </TouchableOpacity>
        <View style={{ width: 12 }} />
        <TouchableOpacity style={styles.primaryBtn} onPress={handleNext}>
          <Text style={styles.primaryBtnText}>{idx === prompts.length - 1 ? 'Finish' : 'Next'}</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </View>
  );
}

function getDefaultPrompts(level = 'A1') {
  if (level === 'A2') {
    return [
      // A2-level prompts - more complex structures, past tense, future, opinions
      { fr: "Qu'avez-vous fait hier soir?", en: "What did you do yesterday evening?", expected: "j'ai", pattern: "^(j'ai|je suis|nous avons|nous sommes)\s+.+\s+(fait|été|allé|mangé|vu|écouté|regardé|fait).*$", correctExample: "J'ai regardé un film et j'ai dîné avec des amis", alternatives: ["hier soir", "j'ai passé"] },
      { fr: "Qu'est-ce que vous allez faire ce week-end?", en: "What are you going to do this weekend?", expected: "je vais", pattern: "^(je vais|nous allons)\s+.+\s+(faire|aller|visiter|voir|manger).*$", correctExample: "Je vais visiter un musée et faire du shopping", alternatives: ["ce week-end", "je vais passer"] },
      { fr: "Parlez-moi de vos vacances préférées.", en: "Tell me about your favorite vacation.", expected: "mes vacances", pattern: "^(mes vacances|j'ai passé|je suis allé|j'ai visité).*$", correctExample: "Mes vacances préférées étaient à la montagne l'année dernière", alternatives: ["j'ai passé", "je suis allé"] },
      { fr: "Quel est votre plat préféré et pourquoi?", en: "What is your favorite dish and why?", expected: "mon plat préféré", pattern: "^(mon plat préféré|c'est|j'aime|je préfère).*$", correctExample: "Mon plat préféré est les pâtes parce que c'est délicieux et facile à préparer", alternatives: ["j'aime", "je préfère"] },
      { fr: "Décrivez votre routine quotidienne.", en: "Describe your daily routine.", expected: "je me lève", pattern: "^(je me lève|le matin|d'abord|ensuite|puis).*$", correctExample: "Je me lève à 7h, je prends mon petit déjeuner, puis je vais au travail", alternatives: ["d'abord", "ensuite"] },
      { fr: "Qu'est-ce que vous pensez de la technologie?", en: "What do you think about technology?", expected: "je pense", pattern: "^(je pense|je crois|à mon avis|pour moi).*$", correctExample: "Je pense que la technologie est très utile dans la vie quotidienne", alternatives: ["je crois", "à mon avis"] },
      { fr: "Quand avez-vous commencé à apprendre le français?", en: "When did you start learning French?", expected: "j'ai commencé", pattern: "^(j'ai commencé|il y a|je suis|depuis).*$", correctExample: "J'ai commencé à apprendre le français il y a deux ans", alternatives: ["depuis", "je suis"] },
      { fr: "Qu'est-ce que vous préférez: la ville ou la campagne?", en: "What do you prefer: city or countryside?", expected: "je préfère", pattern: "^(je préfère|j'aime mieux|je préfère la ville|je préfère la campagne).*$", correctExample: "Je préfère la ville parce qu'il y a plus d'activités", alternatives: ["j'aime mieux"] },
      { fr: "Racontez-moi un souvenir d'enfance.", en: "Tell me about a childhood memory.", expected: "quand j'étais", pattern: "^(quand j'étais|je me souviens|j'ai souvenir|petit|petite).*$", correctExample: "Quand j'étais enfant, j'aimais jouer au parc avec mes amis", alternatives: ["je me souviens", "petit"] },
      { fr: "Quels sont vos projets pour l'avenir?", en: "What are your plans for the future?", expected: "je vais", pattern: "^(je vais|je veux|je souhaite|j'aimerais|dans l'avenir).*$", correctExample: "Je vais continuer à étudier le français et voyager en France", alternatives: ["je veux", "j'aimerais"] },
      { fr: "Qu'est-ce qui vous rend heureux?", en: "What makes you happy?", expected: "ce qui me rend", pattern: "^(ce qui me rend|j'aime|je suis heureux|quand je).*$", correctExample: "Ce qui me rend heureux, c'est passer du temps avec ma famille", alternatives: ["j'aime", "quand je"] },
      { fr: "Décrivez votre logement.", en: "Describe your home.", expected: "j'habite", pattern: "^(j'habite|mon appartement|ma maison|il y a).*$", correctExample: "J'habite dans un appartement de deux pièces avec une cuisine et une salle de bain", alternatives: ["mon appartement", "ma maison"] },
    ];
  }
  
  // A1-level prompts
  return [
    { fr: "Comment vous appelez-vous?", en: "What is your name?", expected: "je m'appelle", pattern: "^\t*je m'appelle\s+.+$", correctExample: "Je m'appelle Marie", alternatives: ["moi c'est", "mon nom est"] },
    { fr: "D'où venez-vous?", en: "Where are you from?", expected: "je viens", pattern: "^(je viens|je suis)\s+(de|du|des|d')\s+.+$", correctExample: "Je viens de Paris", alternatives: ["je suis de", "je viens de"] },
    { fr: "Où habitez-vous?", en: "Where do you live?", expected: "j'habite", pattern: "^(j'habite|je vis)\s+(à|a|au|aux|en|dans)\s+.+$", correctExample: "J'habite à Lyon", alternatives: ["je vis", "j'habite à"] },
    { fr: "Quel âge avez-vous?", en: "How old are you?", expected: "j'ai", pattern: "^j'ai\s+\d+\s*(ans)?$|^j'ai\s+(dix|vingt|trente|quarante|cinquante).*$", correctExample: "J'ai vingt ans", alternatives: ["mon âge", "j'ai vingt"] },
    { fr: "Qu'est-ce que vous aimez faire?", en: "What do you like to do?", expected: "j'aime", pattern: "^j'aime\s+.+$", correctExample: "J'aime lire et voyager", alternatives: ["je préfère", "j'adore"] },
    { fr: "Quelle est votre profession?", en: "What is your job?", expected: "je suis", pattern: "^je suis\s+.+$", correctExample: "Je suis étudiant(e)", alternatives: ["je travaille comme", "mon métier est"] },
    { fr: "Quelle heure est-il? (donnez l'heure)", en: "What time is it? (answer with the time)", expected: "il est", pattern: "^il est\s+\d{1,2}h(\d{2})?$|^il est\s+(une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze).*$", correctExample: "Il est huit heures", alternatives: [] },
    { fr: "Combien ça coûte? (donnez un prix)", en: "How much is it? (answer with a price)", expected: "ça coûte", pattern: "^(ça coûte|c'est)\s+\d+\s*(€|euros)?$", correctExample: "Ça coûte 5 euros", alternatives: ["c'est"] },
    { fr: "Où est le supermarché? (donnez une direction simple)", en: "Where is the supermarket? (give a simple direction)", expected: "c'est", pattern: "^(c'est|il est|elle est)\s+(à|au|aux|en|sur|près|loin|tout droit).+$", correctExample: "C'est tout droit puis à gauche", alternatives: [] },
    { fr: "Avez-vous des frères ou sœurs?", en: "Do you have brothers or sisters?", expected: "j'ai", pattern: "^j'ai\s+(un|une|deux|trois|des|\d+)\s+(frère|soeur|frères|soeurs).*$|^je n'ai pas\s+de\s+(frère|soeur|frères|soeurs).*$", correctExample: "J'ai une soeur", alternatives: ["je n'ai pas de"] },
    { fr: "Qu'est-ce que vous mangez au petit déjeuner?", en: "What do you eat for breakfast?", expected: "je mange", pattern: "^(je mange|je prends)\s+.+$", correctExample: "Je mange du pain et je bois du café", alternatives: ["je prends"] },
    { fr: "Quelle est votre adresse e-mail?", en: "What is your email address?", expected: "mon e-mail", pattern: "^(mon e-mail|mon email|mon adresse e-mail|mon adresse email).+$", correctExample: "Mon e-mail est nom@example.com", alternatives: [] },
    { fr: "Quel est votre numéro de téléphone?", en: "What is your phone number?", expected: "mon numéro", pattern: "^(mon numéro|mon numéro de téléphone|c'est le)\s+.+$", correctExample: "Mon numéro est 06 12 34 56 78", alternatives: ["c'est le"] },
    { fr: "Quelle est la date aujourd'hui?", en: "What is today's date?", expected: "nous sommes", pattern: "^(nous sommes|on est|c'est le)\s+.+$", correctExample: "Nous sommes le 5 mai", alternatives: ["on est", "c'est le"] },
    { fr: "Quel temps fait-il aujourd'hui?", en: "How's the weather today?", expected: "il fait", pattern: "^(il fait|il y a)\s+.+$", correctExample: "Il fait beau", alternatives: ["il y a"] },
    { fr: "À quelle heure vous levez-vous?", en: "What time do you get up?", expected: "je me lève", pattern: "^je me lève\s+\d{1,2}h(\d{2})?$|^je me lève\s+(tôt|tard).*$", correctExample: "Je me lève à 7h", alternatives: [] },
  ];
}

function ConfettiOverlay({ anims }) {
  const { width } = Dimensions.get('window');
  const positions = useRef(
    [...Array(anims.length)].map((_, i) => Math.round((i + 1) * (width / (anims.length + 1))))
  ).current;
  return (
    <View pointerEvents="none" style={{ flex: 1, justifyContent: 'flex-start' }}>
      {anims.map((a, i) => {
        const translateY = a.interpolate({ inputRange: [0, 1], outputRange: [-40, 300] });
        const opacity = a.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
        const rotate = a.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
        return (
          <Animated.Text
            key={i}
            style={{
              position: 'absolute',
              left: positions[i] - 8,
              top: 0,
              transform: [{ translateY }, { rotate }],
              opacity,
              fontSize: 22,
            }}
          >
            🎉
          </Animated.Text>
        );
      })}
    </View>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  progressWrap: { backgroundColor: theme.colors.surface, padding: 16, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  progressText: { fontSize: 12, color: theme.colors.textSecondary, marginBottom: 6 },
  progressBar: { height: 6, backgroundColor: theme.colors.border, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: theme.colors.primary },
  section: { backgroundColor: theme.colors.surface, margin: 14, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: theme.colors.border },
  promptLabel: { fontSize: 12, color: theme.colors.textSecondary, marginBottom: 4 },
  promptFr: { fontSize: 18, fontWeight: '700', color: theme.colors.text },
  promptEn: { fontSize: 12, color: theme.colors.textSecondary, marginTop: 2 },
  inlineBtns: { flexDirection: 'row', marginTop: 12 },
  secondaryBtn: { backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '30' : '#EEF2FF', borderWidth: 1, borderColor: theme.colors.primary, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 10, marginRight: 8 },
  secondaryBtnText: { color: theme.colors.primary, fontWeight: '700' },
  textInput: { flex: 1, backgroundColor: theme.colors.inputBackground, borderWidth: 1, borderColor: theme.colors.inputBorder, borderRadius: 8, padding: 10, color: theme.colors.inputText },
  checkBtn: { marginLeft: 10, backgroundColor: theme.colors.primary, width: 48, height: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  checkBtnText: { color: '#fff', fontSize: 22, fontWeight: '800' },
  correctLine: { marginTop: 8, color: theme.colors.textSecondary, fontStyle: 'italic' },
  navRow: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  navSmall: { width: 48, height: 48, borderRadius: 24, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: theme.colors.border },
  navSmallText: { fontSize: 20, color: theme.colors.textSecondary, fontWeight: '700' },
  primaryBtn: { flex: 1, backgroundColor: theme.colors.primary, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
  resultBox: { backgroundColor: theme.colors.surface, margin: 16, padding: 20, borderRadius: 16, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center' },
  bigIcon: { fontSize: 64, marginBottom: 8 },
  resultTitle: { fontSize: 20, fontWeight: '800', color: theme.colors.text, marginBottom: 6 },
  scoreLine: { fontSize: 18, color: theme.colors.text },
  percentLine: { fontSize: 16, color: theme.colors.success, marginBottom: 12 },
  confettiWrap: { flex: 1, justifyContent: 'flex-start' },
});


