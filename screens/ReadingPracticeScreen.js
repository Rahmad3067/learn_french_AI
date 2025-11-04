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

export default function ReadingPracticeScreen({ route, navigation }) {
  const { theme } = useTheme();
  const { lesson } = route.params;
  const styles = createStyles(theme);
  const [currentIndex, setCurrentIndex] = useState(0); // reading index
  const [userAnswers, setUserAnswers] = useState({});
  const [results, setResults] = useState({}); // key: `${readingIdx}-${qIdx}` => true/false
  const [scores, setScores] = useState({}); // key: readingIdx => { total, correct }
  const [completed, setCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentSentenceIdx, setCurrentSentenceIdx] = useState(-1);
  const speakTimerRef = useRef(null);

  // Normalize readings
  // Simple translation generator for built-in samples (fallback if none provided)
  function generateTranslation(text) {
    if ((text || '').includes("Je m'appelle Marie")) {
      return "Hello! My name is Marie. I am French and twenty-five years old. I live in Paris. I am a medical student. I like French and sports. How are you?";
    }
    if ((text || '').includes("Je m'appelle Paul")) {
      return "My name is Paul. I am a teacher and I live in Lyon. In the morning, I drink a coffee and read the newspaper. I like music and French cuisine.";
    }
    if ((text || '').includes('Clara va au marché')) {
      return "It is Saturday. Clara goes to the market with her mother. They buy fruit and bread. In the afternoon, Clara studies French with her friends.";
    }
    return '';
  }

  // Helpers to auto-generate related MCQs from each reading's content
  const createMCQs = (text) => {
    const t = (text || '').toLowerCase();
    const q = [];
    const toOpt = (arr) => arr.map(v => ({ fr: v }));
    const norm = (s) => (s || '').toString()
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // strip accents
      .replace(/[\u2010-\u2015]/g, '-') // unicode hyphens to '-'
      .replace(/\s+/g, ' ').trim();
    const idx = (arr, val) => {
      const n = norm(val);
      return arr.findIndex(v => norm(v) === n);
    };

    const addQuestion = (fr, options, correct) => {
      const opts = options.slice(0, 4);
      const correctIndex = idx(opts, correct);
      return { fr, en: undefined, options: toOpt(opts), correctIndex };
    };

    const has = (w) => t.includes(w);
    const findTime = () => {
      // Match numeric times: 8h, 8h30, 8 heures, 15 heures
      let m = t.match(/\b(\d{1,2}h\d{0,2}|\d{1,2}\s*heures?)(?:\s*(et\s+demie|et\s+quart|moins\s+le\s+quart))?/);
      if (m) return m[0].replace(/\s+/g, ' ').trim();
      
      // Match word numbers: onze heures, sept heures, etc.
      const timeWords = {
        'sept heures': '7h', 'huit heures': '8h', 'neuf heures': '9h', 'dix heures': '10h',
        'onze heures': '11h', 'douze heures': '12h', 'treize heures': '13h', 'quatorze heures': '14h',
        'quinze heures': '15h', 'seize heures': '16h', 'dix-sept heures': '17h', 'dix-huit heures': '18h',
        'dix-neuf heures': '19h', 'vingt heures': '20h', 'vingt-et-un heures': '21h', 'vingt-deux heures': '22h',
        'vingt-trois heures': '23h', 'minuit': 'minuit', 'midi': 'midi'
      };
      for (const [word, time] of Object.entries(timeWords)) {
        if (t.includes(word)) {
          return time;
        }
      }
      
      // Match "vers" + time: vers onze heures
      m = t.match(/vers\s+(onze|douze|treize|quinze|dix-sept|dix-huit|dix-neuf|vingt)\s+heures?/);
      if (m) {
        const num = m[1];
        const timeMap = { 'onze': '11h', 'douze': '12h', 'treize': '13h', 'quinze': '15h',
          'dix-sept': '17h', 'dix-huit': '18h', 'dix-neuf': '19h', 'vingt': '20h' };
        return timeMap[num] || '11h';
      }
      
      return null;
    };
    const findCity = () => {
      const cities = ['paris', 'lyon', 'marseille', 'nice'];
      return cities.find(c => has(c));
    };
    const findPrice = () => {
      const m = t.match(/\b(\d+\s*(?:€|euros?))\b/);
      return m ? m[0] : null;
    };
    const findAgeWord = () => {
      const m = t.match(/\b(\w+?)\s+ans\b/); // first age mention
      return m ? `${m[1]} ans` : null;
    };
    const findFamilyCount = () => {
      const m = t.match(/nous\s+sommes\s+(\w+)\s+dans\s+ma\s+famille/);
      return m ? m[1] : null;
    };
    const hasPhone = () => /num[ée]ro\s+de\s+t[ée]l[ée]phone/.test(t);
    const phoneStart = () => {
      const m = t.match(/num[ée]ro\s+de\s+t[ée]l[ée]phone\s+est\s+([a-z\-]+)/);
      if (!m) return null;
      const start = m[1].split('-').slice(0, 2).join('-');
      return start;
    };

    // Detect passé composé via auxiliaries + past participle (é)
    const reAvoirPc = /(j'ai|tu as|il a|elle a|nous avons|vous avez|ils ont|elles ont)\s+[a-zàâçéèêëîïôûùüÿñæœ-]+é\b/;
    const reEtrePc = /(je suis|tu es|il est|elle est|nous sommes|vous êtes|ils sont|elles sont)\s+[a-zàâçéèêëîïôûùüÿñæœ-]+é\b/;

    // Past-oriented readings - only generate if specific past actions are mentioned
    if (has('hier') || has('derni') || reAvoirPc.test(t) || reEtrePc.test(t) || has('est allé')) {
      // Only ask about when if it's explicitly mentioned
      if (has('hier')) {
        q.push(addQuestion('Quand l\'action a-t-elle eu lieu ?', ['hier', 'demain', "aujourd'hui", 'bientôt'], 'hier'));
      } else if (has('semaine dernière') || has('samedi dernier')) {
        q.push(addQuestion('Quand l\'action a-t-elle eu lieu ?', ['hier', 'la semaine dernière', "aujourd'hui", 'bientôt'], 'la semaine dernière'));
      }

      // Only ask about where if a specific place is mentioned
      if (has('restaurant')) {
        q.push(addQuestion("Où la personne a-t-elle mangé ?", ['au restaurant', 'à la maison', 'au café', 'au parc'], 'au restaurant'));
      } else if (has('cinéma')) {
        q.push(addQuestion("Où la personne est-elle allée ?", ['au cinéma', 'au musée', 'au restaurant', 'à la bibliothèque'], 'au cinéma'));
      } else if (has('musée')) {
        q.push(addQuestion("Où la personne est-elle allée ?", ['au musée', 'au cinéma', 'au restaurant', 'au parc'], 'au musée'));
      }

      // Only ask about who if "avec" is mentioned
      if (has('avec')) {
        if (has('amis')) {
          q.push(addQuestion('Avec qui était la personne ?', ['seul(e)', 'avec sa famille', 'avec ses amis', 'avec le professeur'], 'avec ses amis'));
        } else if (has('famille')) {
          q.push(addQuestion('Avec qui était la personne ?', ['seul(e)', 'avec sa famille', 'avec ses amis', 'avec le professeur'], 'avec sa famille'));
        }
      }

      // Only ask about what if specific actions are mentioned
      if (has('mangé') && has('restaurant')) {
        const mSalade = t.match(/mangé.*salade|salade.*mangé/);
        const mPoisson = t.match(/mangé.*poisson|poisson.*mangé|pris.*poisson|poisson.*pris/);
        if (mSalade && mPoisson) {
          q.push(addQuestion("Qu'est-ce que la personne a commandé ?", ['une salade et du poisson', 'une pizza', 'un sandwich', 'une soupe'], 'une salade et du poisson'));
        } else if (mSalade) {
          q.push(addQuestion("Qu'est-ce que la personne a commandé ?", ['une salade', 'un poisson', 'une pizza', 'un sandwich'], 'une salade'));
        } else if (mPoisson) {
          q.push(addQuestion("Qu'est-ce que la personne a commandé ?", ['du poisson', 'une salade', 'une pizza', 'un sandwich'], 'du poisson'));
        }
      } else if (has('vu un film') || has('regardé un film')) {
        q.push(addQuestion("Qu'est-ce que la personne a fait ?", ['voir un film', 'aller au musée', 'faire du sport', 'lire un livre'], 'voir un film'));
      } else if (has('pris des photos') || has('photographié')) {
        q.push(addQuestion("Qu'est-ce que la personne a fait ?", ['prendre des photos', 'voir un film', 'faire du shopping', 'visiter un musée'], 'prendre des photos'));
      } else if (has('acheté')) {
        const m = t.match(/acheté\s+(.+?)(?:\s|\.|,|$)/);
        const bought = m ? m[1].trim() : 'des souvenirs';
        q.push(addQuestion("Qu'est-ce que la personne a acheté ?", [bought, 'des livres', 'des vêtements', 'des fleurs'], bought));
      }
    }

    // Future readings - only if specific future time is mentioned
    if (has('demain')) {
      q.push(addQuestion('Quand cela aura-t-il lieu ?', ['hier', 'aujourd\'hui', 'demain', "l'année prochaine"], 'demain'));
      const city = findCity();
      if (city) {
        const proper = city.charAt(0).toUpperCase() + city.slice(1);
        const cities = ['Paris', 'Lyon', 'Marseille', 'Nice'];
        const otherCities = cities.filter(c => c !== proper);
        q.push(addQuestion('Quelle ville est mentionnée ?', [proper, ...otherCities.slice(0, 3)], proper));
      }
    } else if (has("l'année prochaine") || has('année prochaine')) {
      q.push(addQuestion('Quand cela aura-t-il lieu ?', ['hier', 'aujourd\'hui', 'demain', "l'année prochaine"], "l'année prochaine"));
      const city = findCity();
      if (city) {
        const proper = city.charAt(0).toUpperCase() + city.slice(1);
        const cities = ['Paris', 'Lyon', 'Marseille', 'Nice'];
        const otherCities = cities.filter(c => c !== proper);
        q.push(addQuestion('Quelle ville est mentionnée ?', [proper, ...otherCities.slice(0, 3)], proper));
      }
    }

    // Market/Shopping narrative (buying items at marché)
    if (has('marché') || (has('achètent') && (has('fruits') || has('pain')))) {
      // Day
      if (has('samedi')) q.push(addQuestion('Quel jour sommes-nous ?', ['lundi', 'mardi', 'vendredi', 'samedi'], 'samedi'));
      // With whom
      const withWho = has('mère') ? 'avec sa mère' : 'avec ses amis';
      q.push(addQuestion('Avec qui Clara va-t-elle au marché ?', ['avec sa mère', 'avec son père', 'avec ses amis', 'avec sa sœur'], withWho));
      // What do they buy
      if (has('fruits') || has('pain')) {
        const bought = has('fruits') && has('pain') ? 'des fruits et du pain' : has('fruits') ? 'des fruits' : 'du pain';
        q.push(addQuestion('Qu’achètent-elles au marché ?', ['des vêtements', 'des livres', 'des fruits et du pain', 'des fleurs'], bought));
      }
      // Afternoon activity
      if (has('après-midi') || has('étudie')) {
        q.push(addQuestion('Qu’est-ce que Clara fait l’après-midi ?', ['elle travaille', 'elle étudie le français', 'elle dort', 'elle voyage'], 'elle étudie le français'));
        const withWhom = has('amis') ? 'avec ses amis' : 'seule';
        q.push(addQuestion('Avec qui Clara étudie-t-elle ?', ['avec ses amis', 'avec sa mère', 'avec son frère', 'avec le professeur'], withWhom));
      }
    }

    // Shopping / Directions (store directions/price)
    if (has('combien') || has('coûte') || findPrice()) {
      const price = findPrice();
      if (price) {
        const priceNum = price.match(/\d+/)?.[0] || '10';
        const options = [`${priceNum} euros`, '5 euros', '20 euros', '30 euros'].filter((v, i, arr) => arr.indexOf(v) === i);
        q.push(addQuestion('Quel est le prix ?', options, price));
      }
    }
    if ((has('tournez') || has('tout droit') || has('gare')) && (has('où est') || has('excusez'))) {
      // Only generate if it's a directions question
      if (has('gare')) {
        q.push(addQuestion('Où la personne veut-elle aller ?', ['à la gare', 'au supermarché', 'à la bibliothèque', 'au cinéma'], 'à la gare'));
      }
      if (has('tournez') || has('tout droit')) {
        if (has('gauche')) {
          q.push(addQuestion('Quelle direction est donnée ?', ['à gauche', 'à droite', 'tout droit', 'en arrière'], 'à gauche'));
        } else if (has('droite')) {
          q.push(addQuestion('Quelle direction est donnée ?', ['à gauche', 'à droite', 'tout droit', 'en arrière'], 'à droite'));
        } else if (has('tout droit')) {
          q.push(addQuestion('Quelle direction est donnée ?', ['à gauche', 'à droite', 'tout droit', 'en arrière'], 'tout droit'));
        }
      }
    }
    if (has('chemise') || has('veste') || has('pantalon')) {
      const item = has('chemise') ? 'une chemise' : has('veste') ? 'une veste' : 'un pantalon';
      q.push(addQuestion('Quel article est mentionné ?', [item, 'une jupe', 'un manteau', 'des chaussures'], item));
    }

    // Routines / Time - only if specific routine actions are mentioned
    if (has('je me lève')) {
      const time = findTime();
      if (time) {
        q.push(addQuestion('À quelle heure la personne se lève-t-elle ?', [time, '7h', '8h', '9h'], time));
      }
    }
    if (has('petit déjeuner')) {
      const time = findTime();
      if (time) {
        q.push(addQuestion('À quelle heure la personne prend-elle son petit déjeuner ?', [time, '7h', '8h', '9h'], time));
      } else {
        q.push(addQuestion('Quel repas est mentionné ?', ['petit déjeuner', 'déjeuner', 'goûter', 'dîner'], 'petit déjeuner'));
      }
    }
    if (has('dîner') || has('diner') || has('dînons') || has('dinons')) {
      const time = findTime();
      if (time) {
        q.push(addQuestion('À quelle heure la personne dîne-t-elle ?', [time, '19h', '20h', '21h'], time));
      } else {
        q.push(addQuestion('Quel repas est mentionné ?', ['petit déjeuner', 'déjeuner', 'goûter', 'dîner'], 'dîner'));
      }
    }
    // Evening routines - "le soir"
    if (has('le soir')) {
      if (has('faisons la cuisine') || has('cuisine')) {
        q.push(addQuestion('Qu\'est-ce que la personne fait le soir ?', ['elle fait la cuisine et dîne', 'elle travaille', 'elle fait du sport', 'elle voyage'], 'elle fait la cuisine et dîne'));
      }
      if (has('ensemble') && (has('dînons') || has('diner'))) {
        q.push(addQuestion('Avec qui la personne dîne-t-elle ?', ['avec sa famille', 'seule', 'avec ses amis', 'avec ses collègues'], 'avec sa famille'));
      }
      if (has('lis un livre') || has('lit un livre') || (has('lis') && has('livre'))) {
        q.push(addQuestion('Qu\'est-ce que la personne fait après le dîner ?', ['elle lit un livre', 'elle regarde la télé', 'elle fait du sport', 'elle voyage'], 'elle lit un livre'));
      }
      if (has('me repose') || has('repose')) {
        q.push(addQuestion('Que fait la personne après le dîner ?', ['elle se repose', 'elle travaille', 'elle fait du sport', 'elle voyage'], 'elle se repose'));
      }
    }
    // Going to bed
    if (has('je me couche') || has('me couche') || has('couche')) {
      const time = findTime();
      if (time) {
        q.push(addQuestion('À quelle heure la personne se couche-t-elle ?', [time, '21h', '22h', '23h'], time));
      } else {
        q.push(addQuestion('Que fait la personne le soir ?', ['elle se couche', 'elle travaille', 'elle fait du sport', 'elle voyage'], 'elle se couche'));
      }
    }
    // Reading a book
    if (has('lis un livre') || has('lit un livre') || (has('lis') && has('livre'))) {
      q.push(addQuestion('Qu\'est-ce que la personne fait ?', ['elle lit un livre', 'elle regarde la télé', 'elle fait du sport', 'elle voyage'], 'elle lit un livre'));
    }

    // Numbers / Family / Phone (A1 numbers reading)
    if (has('ans') || has('famille') || hasPhone()) {
      const age = findAgeWord();
      if (age) {
        q.push(addQuestion('Quel âge a la personne ?', ['quinze ans', 'vingt ans', 'dix-huit ans', 'douze ans'], age));
      }
      const fam = findFamilyCount();
      if (fam) {
        q.push(addQuestion('Combien de personnes dans sa famille ?', ['deux', 'trois', 'quatre', 'cinq'], fam));
      }
      if (hasPhone()) {
        const start = phoneStart() || 'zéro-un';
        q.push(addQuestion('Par quoi commence le numéro de téléphone ?', ['zéro-un', 'un-zéro', 'zéro-deux', 'deux-zéro'], start));
      }
    }

    // Articles / negation
    if (has("ne prend pas") || has("n'achète pas") || has('du ') || has('de la ') || has("de l'")) {
      if (has("n'achète pas")) q.push(addQuestion("Qu'est-ce que la personne n'achète pas ?", ['du pain', 'des fruits', 'du fromage', 'du café'], 'du pain'));
      if (has('du café')) q.push(addQuestion('Qu\'est-ce que la personne boit ?', ['du jus', 'du thé', 'du café', 'de l\'eau'], 'du café'));
    }

    // Time / plans - only if specific time expressions are present
    if (has('quelle heure') && findTime()) {
      const time = findTime();
      if (has('école') || has('cours')) {
        q.push(addQuestion('À quelle heure la personne va-t-elle à l\'école ?', [time, '7h', '8h', '9h'], time));
      } else if (has('devoirs')) {
        q.push(addQuestion('À quelle heure la personne fait-elle ses devoirs ?', [time, '18h', '19h', '20h'], time));
      } else if (has('dîner') || has('diner')) {
        q.push(addQuestion('À quelle heure la personne dîne-t-elle ?', [time, '19h', '20h', '21h'], time));
      } else {
        q.push(addQuestion('À quelle heure ?', [time, '18h', '19h', '20h'], time));
      }
    }

    // Person info readings (introductions)
    if (/je m'appelle\s+/i.test(t)) {
      const m = t.match(/je m'appelle\s+([a-zàâçéèêëîïôûùüÿñæœ'\-]+)/i);
      const name = m ? m[1].replace(/[^a-zàâçéèêëîïôûùüÿñæœ'\-]/gi, '') : 'Marie';
      q.push(addQuestion("Quel est le nom de la personne ?", ['Marie', 'Paul', 'Sophie', 'Clara'], name.charAt(0).toUpperCase() + name.slice(1)));
    }
    if (/(j'habite|je vis)\s+à\s+/i.test(t)) {
      const m = t.match(/(j'habite|je vis)\s+à\s+([a-zàâçéèêëîïôûùüÿñæœ\-]+)/i);
      const c = m ? m[2] : (findCity() || 'paris');
      const proper = c.charAt(0).toUpperCase() + c.slice(1);
      q.push(addQuestion('Dans quelle ville habite la personne ?', ['Paris', 'Lyon', 'Marseille', 'Nice'], proper));
    }
    if (/je suis\s+(étudiant|étudiante|médecin|professeure?|professeur)/i.test(t)) {
      const m = t.match(/je suis\s+([a-zàâçéèêëîïôûùüÿñæœ]+)/i);
      const occ = m ? m[1] : 'étudiant';
      q.push(addQuestion('Quelle est la situation/activité de la personne ?', ['étudiant', 'médecin', 'professeur', 'ingénieur'], occ));
    }

    // Fallback: ensure at least 2 questions are generated for all readings
    if (q.length < 2) {
      const c = findCity();
      if (c) {
        const proper = c.charAt(0).toUpperCase() + c.slice(1);
        const cities = ['Paris', 'Lyon', 'Marseille', 'Nice'];
        const otherCities = cities.filter(city => city !== proper);
        q.push(addQuestion('Dans quelle ville ?', [proper, ...otherCities.slice(0, 3)], proper));
      }
      // Extract name if present
      if (/je m'appelle\s+([a-zàâçéèêëîïôûùüÿñæœ'\-]+)/i.test(text)) {
        const m = text.match(/je m'appelle\s+([a-zàâçéèêëîïôûùüÿñæœ'\-]+)/i);
        const name = m ? m[1].replace(/[^a-zàâçéèêëîïôûùüÿñæœ'\-]/gi, '') : null;
        if (name) {
          const properName = name.charAt(0).toUpperCase() + name.slice(1);
          q.push(addQuestion('Quel est le nom de la personne ?', [properName, 'Paul', 'Sophie', 'Clara'], properName));
        }
      }
      // Extract places if mentioned
      if (has('marché')) {
        q.push(addQuestion('Où va la personne ?', ['au marché', 'au supermarché', 'à la bibliothèque', 'au cinéma'], 'au marché'));
      } else if (has('gare')) {
        q.push(addQuestion('Où veut la personne aller ?', ['à la gare', 'au supermarché', 'à la bibliothèque', 'au cinéma'], 'à la gare'));
      } else if (has('restaurant')) {
        q.push(addQuestion('Où va la personne ?', ['au restaurant', 'au café', 'au parc', 'au musée'], 'au restaurant'));
      }
      // Extract activities
      if (has('lit') || has('lis')) {
        q.push(addQuestion('Qu\'est-ce que la personne fait ?', ['elle lit', 'elle travaille', 'elle fait du sport', 'elle voyage'], 'elle lit'));
      }
      if (has('travaille') || has('travail')) {
        q.push(addQuestion('Que fait la personne ?', ['elle travaille', 'elle étudie', 'elle fait du sport', 'elle voyage'], 'elle travaille'));
      }
      if (has('étudie') || has('étudier')) {
        q.push(addQuestion('Que fait la personne ?', ['elle étudie', 'elle travaille', 'elle fait du sport', 'elle voyage'], 'elle étudie'));
      }
      // Extract times mentioned
      const time = findTime();
      if (time) {
        if (has('couche')) {
          q.push(addQuestion('À quelle heure la personne se couche-t-elle ?', [time, '21h', '22h', '23h'], time));
        } else if (has('lève')) {
          q.push(addQuestion('À quelle heure la personne se lève-t-elle ?', [time, '7h', '8h', '9h'], time));
        } else {
          q.push(addQuestion('À quelle heure ?', [time, '18h', '19h', '20h'], time));
        }
      }
      // Extract time of day
      if (has('le matin')) {
        q.push(addQuestion('Quand cela se passe-t-il ?', ['le matin', 'l\'après-midi', 'le soir', 'la nuit'], 'le matin'));
      } else if (has('l\'après-midi') || has('après-midi')) {
        q.push(addQuestion('Quand cela se passe-t-il ?', ['le matin', 'l\'après-midi', 'le soir', 'la nuit'], 'l\'après-midi'));
      } else if (has('le soir')) {
        q.push(addQuestion('Quand cela se passe-t-il ?', ['le matin', 'l\'après-midi', 'le soir', 'la nuit'], 'le soir'));
      }
    }
    
    // Final safety: if still no questions, generate at least 2 based on text content
    if (q.length === 0) {
      // Try to extract any meaningful content
      if (has('ensemble')) {
        q.push(addQuestion('Avec qui la personne fait-elle cette activité ?', ['avec sa famille', 'seule', 'avec ses amis', 'avec ses collègues'], 'avec sa famille'));
      }
      if (has('ensuite') || has('puis')) {
        q.push(addQuestion('Y a-t-il une activité suivante ?', ['oui', 'non', 'peut-être', 'je ne sais pas'], 'oui'));
      }
      // Generic fallback only if absolutely nothing else works
      if (q.length === 0) {
        q.push(addQuestion('Quel est le sujet principal du texte ?', ['routine quotidienne', 'voyage', 'travail', 'sport'], 'routine quotidienne'));
        q.push(addQuestion('Quand se passe cette activité ?', ['le matin', 'l\'après-midi', 'le soir', 'la nuit'], has('soir') ? 'le soir' : 'le matin'));
      }
    }

    return q.slice(0, 4); // keep 4 questions per reading by default
  };

  const normalizeReadings = () => {
    const base = lesson.readings
      ? lesson.readings
      : lesson.reading
        ? [lesson.reading]
        : generateReadingsForLesson(lesson);

    const extras = [
      {
        text:
          "Je m'appelle Paul. Je suis professeur et j'habite à Lyon. Le matin, je bois un café et je lis le journal. J'aime la musique et la cuisine française.",
      },
      {
        text:
          "Nous sommes samedi. Clara va au marché avec sa mère. Elles achètent des fruits et du pain. L'après-midi, Clara étudie le français avec ses amis.",
      }
    ];

    // Always append a couple extras to ensure multiple practices
    const withQuestions = base.map(r => {
      let questions = (r.questions && r.questions.length > 0 && r.questions[0].options)
        ? r.questions
        : createMCQs(r.text);
      // Safety: ensure at least 2 questions
      if (!questions || questions.length === 0) {
        questions = createMCQs(r.text || '');
      }
      if (!questions || questions.length === 0) {
        // Final fallback: generate basic questions
        questions = [
          { fr: 'Quel est le sujet principal du texte ?', en: 'What is the main topic of the text?', options: [{ fr: 'routine quotidienne' }, { fr: 'voyage' }, { fr: 'travail' }, { fr: 'sport' }], correctIndex: 0 },
          { fr: 'Quand se passe cette activité ?', en: 'When does this activity take place?', options: [{ fr: 'le matin' }, { fr: 'l\'après-midi' }, { fr: 'le soir' }, { fr: 'la nuit' }], correctIndex: 2 }
        ];
      }
      return {
        ...r,
        translation: r.translation,
        questions
      };
    });

    const extraWithQs = extras.map(r => ({ ...r, translation: generateTranslation(r.text), questions: createMCQs(r.text) }));

    return [...withQuestions, ...extraWithQs];
  };

  const readings = normalizeReadings();
  const currentReading = readings[currentIndex];
  const totalReadings = readings.length;
  const isLast = currentIndex === totalReadings - 1;

  // Initialize score for current reading
  useEffect(() => {
    if (!scores[currentIndex] && currentReading?.questions?.length) {
      setScores(prev => ({ ...prev, [currentIndex]: { total: currentReading.questions.length, correct: 0 } }));
    }
  }, [currentIndex]);

  // Helpers: split sentences and simple translation (fallback)
  const splitSentences = (text = '') => {
    const parts = text
      .replace(/\n/g, ' ')
      .split(/(?<=[\.!\?])\s+/)
      .filter(Boolean);
    return parts;
  };

  const sentences = splitSentences(currentReading.text);

  // Speaking controls with sentence highlighting
  const clearSpeakTimer = () => {
    if (speakTimerRef.current) {
      clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
  };

  const speakFrom = (idx) => {
    if (idx >= sentences.length) {
      setIsSpeaking(false);
      setCurrentSentenceIdx(-1);
      clearSpeakTimer();
      return;
    }
    setCurrentSentenceIdx(idx);
    const text = sentences[idx];
    clearSpeakTimer();
    Speech.speak(text, {
      language: 'fr',
      rate: 0.9,
      onDone: () => speakFrom(idx + 1),
      onStopped: () => {
        setIsSpeaking(false);
        setCurrentSentenceIdx(-1);
        clearSpeakTimer();
      },
      onError: () => {
        setIsSpeaking(false);
        setCurrentSentenceIdx(-1);
        clearSpeakTimer();
      }
    });
    // Fallback timer for platforms/browsers where onDone doesn't fire reliably
    const words = (text || '').split(/\s+/).filter(Boolean).length;
    const punctExtra = /[,:;]$/.test((text || '').trim()) ? 250 : 0;
    const estMs = Math.max(1000, Math.min(8000, Math.round(words * 420) + punctExtra)); // ~0.42s per word, min 1s, max 8s
    speakTimerRef.current = setTimeout(() => speakFrom(idx + 1), estMs + 250);
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      Speech.stop();
      setIsSpeaking(false);
      setCurrentSentenceIdx(-1);
      clearSpeakTimer();
    } else {
      setIsSpeaking(true);
      speakFrom(0);
    }
  };

  useEffect(() => {
    return () => {
      try { Speech.stop(); } catch (_) {}
      clearSpeakTimer();
    };
  }, []);

  const handleChoice = (qIdx, optIdx) => {
    const key = `${currentIndex}-${qIdx}`;
    if (results[key] !== undefined) return;
    const q = currentReading.questions[qIdx];
    const correct = optIdx === q.correctIndex;
    setUserAnswers({ ...userAnswers, [key]: optIdx });
    setResults({ ...results, [key]: correct });
    const prev = scores[currentIndex] || { total: currentReading.questions.length, correct: 0 };
    setScores({ ...scores, [currentIndex]: { ...prev, correct: prev.correct + (correct ? 1 : 0) } });
    if (correct) Alert.alert('Excellent! 🎉', 'Bonne réponse!', [{ text: 'Continue' }]);
    else Alert.alert('Incorrect ❌', 'Essayez encore! (La bonne réponse est mise en évidence)', [{ text: 'Continue' }]);
  };

  const handleNext = () => {
    if (isLast) {
      // Aggregate
      let correct = 0;
      let total = 0;
      Object.values(scores).forEach(s => { correct += s.correct || 0; total += s.total || 0; });
      setFinalScore({ correct, total, percentage: total > 0 ? Math.round((correct / total) * 100) : 0 });
      setCompleted(true);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  if (completed && finalScore) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.completionMessage}>
          <Text style={styles.completionIcon}>📖</Text>
          <Text style={[styles.completionTitle, { color: theme.colors.text }]}>Reading Practice Complete!</Text>
          <Text style={[styles.completionScore, { color: theme.colors.text }]}>{finalScore.correct} / {finalScore.total}</Text>
          <Text style={[styles.completionPercentage, { color: theme.colors.success }]}>{finalScore.percentage}%</Text>
          <TouchableOpacity style={[styles.backButton, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>Back to Lesson</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Progress */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>Practice {currentIndex + 1} of {totalReadings}</Text>
        <View style={styles.progressBar}><View style={[styles.progressFill, { width: `${((currentIndex + 1) / totalReadings) * 100}%` }]} /></View>
      </View>

      {/* Reading Text */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📖 Reading</Text>
        <View style={styles.readingBox}>
          <View style={styles.readHeader}>
            <TouchableOpacity style={styles.audioButton} onPress={handleToggleSpeak}>
              <Text style={styles.audioIcon}>🔊</Text>
              <Text style={styles.audioText}>{isSpeaking ? 'Arrêt' : 'Écouter'}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.readingText}>
            {sentences.map((s, i) => (
              <Text key={i} style={i === currentSentenceIdx ? styles.highlightSentence : null}>
                {s} 
              </Text>
            ))}
          </Text>
          { (currentReading.translation || generateTranslation(currentReading.text)) ? (
            <View style={styles.translationBox}>
              <Text style={styles.translationLabel}>Translation:</Text>
              <Text style={styles.translationText}>{currentReading.translation || generateTranslation(currentReading.text)}</Text>
            </View>
          ) : null }
        </View>
      </View>

      {/* Questions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📝 Questions</Text>
        {currentReading.questions && currentReading.questions.length > 0 ? (
          currentReading.questions.map((q, qIdx) => {
          const key = `${currentIndex}-${qIdx}`;
          const answered = results[key] !== undefined;
          const isCorrect = results[key] === true;
          return (
            <View key={qIdx} style={styles.questionCard}>
              <Text style={styles.questionFr}>{q.fr}</Text>
              {q.en ? <Text style={styles.questionEn}>{q.en}</Text> : null}
              <View style={{ marginTop: 10 }}>
                {q.options && q.options.map((opt, optIdx) => {
                  const selected = userAnswers[key] === optIdx;
                  const showCorrect = answered && optIdx === q.correctIndex;
                  const showIncorrect = answered && selected && optIdx !== q.correctIndex;
                  return (
                    <TouchableOpacity
                      key={optIdx}
                      style={[
                        styles.optionRow,
                        selected && !answered && styles.optionRowSelected,
                        showCorrect && styles.optionRowCorrect,
                        showIncorrect && styles.optionRowIncorrect
                      ]}
                      onPress={() => !answered && handleChoice(qIdx, optIdx)}
                    >
                      <View style={[styles.checkbox, selected && styles.checkboxSelected]} />
                      <Text style={styles.optionText}>{opt.fr || String(opt)}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          );
        })) : (
          <View style={styles.questionCard}>
            <Text style={styles.questionFr}>Aucune question disponible pour ce texte.</Text>
            <Text style={styles.questionEn}>No questions available for this text.</Text>
          </View>
        )}
      </View>

      {/* Navigation */}
      <View style={styles.navigationRow}>
        <TouchableOpacity
          style={[styles.navButton, currentIndex === 0 && styles.navButtonDisabled]}
          disabled={currentIndex === 0}
          onPress={() => setCurrentIndex(currentIndex - 1)}
        >
          <Text style={styles.navButtonText}>←</Text>
        </TouchableOpacity>
        <View style={{ width: 12 }} />
        <TouchableOpacity style={[styles.navButtonPrimary]} onPress={handleNext}>
          <Text style={styles.navButtonPrimaryText}>{isLast ? 'Finish' : 'Next'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function getDefaultPrompts() {
  return [
    { fr: "Comment vous appelez-vous?", en: "What is your name?", expected: "je m'appelle", pattern: "^\t*je m'appelle\s+.+$", correctExample: "Je m'appelle Marie", alternatives: ["moi c'est", "mon nom est"] },
    { fr: "D'où venez-vous?", en: "Where are you from?", expected: "je viens", pattern: "^(je viens|je suis)\s+(de|du|des|d')\s+.+$", correctExample: "Je viens de Paris", alternatives: ["je suis de", "je viens de"] },
    { fr: "Où habitez-vous?", en: "Where do you live?", expected: "j'habite", pattern: "^(j'habite|je vis)\s+(à|a|au|aux|en|dans)\s+.+$", correctExample: "J'habite à Lyon", alternatives: ["je vis", "j'habite à"] },
    { fr: "Quel âge avez-vous?", en: "How old are you?", expected: "j'ai", pattern: "^j'ai\s+\d+\s*(ans)?$|^j'ai\s+(dix|vingt|trente|quarante|cinquante).*$", correctExample: "J'ai vingt ans", alternatives: ["mon âge", "j'ai vingt"] },
    { fr: "Qu'est-ce que vous aimez faire?", en: "What do you like to do?", expected: "j'aime", pattern: "^j'aime\s+.+$", correctExample: "J'aime lire et voyager", alternatives: ["je préfère", "j'adore"] },

    // New dialogs (A1-friendly)
    { fr: "Quelle est votre profession?", en: "What is your job?", expected: "je suis", pattern: "^je suis\s+.+$", correctExample: "Je suis étudiant(e)", alternatives: ["je travaille comme", "mon métier est"] },
    { fr: "Quelle heure est-il? (donnez l'heure)", en: "What time is it? (answer with the time)", expected: "il est", pattern: "^il est\s+\d{1,2}h(\d{2})?$|^il est\s+(une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze).*$", correctExample: "Il est huit heures", alternatives: [] },
    { fr: "Combien ça coûte? (donnez un prix)", en: "How much is it? (answer with a price)", expected: "ça coûte", pattern: "^(ça coûte|c'est)\s+\d+\s*(€|euros)?$", correctExample: "Ça coûte 5 euros", alternatives: ["c'est"] },
    { fr: "Où est le supermarché? (donnez une direction simple)", en: "Where is the supermarket? (give a simple direction)", expected: "c'est", pattern: "^(c'est|il est|elle est)\s+(à|au|aux|en|sur|près|loin|tout droit).+$", correctExample: "C'est tout droit puis à gauche", alternatives: [] },
    { fr: "Avez-vous des frères ou sœurs?", en: "Do you have brothers or sisters?", expected: "j'ai", pattern: "^j'ai\s+(un|une|deux|trois|des|\n+)\s+(frère|soeur|frères|soeurs).*$|^je n'ai pas\s+de\s+(frère|soeur|frères|soeurs).*$", correctExample: "J'ai une soeur", alternatives: ["je n'ai pas de"] },
    { fr: "Qu'est-ce que vous mangez au petit déjeuner?", en: "What do you eat for breakfast?", expected: "je mange", pattern: "^(je mange|je prends)\s+.+$", correctExample: "Je mange du pain et je bois du café", alternatives: ["je prends"] },
    { fr: "Quelle est votre adresse e-mail?", en: "What is your email address?", expected: "mon e-mail", pattern: "^(mon e-mail|mon email|mon adresse e-mail|mon adresse email).+$", correctExample: "Mon e-mail est nom@example.com", alternatives: [] },
    { fr: "Quel est votre numéro de téléphone?", en: "What is your phone number?", expected: "mon numéro", pattern: "^(mon numéro|mon numéro de téléphone|c'est le)\s+.+$", correctExample: "Mon numéro est 06 12 34 56 78", alternatives: ["c'est le"] },
    { fr: "Quelle est la date aujourd'hui?", en: "What is today's date?", expected: "nous sommes", pattern: "^(nous sommes|on est|c'est le)\s+.+$", correctExample: "Nous sommes le 5 mai", alternatives: ["on est", "c'est le"] },
    { fr: "Quel temps fait-il aujourd'hui?", en: "How's the weather today?", expected: "il fait", pattern: "^(il fait|il y a)\s+.+$", correctExample: "Il fait beau", alternatives: ["il y a"] },
    { fr: "À quelle heure vous levez-vous?", en: "What time do you get up?", expected: "je me lève", pattern: "^je me lève\s+\d{1,2}h(\d{2})?$|^je me lève\s+(tôt|tard).*$", correctExample: "Je me lève à 7h", alternatives: [] },
  ];
}

// Generate readings tailored to the lesson's grammar topic when none are provided
function generateReadingsForLesson(lesson) {
  const title = (lesson?.title || '').toLowerCase();
  const readings = [];
  const push = (fr, en) => readings.push({ text: fr, translation: en });

  if (title.includes('passé composé')) {
    push(
      "Hier, j'ai visité le musée avec mes amis. Nous avons pris des photos et nous avons acheté des souvenirs. Le soir, je suis rentré tard et je me suis couché rapidement.",
      'Yesterday, I visited the museum with my friends. We took photos and bought souvenirs. In the evening, I returned home late and went to bed quickly.'
    );
    push(
      "La semaine dernière, elle est allée à Lyon. Elle a vu sa famille et ils ont dîné au restaurant. Ils ont beaucoup parlé et ont passé une bonne soirée.",
      'Last week, she went to Lyon. She saw her family and they had dinner at a restaurant. They talked a lot and had a good evening.'
    );
  } else if (title.includes('future') || title.includes('futur')) {
    push(
      "Demain, je prendrai le train à 9h et j'arriverai à Marseille à midi. Nous visiterons le port et nous mangerons du poisson frais.",
      'Tomorrow, I will take the train at 9 a.m. and arrive in Marseille at noon. We will visit the harbor and eat fresh fish.'
    );
    push(
      "L'année prochaine, nous irons en vacances à la montagne. Je ferai des randonnées et mes amis apprendront à skier.",
      'Next year, we will go on holiday to the mountains. I will go hiking and my friends will learn to ski.'
    );
  } else if (title.includes('shopping') || title.includes('directions')) {
    push(
      "Au magasin, je voudrais une chemise bleue. Combien ça coûte? — Vingt euros. D'accord, je la prends. Ensuite, allez tout droit, puis tournez à gauche pour la caisse.",
      'At the store, I would like a blue shirt. How much does it cost? — Twenty euros. Okay, I will take it. Then go straight, then turn left for the checkout.'
    );
    push(
      "Excusez-moi, où est la gare? — C'est tout droit puis à droite après le pont. — Merci beaucoup! — De rien.",
      'Excuse me, where is the station? — It is straight ahead and then right after the bridge. — Thank you very much! — You are welcome.'
    );
  } else if (title.includes('daily routines') || title.includes('routine')) {
    push(
      "Je me lève à sept heures, je prends une douche et je prends mon petit déjeuner. Je vais au travail à huit heures et je rentre à la maison à dix-huit heures.",
      'I get up at seven o’clock, take a shower and have breakfast. I go to work at eight o’clock and return home at six p.m.'
    );
    push(
      "Le soir, nous faisons la cuisine et nous dînons ensemble. Ensuite, je me repose, je lis un livre et je me couche vers onze heures.",
      'In the evening, we cook and eat dinner together. Then I relax, read a book and go to bed around eleven o’clock.'
    );
  } else if (title.includes('articles') || title.includes('negation')) {
    push(
      "Au café, je prends du café et de la tarte aux pommes. Mon ami ne prend pas de sucre. La serveuse apporte les boissons et les desserts.",
      'At the café, I have some coffee and apple pie. My friend does not take any sugar. The waitress brings the drinks and desserts.'
    );
    push(
      "Je n'achète pas de pain aujourd'hui, mais j'achète des fruits. Le marchand a des oranges, des pommes et de l'eau fraîche.",
      "I'm not buying any bread today, but I'm buying some fruit. The vendor has oranges, apples and fresh water."
    );
  } else if (title.includes('time') || title.includes('plans')) {
    push(
      "Quelle heure est-il? — Il est huit heures et demie. Le cours commence à neuf heures, alors nous partons dans dix minutes.",
      'What time is it? — It is half past eight. The class starts at nine o’clock, so we are leaving in ten minutes.'
    );
    push(
      "Ce soir, on se retrouve à dix-neuf heures devant le cinéma. Le film finit à vingt-et-une heures.",
      'This evening, we are meeting at 7 p.m. in front of the cinema. The film ends at 9 p.m.'
    );
  } else {
    push(
      "Bonjour! Je m'appelle Marie. Je suis étudiante et j'habite à Paris. J'aime le sport et la lecture.",
      'Hello! My name is Marie. I am a student and I live in Paris. I like sports and reading.'
    );
  }

  return readings;
}

const createStyles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  section: { backgroundColor: theme.colors.surface, padding: 20, marginTop: 10, marginHorizontal: 10, borderRadius: 15, borderWidth: 1, borderColor: theme.colors.border },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: theme.colors.text, marginBottom: 10 },
  readingBox: { backgroundColor: theme.colors.readingBox, borderColor: theme.colors.readingBorder, borderWidth: 1, borderRadius: 10, padding: 14 },
  readingText: { fontSize: 16, lineHeight: 24, color: theme.colors.text },
  highlightSentence: { backgroundColor: theme.colors.highlightSentence },
  readHeader: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 8 },
  audioButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '30' : '#EEF2FF', borderColor: theme.colors.primary, borderWidth: 1, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6 },
  audioIcon: { fontSize: 16, marginRight: 6 },
  audioText: { color: theme.colors.primary, fontWeight: '600' },
  translationBox: { marginTop: 10, backgroundColor: theme.colors.translationBox, borderRadius: 8, borderWidth: 1, borderColor: theme.colors.translationBorder, padding: 10 },
  translationLabel: { fontSize: 14, fontWeight: '600', color: theme.colors.success, marginBottom: 4 },
  translationText: { fontSize: 14, color: theme.colors.textSecondary, fontStyle: 'italic', lineHeight: 20 },
  progressContainer: { backgroundColor: theme.colors.surface, padding: 15, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  progressText: { fontSize: 14, color: theme.colors.textSecondary, marginBottom: 8 },
  progressBar: { height: 6, backgroundColor: theme.colors.border, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: theme.colors.primary },
  questionCard: { backgroundColor: theme.colors.background, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 10, padding: 12, marginBottom: 10 },
  questionFr: { fontSize: 16, fontWeight: '600', color: theme.colors.text },
  questionEn: { fontSize: 13, color: theme.colors.textSecondary, fontStyle: 'italic', marginTop: 2 },
  optionRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border, padding: 10, borderRadius: 8, marginBottom: 8 },
  optionRowSelected: { borderColor: theme.colors.primary, backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '30' : '#EEF2FF' },
  optionRowCorrect: { borderColor: theme.colors.success, backgroundColor: theme.mode === 'dark' ? theme.colors.success + '30' : '#D1FAE5' },
  optionRowIncorrect: { borderColor: theme.colors.error, backgroundColor: theme.mode === 'dark' ? theme.colors.error + '30' : '#FEE2E2' },
  checkbox: { width: 18, height: 18, borderRadius: 4, borderWidth: 2, borderColor: theme.colors.border, marginRight: 10, backgroundColor: theme.colors.surface },
  checkboxSelected: { borderColor: theme.colors.primary, backgroundColor: theme.colors.primary },
  optionText: { fontSize: 15, color: theme.colors.text },
  navigationRow: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  navButton: { width: 50, height: 50, backgroundColor: theme.colors.surface, borderRadius: 25, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: theme.colors.border },
  navButtonDisabled: { opacity: 0.5 },
  navButtonText: { color: theme.colors.textSecondary, fontSize: 20, fontWeight: '700' },
  navButtonPrimary: { flex: 1, backgroundColor: theme.colors.primary, padding: 14, borderRadius: 12, alignItems: 'center' },
  navButtonPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  completionMessage: { backgroundColor: theme.colors.surface, margin: 20, borderRadius: 16, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
  completionIcon: { fontSize: 64, marginBottom: 10 },
  completionTitle: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  completionScore: { fontSize: 20 },
  completionPercentage: { fontSize: 18, marginBottom: 14 },
  backButton: { padding: 14, borderRadius: 12 },
  backButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});


