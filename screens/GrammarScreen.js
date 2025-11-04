import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export default function GrammarScreen({ route }) {
  const { theme } = useTheme();
  const { lesson } = route.params;
  const grammarItems = Array.isArray(lesson.grammar) ? lesson.grammar : [];
  const styles = createStyles(theme);

  const ENRICHED = getEnrichmentBank();

  const enrich = (title, explanation, examples) => {
    const key = normalizeKey(title);
    const extra = ENRICHED[key];
    if (!extra) return { explanation, examples };
    const combinedExplanation = [explanation, extra.explanation]
      .filter(Boolean)
      .join('\n\n');
    const combinedExamples = [...(examples || []), ...(extra.examples || [])];
    return { explanation: combinedExplanation, examples: combinedExamples };
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Grammar — {lesson.title}</Text>
        <Text style={styles.subtitle}>Detailed explanations and examples</Text>
      </View>

      {grammarItems.map((item, index) => {
        const isObject = typeof item === 'object' && item !== null;
        const title = isObject ? item.title : String(item);
        const baseExplanation = isObject ? item.explanation : null;
        const baseExamples = isObject ? (item.examples || []) : [];

        const { explanation, examples } = enrich(title, baseExplanation, baseExamples);

        return (
          <View key={index} style={styles.card}>
            <Text style={styles.cardTitle}>{title}</Text>
            {explanation ? <Text style={styles.explanation}>{explanation}</Text> : null}
            {examples.length > 0 && (
              <View style={styles.examples}>
                {examples.map((ex, idx) => (
                  <View key={idx} style={styles.exampleItem}>
                    <Text style={styles.exampleFr}>{ex.french}</Text>
                    <Text style={styles.exampleEn}>{ex.english}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

function normalizeKey(title) {
  return String(title || '')
    .toLowerCase()
    .replace(/[\s’'`]+/g, ' ')
    .trim();
}

function getEnrichmentBank() {
  const bank = {};

  // Passé composé core
  bank[normalizeKey('Avoir + past participle')] = {
    explanation:
      'Formation: auxiliaire avoir + participe passé. Participe invariable sauf si le COD précède. Irreg.: eu, été, fait, pris, vu, mis, voulu, pu, dû, dit, écrit, ouvert, offert, bu, cru, su, tenu, vécu.',
    examples: [
      { french: "J'ai écrit une lettre.", english: 'I wrote a letter.' },
      { french: "Tu as mis la table.", english: 'You set the table.' },
      { french: "Il a pris le bus.", english: 'He took the bus.' },
      { french: "Elle a vu le film.", english: 'She saw the film.' },
      { french: "Nous avons fait un gâteau.", english: 'We made a cake.' },
      { french: "Vous avez lu ce livre.", english: 'You (pl.) read this book.' },
      { french: "Ils ont dû partir.", english: 'They had to leave.' },
      { french: "Elles ont écrit aux amis.", english: 'They (fem.) wrote to friends.' }
    ]
  };

  bank[normalizeKey('Être + past participle (DR MRS VANDERTRAMP) & pronominal verbs')] = {
    explanation:
      'Être est utilisé avec les verbes de mouvement/changement (aller, venir, entrer, sortir, monter, descendre, arriver, partir, naître, mourir, tomber, rester, retourner, devenir, revenir…) et tous les verbes pronominaux. Toujours l’accord du participe avec le sujet, sauf cas particuliers (se faire + infinitif).',
    examples: [
      { french: 'Je suis allé(e) au marché.', english: 'I went to the market.' },
      { french: 'Tu es arrivé(e) tôt.', english: 'You arrived early.' },
      { french: 'Il est parti à midi.', english: 'He left at noon.' },
      { french: 'Elle est venue chez nous.', english: 'She came to our place.' },
      { french: 'Nous sommes restés à la maison.', english: 'We stayed at home.' },
      { french: 'Vous êtes monté(e)(s) rapidement.', english: 'You went up quickly.' },
      { french: 'Ils sont retournés à Paris.', english: 'They returned to Paris.' },
      { french: 'Elles se sont levées tôt.', english: 'They (fem.) got up early.' },
      { french: 'Nous nous sommes rencontrés hier.', english: 'We met yesterday.' }
    ]
  };

  bank[normalizeKey('Agreement of the past participle')] = {
    explanation:
      'Avec avoir: accord avec le COD s’il est placé avant (les photos que j’ai prises). Avec en: pas d’accord (j’en ai pris). Avec être: accord avec le sujet (il est allé, elle est allée, ils sont allés).',
    examples: [
      { french: "La chanson que j'ai entendue était belle.", english: 'The song that I heard was beautiful.' },
      { french: "J'en ai pris trois.", english: 'I took three (of them).' }
    ]
  };

  bank[normalizeKey('Negative form in passé composé')] = {
    explanation:
      'La négation encadre l’auxiliaire: ne/n\'… pas/jamais/plus/rien. Avec personne: souvent après le participe (je n\'ai vu personne). Les pronoms objets se placent avant l’auxiliaire: je ne les ai pas vus.',
    examples: [
      { french: "Je n'ai pas regardé la télé.", english: 'I did not watch TV.' },
      { french: "Tu n'as rien oublié.", english: 'You forgot nothing.' },
      { french: "Il n'a jamais fumé.", english: 'He has never smoked.' },
      { french: "Elle n'a plus parlé.", english: 'She no longer spoke.' },
      { french: "Nous ne les avons pas vus.", english: 'We did not see them.' },
      { french: "Vous n'avez rien dit.", english: 'You (pl.) said nothing.' },
      { french: "Ils n'ont vu personne.", english: 'They saw nobody.' },
      { french: "Elles ne sont pas venues.", english: 'They (fem.) did not come.' }
    ]
  };

  // Articles
  bank[normalizeKey('Definite Articles (the)')] = {
    explanation:
      'Le, la, l\', les. Devant les noms génériques, préférences et vérités générales. Contractions: au (= à + le), du (= de + le).',
    examples: [
      { french: "J'aime le café.", english: 'I like coffee.' },
      { french: "La Terre tourne autour du Soleil.", english: 'The Earth orbits the Sun.' }
    ]
  };

  bank[normalizeKey('Indefinite Articles (a/an/some)')] = {
    explanation:
      'Un, une, des. Devient de/d’ après une négation avec un nom comptable (je n\'ai pas de livre).',
    examples: [
      { french: "J'ai une idée.", english: 'I have an idea.' },
      { french: "Je n'ai pas de voiture.", english: "I don't have a car." }
    ]
  };

  bank[normalizeKey('Partitive Articles (some)')] = {
    explanation:
      'Du (masc.), de la (fém.), de l\' (voyelle), des (pl.). Souvent avec aliments/liquides. Après la négation: de/d’.',
    examples: [
      { french: "Je bois de l'eau.", english: 'I drink some water.' },
      { french: "Il ne prend pas de sucre.", english: 'He does not take any sugar.' }
    ]
  };

  bank[normalizeKey('Negation: ne...pas')] = {
    explanation:
      'Négation simple: ne … pas. Autres: ne … jamais (never), ne … plus (no longer), ne … rien (nothing), ne … personne (nobody), ne … que (only).',
    examples: [
      { french: "Je ne fume jamais.", english: 'I never smoke.' },
      { french: "Il n'y a personne ici.", english: 'There is nobody here.' }
    ]
  };

  // Verbs être/avoir
  bank[normalizeKey('Verb "Être" (to be)')] = {
    explanation:
      'Présent: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont. Utilisations: identité, état, localisation temporaire avec \"être à\".',
    examples: [
      { french: 'Je suis étudiant.', english: 'I am a student.' },
      { french: 'Tu es prêt.', english: 'You are ready.' },
      { french: 'Il est malade.', english: 'He is sick.' },
      { french: 'Elle est contente.', english: 'She is happy.' },
      { french: 'Nous sommes à la maison.', english: 'We are at home.' },
      { french: 'Vous êtes en retard.', english: 'You (pl.) are late.' },
      { french: 'Ils sont ici.', english: 'They are here.' },
      { french: 'Elles sont françaises.', english: 'They (fem.) are French.' }
    ]
  };

  bank[normalizeKey('Verb "Avoir" (to have)')] = {
    explanation:
      'Présent: j\'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont. Expressions: avoir faim/soif/chaud/froid/sommeil, avoir besoin de, avoir envie de.',
    examples: [
      { french: "J'ai une idée.", english: 'I have an idea.' },
      { french: "Tu as faim.", english: 'You are hungry.' },
      { french: "Il a une voiture.", english: 'He has a car.' },
      { french: "Elle a froid.", english: 'She is cold.' },
      { french: "Nous avons du temps.", english: 'We have time.' },
      { french: "Vous avez raison.", english: 'You (pl.) are right.' },
      { french: "Ils ont des questions.", english: 'They have questions.' },
      { french: "Elles ont sommeil.", english: 'They (fem.) are sleepy.' }
    ]
  };

  // Present regular verbs
  bank[normalizeKey('-ER verbs (parler, manger)')] = {
    explanation:
      'Terminaisons: -e, -es, -e, -ons, -ez, -ent. Orthographe: nous mangeons, nous commençons.',
    examples: [
      { french: 'Je parle français.', english: 'I speak French.' },
      { french: 'Tu parles anglais.', english: 'You speak English.' },
      { french: 'Il mange une pomme.', english: 'He eats an apple.' },
      { french: 'Elle chante bien.', english: 'She sings well.' },
      { french: 'Nous commençons à huit heures.', english: 'We start at eight.' },
      { french: 'Vous travaillez ici.', english: 'You (pl.) work here.' },
      { french: 'Ils jouent au foot.', english: 'They play soccer.' },
      { french: 'Elles regardent la télé.', english: 'They (fem.) watch TV.' }
    ]
  };

  bank[normalizeKey('-IR verbs (finir)')] = {
    explanation:
      'Type finir: -is, -is, -it, -issons, -issez, -issent.',
    examples: [
      { french: 'Je finis à 18h.', english: 'I finish at 6 pm.' },
      { french: 'Tu finis le livre.', english: 'You finish the book.' },
      { french: 'Il choisit un film.', english: 'He chooses a movie.' },
      { french: 'Elle réussit à l\'examen.', english: 'She passes the exam.' },
      { french: 'Nous finissons bientôt.', english: 'We finish soon.' },
      { french: 'Vous réfléchissez beaucoup.', english: 'You (pl.) think a lot.' },
      { french: 'Ils finissent tard.', english: 'They finish late.' },
      { french: 'Elles grandissent vite.', english: 'They (fem.) grow fast.' }
    ]
  };

  bank[normalizeKey('-RE verbs (vendre)')] = {
    explanation:
      'Terminaisons: -s, -s, -, -ons, -ez, -ent.',
    examples: [
      { french: 'Je vends mon vélo.', english: 'I sell my bike.' },
      { french: 'Tu rends le livre.', english: 'You return the book.' },
      { french: 'Il attend le bus.', english: 'He waits for the bus.' },
      { french: 'Elle entend un bruit.', english: 'She hears a noise.' },
      { french: 'Nous vendons la voiture.', english: 'We sell the car.' },
      { french: 'Vous perdez souvent vos clés.', english: 'You (pl.) often lose your keys.' },
      { french: 'Ils défendent leur idée.', english: 'They defend their idea.' },
      { french: 'Elles répondent vite.', english: 'They (fem.) answer quickly.' }
    ]
  };

  // Questions
  bank[normalizeKey('Est-ce que...? (Do/Does/Is...?)')] = {
    explanation:
      'Structure neutre: est-ce que + sujet + verbe. Utilisée couramment à l’oral et à l’écrit.',
    examples: [
      { french: 'Est-ce que vous parlez français ?', english: 'Do you speak French?' }
    ]
  };

  bank[normalizeKey('Question formation patterns')] = {
    explanation:
      'Trois façons principales: intonation (Tu viens ?), est-ce que (Est-ce que tu viens ?), inversion (Viens-tu ?).',
    examples: [
      { french: 'Où habitez-vous ?', english: 'Where do you live?' },
      { french: 'Pourquoi est-ce que tu ris ?', english: 'Why are you laughing?' }
    ]
  };

  // Time
  bank[normalizeKey('Quelle heure est-il? (What time is it?)')] = {
    explanation:
      'Structure: Il est + heure(s). Quart: et quart; half: et demie; minus: moins le quart. 24h frequent en français (18h, 21h30).',
    examples: [
      { french: 'Il est cinq heures et quart.', english: 'It is quarter past five.' },
      { french: 'Il est 21h30.', english: 'It is 9:30 pm.' }
    ]
  };

  // Adjectives agreement & position
  bank[normalizeKey('Color agreement (feminine/plural)')] = {
    explanation:
      'Accord en genre et en nombre (une voiture rouge, des chemises blanches). Couleurs invariables quand composées (bleu clair).',
    examples: [
      { french: 'Des maisons blanches.', english: 'White houses.' },
      { french: 'Une jupe bleu clair.', english: 'A light blue skirt.' }
    ]
  };

  bank[normalizeKey('Position of adjectives')] = {
    explanation:
      'La plupart des adjectifs suivent le nom. Quelques courts adjectifs (BANGS) précèdent: beau, bon, grand, petit, jeune, vieux, nouveau, etc.',
    examples: [
      { french: 'Une grande maison.', english: 'A big house.' },
      { french: 'Un livre intéressant.', english: 'An interesting book.' }
    ]
  };

  // Transport prepositions
  bank[normalizeKey('Transportation with Prepositions')] = {
    explanation:
      'En + moyen de transport (en bus, en train, en voiture). À + pied/vélo/trottinette: à pied, à vélo.',
    examples: [
      { french: 'Je vais au travail en bus.', english: 'I go to work by bus.' },
      { french: 'Il va à l\'école à vélo.', english: 'He goes to school by bike.' }
    ]
  };

  // Future tense (Futur simple)
  bank[normalizeKey('Infinitive + future endings')] = {
    explanation:
      'Le futur simple se forme sur l\'infinitif (ou le radical du futur) + terminaisons: -ai, -as, -a, -ons, -ez, -ont. Pour les verbes en -RE, on retire le -e final (vendre → vendr-). Valeur: action future, prédiction, promesse, certitude.',
    examples: [
      { french: 'Je parlerai demain.', english: 'I will speak tomorrow.' },
      { french: 'Tu finiras plus tard.', english: 'You will finish later.' },
      { french: 'Il vendra sa voiture.', english: 'He will sell his car.' },
      { french: 'Elle choisira un dessert.', english: 'She will choose a dessert.' },
      { french: 'Nous finirons à 18h.', english: 'We will finish at 6 pm.' },
      { french: 'Vous irez en France.', english: 'You (pl.) will go to France.' },
      { french: 'Ils travailleront ici.', english: 'They will work here.' },
      { french: 'Elles voyageront ensemble.', english: 'They (fem.) will travel together.' }
    ]
  };

  bank[normalizeKey('Future vs aller + infinitive')] = {
    explanation:
      'Le futur proche = aller + infinitif (Je vais partir) exprime une intention imminente. Le futur simple (Je partirai) exprime un fait plus neutre, prévu, ou lointain. Les deux sont corrects selon le contexte (oral: futur proche fréquent).',
    examples: [
      { french: 'Je vais étudier ce soir (intention proche).', english: 'I am going to study this evening.' },
      { french: 'J\'étudierai pendant les vacances (plan général).', english: 'I will study during the holidays.' }
    ]
  };

  bank[normalizeKey('Irregular future stems')] = {
    explanation:
      'Radicaux irréguliers fréquents: être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, voir → verr-, pouvoir → pourr-, vouloir → voudr-, devoir → devr-, savoir → saur-, envoyer → enverr-, recevoir → recevr-, tenir → tiendr-. Ajoutez ensuite les terminaisons du futur.',
    examples: [
      { french: 'Je serai là à 9h.', english: 'I will be there at 9.' },
      { french: 'Tu auras une réponse.', english: 'You will have an answer.' },
      { french: 'Il ira à Paris.', english: 'He will go to Paris.' },
      { french: 'Elle fera un gâteau.', english: 'She will make a cake.' },
      { french: 'Nous aurons le temps.', english: 'We will have time.' },
      { french: 'Vous verrez la différence.', english: 'You (pl.) will see the difference.' },
      { french: 'Ils viendront demain.', english: 'They will come tomorrow.' },
      { french: 'Elles pourront participer.', english: 'They (fem.) will be able to participate.' }
    ]
  };

  return bank;
}

const createStyles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { backgroundColor: theme.colors.surface, padding: 18, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  title: { fontSize: 22, fontWeight: '800', color: theme.colors.text },
  subtitle: { marginTop: 4, color: theme.colors.textSecondary },
  card: { backgroundColor: theme.colors.surface, marginHorizontal: 12, marginTop: 12, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: theme.colors.border },
  cardTitle: { fontSize: 18, fontWeight: '700', color: theme.colors.text, marginBottom: 8 },
  explanation: { color: theme.colors.textSecondary, lineHeight: 22 },
  examples: { marginTop: 12 },
  exampleItem: { borderWidth: 1, borderColor: theme.colors.border, borderRadius: 8, padding: 10, marginBottom: 8, backgroundColor: theme.colors.background },
  exampleFr: { color: theme.colors.primary, fontWeight: '700' },
  exampleEn: { color: theme.colors.textSecondary, fontStyle: 'italic' }
});


