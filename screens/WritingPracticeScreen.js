import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

// A1 Writing Practice Tasks
const getA1WritingTasks = () => [
  {
    id: 1,
    type: 'form',
    title: 'Personal Information Form',
    instruction: {
      fr: "Remplissez ce formulaire avec vos informations personnelles (nom, prénom, adresse, nationalité).",
      en: "Fill in this form with your personal information (name, address, nationality)."
    },
    formFields: [
      { label: 'Nom (Last Name)', key: 'nom', required: true, placeholder: 'Ex: Martin' },
      { label: 'Prénom (First Name)', key: 'prenom', required: true, placeholder: 'Ex: Marie' },
      { label: 'Adresse (Address)', key: 'adresse', required: true, placeholder: 'Ex: 15 rue de la Paix' },
      { label: 'Ville (City)', key: 'ville', required: true, placeholder: 'Ex: Paris' },
      { label: 'Code postal (Postal Code)', key: 'codePostal', required: true, placeholder: 'Ex: 75001' },
      { label: 'Nationalité (Nationality)', key: 'nationalite', required: true, placeholder: 'Ex: française, américaine' }
    ],
    tips: [
      "Use correct French format for address",
      "Nationality: française (f), français (m), américaine (f), américain (m)",
      "Fill all required fields"
    ]
  },
  {
    id: 2,
    type: 'message',
    title: 'Short Message to a Friend',
    instruction: {
      fr: "Écrivez un message court à un ami pour lui dire bonjour et lui demander comment il va.",
      en: "Write a short message to a friend to say hello and ask how they are."
    },
    tips: [
      "Use informal language (tu)",
      "Simple sentences",
      "Keep it brief (20-30 words)"
    ],
    example: "Salut!\n\nComment vas-tu? Moi, je vais bien. À bientôt!\n\nMarie"
  },
  {
    id: 3,
    type: 'postcard',
    title: 'Simple Postcard',
    instruction: {
      fr: "Écrivez une carte postale simple pour dire que vous êtes en vacances.",
      en: "Write a simple postcard to say you are on vacation."
    },
    tips: [
      "Start with: Bonjour/Salut",
      "Say where you are",
      "Keep it simple (20-30 words)"
    ],
    example: "Bonjour,\n\nJe suis en vacances à Paris. C'est très beau ici! Je vais bien.\n\nÀ bientôt,\nMarie"
  },
  {
    id: 4,
    type: 'message',
    title: 'Invitation Message',
    instruction: {
      fr: "Écrivez un message court pour inviter un ami à une fête.",
      en: "Write a short message to invite a friend to a party."
    },
    tips: [
      "Use informal language (tu)",
      "Include: date, time, place",
      "Keep it simple (25-35 words)"
    ],
    example: "Salut!\n\nTu viens à ma fête samedi à 19h? C'est chez moi. J'espère te voir!\n\nMarie"
  },
  {
    id: 5,
    type: 'form',
    title: 'Registration Form',
    instruction: {
      fr: "Remplissez ce formulaire d'inscription avec vos coordonnées.",
      en: "Fill in this registration form with your contact details."
    },
    formFields: [
      { label: 'Nom (Last Name)', key: 'nom', required: true, placeholder: 'Ex: Dupont' },
      { label: 'Prénom (First Name)', key: 'prenom', required: true, placeholder: 'Ex: Jean' },
      { label: 'Date de naissance (Date of Birth)', key: 'dateNaissance', placeholder: 'JJ/MM/AAAA', required: true },
      { label: 'Nationalité (Nationality)', key: 'nationalite', required: true, placeholder: 'Ex: française' },
      { label: 'Téléphone (Phone)', key: 'telephone', required: true, placeholder: 'Ex: 06 12 34 56 78' },
      { label: 'Email', key: 'email', required: true, placeholder: 'Ex: jean@email.com' }
    ],
    tips: [
      "Use correct date format: DD/MM/YYYY",
      "French phone format: 06 12 34 56 78",
      "Fill all required fields"
    ]
  }
];

// A2 Writing Practice Tasks
const getA2WritingTasks = () => [
  {
    id: 1,
    type: 'message',
    title: 'Short Message',
    instruction: {
      fr: "Écrivez un message court à un ami pour l'inviter à une fête d'anniversaire.",
      en: "Write a short message to a friend inviting them to a birthday party."
    },
    tips: [
      "Use informal language (tu)",
      "Include: date, time, place",
      "Keep it brief (40-60 words)"
    ],
    example: "Salut Marie!\n\nJe t'invite à mon anniversaire samedi prochain à 19h chez moi. On va faire une petite fête avec des amis. Apporte quelque chose à boire si tu veux!\n\nJ'espère te voir!\nBisous,\nClara"
  },
  {
    id: 2,
    type: 'email',
    title: 'Thank You Email',
    instruction: {
      fr: "Écrivez un email pour remercier quelqu'un qui vous a aidé.",
      en: "Write an email to thank someone who helped you."
    },
    tips: [
      "Start with: Bonjour/Bonsoir",
      "Express gratitude clearly",
      "End with: Cordialement/Bien à vous"
    ],
    example: "Bonjour Madame,\n\nJe vous remercie beaucoup pour votre aide la semaine dernière. Grâce à vous, j'ai pu résoudre mon problème rapidement.\n\nJe vous souhaite une bonne journée.\n\nCordialement,\nThomas"
  },
  {
    id: 3,
    type: 'email',
    title: 'Email - Describing a Trip',
    instruction: {
      fr: "Écrivez un email à un ami pour décrire vos vacances.",
      en: "Write an email to a friend describing your vacation."
    },
    tips: [
      "Describe: where you went, what you did, how it was",
      "Use past tense (passé composé)",
      "80-100 words"
    ],
    example: "Bonjour Sophie,\n\nJe viens de rentrer de mes vacances en Espagne. J'ai passé une semaine à Barcelone avec ma famille. Nous avons visité la Sagrada Familia et nous avons mangé beaucoup de tapas. Il faisait très beau et chaud. J'ai beaucoup aimé cette ville!\n\nÀ bientôt,\nMarie"
  },
  {
    id: 4,
    type: 'form',
    title: 'Fill in a Form',
    instruction: {
      fr: "Remplissez ce formulaire avec vos informations personnelles.",
      en: "Fill in this form with your personal information."
    },
    formFields: [
      { label: 'Nom (Last Name)', key: 'nom', required: true },
      { label: 'Prénom (First Name)', key: 'prenom', required: true },
      { label: 'Date de naissance (Date of Birth)', key: 'dateNaissance', placeholder: 'JJ/MM/AAAA', required: true },
      { label: 'Adresse (Address)', key: 'adresse', required: true },
      { label: 'Code postal (Postal Code)', key: 'codePostal', required: true },
      { label: 'Ville (City)', key: 'ville', required: true },
      { label: 'Téléphone (Phone)', key: 'telephone', required: true },
      { label: 'Email', key: 'email', required: true }
    ],
    tips: [
      "Use correct date format: DD/MM/YYYY",
      "French phone format: 06 12 34 56 78",
      "Fill all required fields"
    ]
  },
  {
    id: 5,
    type: 'letter',
    title: 'Invitation Letter',
    instruction: {
      fr: "Écrivez une lettre formelle pour inviter quelqu'un à un événement.",
      en: "Write a formal letter to invite someone to an event."
    },
    tips: [
      "Use formal language (vous)",
      "Include: date, time, place, reason",
      "End with: Veuillez agréer..."
    ],
    example: "Madame, Monsieur,\n\nJe vous invite cordialement à notre événement culturel qui aura lieu le samedi 20 mai à 19h à la salle de concert municipale.\n\nNous serions ravis de vous compter parmi nous.\n\nVeuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées.\n\nJean Dupont"
  }
];

export default function WritingPracticeScreen({ route, navigation }) {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const level = route.params?.level || 'A2'; // Default to A2 for backward compatibility
  const tasks = level === 'A1' ? getA1WritingTasks() : getA2WritingTasks();
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [userWritings, setUserWritings] = useState({});
  const [formData, setFormData] = useState({});
  const [completed, setCompleted] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [grammarFeedback, setGrammarFeedback] = useState(null);

  const currentTask = tasks[currentTaskIndex];
  const isLastTask = currentTaskIndex === tasks.length - 1;

  const handleNext = () => {
    if (isLastTask) {
      setCompleted(true);
    } else {
      setCurrentTaskIndex(prev => prev + 1);
      // Reset form data when moving to next task
      setFormData({});
    }
  };

  const handlePrevious = () => {
    setCurrentTaskIndex(prev => {
      if (prev > 0) {
        return prev - 1;
      }
      return prev;
    });
  };

  const handleShowExample = () => {
    setShowExample(!showExample);
  };

  // AI Form Validator Function
  const validateForm = async (formDataToValidate) => {
    setIsChecking(true);
    setGrammarFeedback(null);
    
    // Simulate AI checking (in a real app, this would call an AI API)
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
    
    const feedback = {
      score: 0,
      errors: [],
      suggestions: [],
      strengths: [],
      overall: ''
    };
    
    const errors = [];
    const suggestions = [];
    const strengths = [];
    
    // Check Nom (Last Name)
    if (formDataToValidate.nom) {
      const nom = formDataToValidate.nom.trim();
      if (nom.length < 2) {
        errors.push({
          type: 'nom',
          message: 'Last name (Nom) should be at least 2 characters long.',
          severity: 'minor'
        });
      } else if (nom[0] !== nom[0].toUpperCase()) {
        errors.push({
          type: 'nom',
          message: 'Last name (Nom) should start with a capital letter.',
          severity: 'minor'
        });
      } else {
        strengths.push('✓ Last name (Nom) is properly capitalized');
      }
    }
    
    // Check Prénom (First Name)
    if (formDataToValidate.prenom) {
      const prenom = formDataToValidate.prenom.trim();
      if (prenom.length < 2) {
        errors.push({
          type: 'prenom',
          message: 'First name (Prénom) should be at least 2 characters long.',
          severity: 'minor'
        });
      } else if (prenom[0] !== prenom[0].toUpperCase()) {
        errors.push({
          type: 'prenom',
          message: 'First name (Prénom) should start with a capital letter.',
          severity: 'minor'
        });
      } else {
        strengths.push('✓ First name (Prénom) is properly capitalized');
      }
    }
    
    // Check Adresse (Address)
    if (formDataToValidate.adresse) {
      const adresse = formDataToValidate.adresse.trim();
      // French address format: usually has a number and "rue", "avenue", "boulevard", etc.
      const hasNumber = /\d/.test(adresse);
      const hasStreetType = /\b(rue|avenue|boulevard|place|chemin|impasse|allée)\b/i.test(adresse);
      
      if (!hasNumber) {
        errors.push({
          type: 'adresse',
          message: 'Address (Adresse) should include a street number (e.g., "15 rue de la Paix").',
          severity: 'major'
        });
      } else if (!hasStreetType) {
        suggestions.push('Address (Adresse) should include a street type like "rue", "avenue", or "boulevard" (e.g., "15 rue de la Paix").');
      } else {
        strengths.push('✓ Address (Adresse) follows French format');
      }
      
      // Check capitalization
      const words = adresse.split(' ');
      const shouldCapitalize = ['rue', 'avenue', 'boulevard', 'place', 'chemin', 'impasse', 'allée', 'de', 'du', 'des', 'la', 'le', 'les'];
      let hasCapitalizationIssue = false;
      words.forEach((word, index) => {
        if (index === 0 || shouldCapitalize.includes(word.toLowerCase())) {
          // First word or articles/prepositions should be lowercase
          if (index === 0 && word[0] !== word[0].toUpperCase()) {
            hasCapitalizationIssue = true;
          }
        } else if (word.length > 0 && word[0] === word[0].toLowerCase() && word.length > 1) {
          // Check if it's a proper noun that should be capitalized
          if (!shouldCapitalize.includes(word.toLowerCase())) {
            hasCapitalizationIssue = true;
          }
        }
      });
      
      if (hasCapitalizationIssue) {
        suggestions.push('Address capitalization: Street types (rue, avenue) are lowercase, but proper nouns should be capitalized (e.g., "15 rue de la Paix").');
      }
    }
    
    // Check Ville (City)
    if (formDataToValidate.ville) {
      const ville = formDataToValidate.ville.trim();
      if (ville.length < 2) {
        errors.push({
          type: 'ville',
          message: 'City (Ville) should be at least 2 characters long.',
          severity: 'minor'
        });
      } else {
        // Check if city name is properly capitalized
        const words = ville.split(' ');
        const isProperlyCapitalized = words.every(word => 
          word.length === 0 || word[0] === word[0].toUpperCase()
        );
        
        if (!isProperlyCapitalized) {
          errors.push({
            type: 'ville',
            message: 'City (Ville) should have each word capitalized (e.g., "Le Kremlin-Bicêtre", "Paris").',
            severity: 'minor'
          });
        } else {
          strengths.push('✓ City (Ville) is properly capitalized');
        }
      }
    }
    
    // Check Code postal (Postal Code)
    if (formDataToValidate.codePostal) {
      const codePostal = formDataToValidate.codePostal.trim();
      // French postal codes are 5 digits
      if (!/^\d{5}$/.test(codePostal)) {
        errors.push({
          type: 'codePostal',
          message: 'Postal code (Code postal) should be exactly 5 digits (e.g., "75001", "94270").',
          severity: 'major'
        });
      } else {
        strengths.push('✓ Postal code (Code postal) format is correct');
      }
    }
    
    // Check Nationalité (Nationality)
    if (formDataToValidate.nationalite) {
      const nationalite = formDataToValidate.nationalite.trim().toLowerCase();
      const validNationalities = [
        'française', 'français',
        'américaine', 'américain',
        'anglaise', 'anglais',
        'allemande', 'allemand',
        'espagnole', 'espagnol',
        'italienne', 'italien',
        'portugaise', 'portugais',
        'canadienne', 'canadien',
        'belge', 'belge',
        'suisse', 'suisse',
        'afghane', 'afghan',
        'chinoise', 'chinois',
        'japonaise', 'japonais',
        'coréenne', 'coréen',
        'indienne', 'indien',
        'brésilienne', 'brésilien',
        'mexicaine', 'mexicain',
        'australienne', 'australien'
      ];
      
      const isValidNationality = validNationalities.includes(nationalite);
      
      if (!isValidNationality) {
        errors.push({
          type: 'nationalite',
          message: 'Nationality (Nationalité) should be a valid French nationality word (e.g., "française", "américaine", "afghane").',
          severity: 'major'
        });
        suggestions.push('Common nationalities: française (f), français (m), américaine (f), américain (m), afghane (f), afghan (m).');
      } else {
        // Check if user capitalized it properly
        const originalValue = formDataToValidate.nationalite.trim();
        if (originalValue[0] !== originalValue[0].toUpperCase()) {
          suggestions.push('Nationality (Nationalité) should start with a capital letter (e.g., "Française", "Afghane").');
        } else {
          strengths.push('✓ Nationality (Nationalité) is correct');
        }
      }
    }
    
    // Check Date de naissance (Date of Birth) if present
    if (formDataToValidate.dateNaissance) {
      const dateNaissance = formDataToValidate.dateNaissance.trim();
      // French date format: DD/MM/YYYY
      if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dateNaissance)) {
        errors.push({
          type: 'dateNaissance',
          message: 'Date of birth (Date de naissance) should be in format DD/MM/YYYY (e.g., "15/03/1990").',
          severity: 'major'
        });
      } else {
        const [day, month, year] = dateNaissance.split('/').map(Number);
        if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > new Date().getFullYear()) {
          errors.push({
            type: 'dateNaissance',
            message: 'Date of birth (Date de naissance) contains invalid values. Check day (1-31), month (1-12), and year.',
            severity: 'major'
          });
        } else {
          strengths.push('✓ Date of birth (Date de naissance) format is correct');
        }
      }
    }
    
    // Check Téléphone (Phone) if present
    if (formDataToValidate.telephone) {
      const telephone = formDataToValidate.telephone.trim();
      // French phone format: 06 12 34 56 78 or 0612345678
      const cleanPhone = telephone.replace(/\s/g, '');
      if (!/^0[1-9]\d{8}$/.test(cleanPhone)) {
        errors.push({
          type: 'telephone',
          message: 'Phone (Téléphone) should be in French format: 10 digits starting with 0 (e.g., "06 12 34 56 78" or "0612345678").',
          severity: 'major'
        });
      } else {
        strengths.push('✓ Phone (Téléphone) format is correct');
      }
    }
    
    // Check Email if present
    if (formDataToValidate.email) {
      const email = formDataToValidate.email.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        errors.push({
          type: 'email',
          message: 'Email format is invalid. Use format: name@example.com',
          severity: 'major'
        });
      } else {
        strengths.push('✓ Email format is correct');
      }
    }
    
    // Calculate score
    const totalFields = Object.keys(formDataToValidate).length;
    const correctFields = strengths.length;
    const errorFields = errors.length;
    const suggestionFields = suggestions.length;
    
    let baseScore = 70;
    if (correctFields > 0 && errorFields === 0) {
      baseScore = 90;
    } else if (correctFields > errorFields) {
      baseScore = 75;
    } else if (errorFields > correctFields) {
      baseScore = 50;
    }
    
    feedback.score = Math.max(0, Math.min(100, baseScore - (errorFields * 5) + (correctFields * 2) - (suggestionFields * 1)));
    feedback.errors = errors;
    feedback.suggestions = suggestions;
    feedback.strengths = strengths;
    
    // Overall feedback
    if (feedback.score >= 85) {
      feedback.overall = 'Excellent! Your form is filled correctly with only minor suggestions for improvement.';
    } else if (feedback.score >= 70) {
      feedback.overall = 'Good work! Your form is mostly correct, but there are some areas to improve.';
    } else if (feedback.score >= 60) {
      feedback.overall = 'Not bad! Your form has the right structure, but needs some corrections.';
    } else if (feedback.score >= 40) {
      feedback.overall = 'Your form needs improvement. Please review the errors and try again.';
    } else {
      feedback.overall = 'Keep practicing! Review the format requirements and try again.';
    }
    
    setIsChecking(false);
    return feedback;
  };

  // AI Grammar Checker Function
  const checkGrammar = async (text) => {
    if (!text || text.trim().length === 0) return null;
    
    setIsChecking(true);
    setGrammarFeedback(null);
    
    // Simulate AI checking (in a real app, this would call an AI API)
    // For now, we'll do basic rule-based checking
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
    
    const feedback = {
      score: 0,
      errors: [],
      suggestions: [],
      strengths: [],
      overall: ''
    };
    
    const lowerText = text.toLowerCase().trim();
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const wordCount = words.length;
    
    // Check for common French grammar issues
    const errors = [];
    const suggestions = [];
    const strengths = [];
    
    // CRITICAL: Detect if user wrote in English instead of French
    const commonFrenchWords = [
      'le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'et', 'ou', 'mais', 'avec', 'pour', 'dans', 'sur',
      'je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles', 'me', 'te', 'se', 'nous', 'vous',
      'suis', 'es', 'est', 'sommes', 'êtes', 'sont', 'ai', 'as', 'a', 'avons', 'avez', 'ont',
      'bonjour', 'salut', 'bonsoir', 'au', 'revoir', 'merci', 's\'il', 'vous', 'plait', 'excusez',
      'm\'appelle', 'appelle', 'appel', 'nom', 'prénom', 'âge', 'habite', 'habiter', 'vivre',
      'travaille', 'travail', 'étudie', 'étudier', 'aime', 'aimer', 'préfère', 'préférer',
      'cordialement', 'bisous', 'bien', 'à', 'bientôt', 'salutations', 'invite', 'inviter',
      'fête', 'anniversaire', 'samedi', 'dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi',
      'janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
    ];
    
    const commonEnglishWords = [
      'the', 'a', 'an', 'and', 'or', 'but', 'with', 'for', 'in', 'on', 'at', 'to', 'from', 'of',
      'i', 'you', 'he', 'she', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
      'am', 'is', 'are', 'was', 'were', 'have', 'has', 'had', 'do', 'does', 'did',
      'hello', 'hi', 'goodbye', 'bye', 'thanks', 'thank', 'please', 'sorry', 'excuse',
      'name', 'age', 'live', 'work', 'study', 'like', 'love', 'prefer', 'want',
      'invite', 'party', 'birthday', 'saturday', 'sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday',
      'january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december',
      'what', 'when', 'where', 'who', 'why', 'how', 'which'
    ];
    
    // Count French vs English words
    let frenchWordCount = 0;
    let englishWordCount = 0;
    
    words.forEach(word => {
      const cleanWord = word.toLowerCase().replace(/[.,!?;:]/g, '');
      if (commonFrenchWords.some(fw => cleanWord.includes(fw) || fw.includes(cleanWord))) {
        frenchWordCount++;
      } else if (commonEnglishWords.some(ew => cleanWord === ew || cleanWord.includes(ew))) {
        englishWordCount++;
      }
    });
    
    // Check for French-specific characters (accents, etc.)
    const hasFrenchChars = /[àâäéèêëïîôùûüÿç]/i.test(text);
    
    // Check for French articles and pronouns
    const hasFrenchStructure = /\b(le|la|les|un|une|des|du|de|je|tu|il|elle|nous|vous|ils|elles)\b/i.test(text);
    
    // Determine if text is primarily in English
    const isEnglish = wordCount > 0 && (
      (englishWordCount > frenchWordCount && wordCount <= 5) ||
      (englishWordCount >= wordCount * 0.7 && wordCount > 0) ||
      (!hasFrenchChars && !hasFrenchStructure && englishWordCount > 0)
    );
    
    // MAJOR PENALTY: If user wrote in English
    if (isEnglish) {
      errors.push({
        type: 'language',
        message: '⚠️ You wrote in English! This is a French writing practice. Please write your message in French.',
        severity: 'critical'
      });
      feedback.score = Math.max(0, 20 - (englishWordCount * 5)); // Very low score
      feedback.overall = 'This is a French writing exercise. Please write your response in French, not English.';
      feedback.errors = errors;
      feedback.suggestions = suggestions;
      feedback.strengths = strengths;
      setIsChecking(false);
      return feedback;
    }
    
    // Check for very short text (less than 5 words)
    if (wordCount < 5) {
      errors.push({
        type: 'length',
        message: 'Your text is too short. This is a writing practice, so please write a complete message.',
        severity: 'major'
      });
    }
    
    // Only check grammar if text is in French and has reasonable length
    if (wordCount >= 5 && !isEnglish) {
      // Check for proper French greetings/formulas
      if (currentTask.type === 'message' || currentTask.type === 'email' || currentTask.type === 'postcard') {
        if (lowerText.includes('salut') || lowerText.includes('bonjour') || lowerText.includes('bonsoir')) {
          strengths.push('✓ Good use of French greetings');
        } else {
          errors.push({
            type: 'greeting',
            message: 'Consider starting with a greeting (Bonjour, Salut, etc.)',
            severity: 'minor'
          });
        }
      }
    
      // Check for proper closings
      if (currentTask.type === 'email' || currentTask.type === 'letter') {
        const closings = ['cordialement', 'bien à vous', 'bisous', 'à bientôt', 'merci', 'salutations'];
        const hasClosing = closings.some(c => lowerText.includes(c));
        if (hasClosing) {
          strengths.push('✓ Appropriate closing found');
        } else {
          errors.push({
            type: 'closing',
            message: 'Consider adding a closing (Cordialement, Bisous, etc.)',
            severity: 'minor'
          });
        }
      }
    
      // Check for basic verb conjugations (common mistakes)
      const verbErrors = [
        { pattern: /\bje suis\s+(\w+er|\w+ir|\w+re)\b/i, correct: 'je vais', hint: 'Use "je vais" for future actions' },
        { pattern: /\bje\s+(aller|faire|être|avoir)\s/i, correct: 'conjugation needed', hint: 'Check verb conjugation' }
      ];
    
      // Check for agreement issues
      if (lowerText.match(/\b(une|un|des|les)\s+\w+[eé]s?\s+\w+[^e]\b/)) {
        // Check for potential agreement issues (simplified)
        const hasAgreement = lowerText.match(/\b(une|des)\s+\w+[eé]s?\s+\w+[eé]\b/);
        if (!hasAgreement) {
          // This is a simplified check - could be improved
        }
      }
    
      // Check for capitalization in proper nouns
      const properNouns = ['paris', 'lyon', 'marseille', 'france'];
      properNouns.forEach(noun => {
        if (lowerText.includes(noun) && !text.match(new RegExp(`\\b${noun[0].toUpperCase() + noun.slice(1)}\\b`))) {
          errors.push({
            type: 'capitalization',
            message: `Capitalize proper nouns: "${noun[0].toUpperCase() + noun.slice(1)}"`,
            severity: 'minor'
          });
        }
      });
    
      // Check for punctuation
      if (!text.match(/[.!?]$/)) {
        if (currentTask.type !== 'form') {
          errors.push({
            type: 'punctuation',
            message: 'Consider ending with proper punctuation (. ! ?)',
            severity: 'minor'
          });
        }
      }
    
      // Check word count for writing tasks (only if not already penalized)
      if (level === 'A1') {
        // A1 level: shorter expectations
        if (currentTask.type === 'message' && wordCount < 15) {
          suggestions.push(`Try to write a bit more (aim for 20-30 words). Current: ${wordCount} words`);
        } else if (currentTask.type === 'postcard' && wordCount < 15) {
          suggestions.push(`Try to write a bit more (aim for 20-30 words). Current: ${wordCount} words`);
        }
      } else {
        // A2 level: longer expectations
        if (currentTask.type === 'message' && wordCount < 30) {
          suggestions.push(`Try to write a bit more (aim for 40-60 words). Current: ${wordCount} words`);
        } else if (currentTask.type === 'email' && wordCount < 50 && currentTask.id === 2) {
          suggestions.push(`For a thank you email, aim for 50-80 words. Current: ${wordCount} words`);
        } else if (currentTask.type === 'email' && wordCount < 80 && currentTask.id === 3) {
          suggestions.push(`For describing a trip, aim for 80-100 words. Current: ${wordCount} words`);
        }
      }
    
      // Check for passé composé usage (for trip description)
      if (currentTask.id === 3) {
        const pastTense = /\b(j'ai|je suis|nous avons|nous sommes|ils ont|elles ont|il a|elle a)\s+\w+/i;
        if (pastTense.test(text)) {
          strengths.push('✓ Good use of past tense (passé composé)');
        } else {
          suggestions.push('Consider using past tense (passé composé) to describe your trip: "J\'ai visité", "Nous sommes allés", etc.');
        }
      }
    
      // Check for futur proche usage (for future plans)
      if (currentTask.id === 2 && currentTask.type === 'email') {
        // This is task 2 which is thank you, so skip
      }
    }
    
    // Calculate score (only if not already calculated for English/short text)
    if (feedback.score === 0 && !isEnglish && wordCount >= 5) {
      const totalChecks = errors.length + suggestions.length;
      const strengthPoints = strengths.length * 2;
      const errorPoints = errors.length * -1;
      const suggestionPoints = suggestions.length * -0.5;
      
      // Base score depends on word count
      let baseScore = 50;
      if (wordCount >= 40) baseScore = 70;
      else if (wordCount >= 20) baseScore = 60;
      else if (wordCount >= 10) baseScore = 50;
      else baseScore = 40;
      
      feedback.score = Math.max(0, Math.min(100, baseScore + strengthPoints + errorPoints + suggestionPoints));
    } else if (wordCount < 5 && !isEnglish) {
      // Penalty for very short text
      feedback.score = Math.max(0, 30 - (5 - wordCount) * 5);
    }
    
    feedback.errors = errors;
    feedback.suggestions = suggestions;
    feedback.strengths = strengths;
    
    // Overall feedback
    if (isEnglish) {
      // Already set above
    } else if (wordCount < 5) {
      const wordTarget = level === 'A1' ? '20-30 words' : '40-60 words';
      feedback.overall = `Your text is too short. Please write a complete message in French (aim for at least ${wordTarget} for this task).`;
    } else if (feedback.score >= 85) {
      feedback.overall = 'Excellent! Your writing is very good with only minor suggestions for improvement.';
    } else if (feedback.score >= 70) {
      feedback.overall = 'Good work! Your writing is solid, but there are some areas to improve.';
    } else if (feedback.score >= 60) {
      feedback.overall = 'Not bad! Your writing has the right structure, but needs some grammar corrections.';
    } else if (feedback.score >= 40) {
      feedback.overall = 'Your writing needs improvement. Review French grammar rules and try to write more complete sentences.';
    } else {
      feedback.overall = 'Keep practicing! Review the grammar rules and try again. Make sure to write in French and use complete sentences.';
    }
    
    setIsChecking(false);
    return feedback;
  };

  const handleSubmit = async () => {
    if (currentTask.type === 'form') {
      const requiredFields = currentTask.formFields.filter(f => f.required);
      const missingFields = requiredFields.filter(f => {
        const value = formData[f.key];
        return !value || (typeof value === 'string' && value.trim() === '');
      });
      
      if (missingFields.length > 0) {
        Alert.alert('Formulaire incomplet', 'Veuillez remplir tous les champs obligatoires.');
        return;
      }
      
      // For forms, validate the form data and show feedback
      const feedback = await validateForm(formData);
      setGrammarFeedback(feedback);
      
      // Feedback will be displayed in the UI
      if (feedback) {
        // Feedback will be displayed in the UI
      }
    } else {
      const writing = userWritings[currentTask.id] || '';
      if (!writing.trim()) {
        Alert.alert('Texte vide', 'Veuillez écrire votre texte avant de continuer.');
        return;
      }
      
      // Check grammar
      const feedback = await checkGrammar(writing);
      setGrammarFeedback(feedback);
      
      // Show feedback and allow user to continue
      if (feedback) {
        // Feedback will be displayed in the UI
      }
    }
  };

  // Reset example visibility and form data when task changes
  useEffect(() => {
    setShowExample(false);
    setGrammarFeedback(null);
    setFormData({}); // Clear form data when task changes
  }, [currentTaskIndex]);

  if (completed) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.completionContainer}>
          <Text style={styles.completionIcon}>✍️</Text>
          <Text style={styles.completionTitle}>Writing Practice Complete!</Text>
          <Text style={styles.completionMessage}>
            Félicitations! Vous avez terminé tous les exercices d'écriture {level}.
          </Text>
          <Text style={styles.completionMessage}>
            Congratulations! You have completed all {level} writing exercises.
          </Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Back to Level</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Task {currentTaskIndex + 1} of {tasks.length}
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${((currentTaskIndex + 1) / tasks.length) * 100}%` }
            ]}
          />
        </View>
      </View>

      <View style={styles.taskContainer}>
        <View style={styles.taskHeader}>
          <Text style={styles.taskTitle}>{currentTask.title}</Text>
          <View style={styles.taskTypeBadge}>
            <Text style={styles.taskTypeText}>{currentTask.type.toUpperCase()}</Text>
          </View>
        </View>

        <View style={styles.instructionBox}>
          <Text style={styles.instructionLabel}>Instruction (FR):</Text>
          <Text style={styles.instructionText}>{currentTask.instruction.fr}</Text>
          <Text style={styles.instructionLabel}>Instruction (EN):</Text>
          <Text style={styles.instructionText}>{currentTask.instruction.en}</Text>
        </View>

        {currentTask.tips && (
          <View style={styles.tipsBox}>
            <Text style={styles.tipsTitle}>💡 Tips:</Text>
            {currentTask.tips.map((tip, index) => (
              <Text key={index} style={styles.tipText}>• {tip}</Text>
            ))}
          </View>
        )}

        {currentTask.type === 'form' ? (
          <View style={styles.formContainer}>
            {currentTask.formFields.map((field) => (
              <View key={field.key} style={styles.formField}>
                <Text style={styles.formLabel}>
                  {field.label} {field.required && <Text style={styles.required}>*</Text>}
                </Text>
                <TextInput
                  style={styles.formInput}
                  placeholder={field.placeholder || ''}
                  value={formData[field.key] || ''}
                  onChangeText={(text) =>
                    setFormData({ ...formData, [field.key]: text })
                  }
                  placeholderTextColor={theme.colors.textTertiary}
                />
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.writingContainer}>
            <TextInput
              style={styles.writingInput}
              multiline
              numberOfLines={15}
              placeholder="Écrivez votre texte ici... / Write your text here..."
              value={userWritings[currentTask.id] || ''}
              onChangeText={(text) =>
                setUserWritings({ ...userWritings, [currentTask.id]: text })
              }
              placeholderTextColor={theme.colors.textTertiary}
            />
            <Text style={styles.wordCount}>
              {(userWritings[currentTask.id] || '').split(/\s+/).filter(w => w.length > 0).length} mots / words
            </Text>
          </View>
        )}

        {currentTask.example && (
          <>
            <TouchableOpacity
              style={styles.exampleButton}
              onPress={handleShowExample}
            >
              <Text style={styles.exampleButtonText}>
                {showExample ? '📖 Hide Example' : '📖 Show Example'}
              </Text>
            </TouchableOpacity>
            {showExample && (
              <View style={styles.exampleBox}>
                <Text style={styles.exampleTitle}>Example Answer:</Text>
                <Text style={styles.exampleText}>{currentTask.example}</Text>
              </View>
            )}
          </>
        )}

        {grammarFeedback && (
          <View style={styles.feedbackContainer}>
            <View style={styles.feedbackHeader}>
              <Text style={styles.feedbackTitle}>
                {currentTask.type === 'form' ? '📋 Form Validation Results' : '📝 Grammar Check Results'}
              </Text>
              <View style={[styles.scoreBadge, grammarFeedback.score >= 70 ? styles.scoreGood : styles.scoreNeedsWork]}>
                <Text style={styles.scoreText}>{Math.round(grammarFeedback.score)}%</Text>
              </View>
            </View>
            
            <Text style={styles.feedbackOverall}>{grammarFeedback.overall}</Text>
            
            {grammarFeedback.strengths.length > 0 && (
              <View style={styles.strengthsBox}>
                <Text style={styles.feedbackSectionTitle}>✓ Strengths:</Text>
                {grammarFeedback.strengths.map((strength, index) => (
                  <Text key={index} style={styles.strengthText}>{strength}</Text>
                ))}
              </View>
            )}
            
            {grammarFeedback.errors.length > 0 && (
              <View style={styles.errorsBox}>
                <Text style={styles.feedbackSectionTitle}>⚠️ Errors to Fix:</Text>
                {grammarFeedback.errors.map((error, index) => (
                  <Text key={index} style={styles.errorText}>• {error.message}</Text>
                ))}
              </View>
            )}
            
            {grammarFeedback.suggestions.length > 0 && (
              <View style={styles.suggestionsBox}>
                <Text style={styles.feedbackSectionTitle}>💡 Suggestions:</Text>
                {grammarFeedback.suggestions.map((suggestion, index) => (
                  <Text key={index} style={styles.suggestionText}>• {suggestion}</Text>
                ))}
              </View>
            )}
            
            <TouchableOpacity
              style={styles.continueButton}
              onPress={handleNext}
            >
              <Text style={styles.continueButtonText}>
                {isLastTask ? 'Finish' : 'Continue to Next Task →'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {!grammarFeedback && (
          <View style={styles.navigationContainer}>
          <TouchableOpacity
            style={[styles.navButton, currentTaskIndex === 0 && styles.navButtonDisabled]}
            onPress={handlePrevious}
            disabled={currentTaskIndex === 0}
          >
            <Text style={styles.navButtonText}>← Previous</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.submitButton, isChecking && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={isChecking}
          >
            <Text style={styles.submitButtonText}>
              {isChecking ? 'Checking Grammar...' : (isLastTask ? 'Check Grammar' : 'Check Grammar & Next →')}
            </Text>
          </TouchableOpacity>
        </View>
        )}
      </View>
    </ScrollView>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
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
  taskContainer: {
    padding: 20,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  taskTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    flex: 1,
  },
  taskTypeBadge: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  taskTypeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  instructionBox: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '20' : '#F0F9FF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    marginBottom: 16,
  },
  instructionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.primary,
    marginTop: 8,
    marginBottom: 4,
  },
  instructionText: {
    fontSize: 16,
    color: theme.colors.text,
    lineHeight: 24,
    marginBottom: 8,
  },
  tipsBox: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.warning + '20' : '#FEF3C7',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.warning,
    marginBottom: 16,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: theme.colors.text,
    lineHeight: 20,
    marginBottom: 4,
  },
  writingContainer: {
    marginBottom: 16,
  },
  writingInput: {
    backgroundColor: theme.colors.inputBackground,
    borderWidth: 1,
    borderColor: theme.colors.inputBorder,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: theme.colors.inputText,
    minHeight: 200,
    textAlignVertical: 'top',
    marginBottom: 8,
  },
  wordCount: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    textAlign: 'right',
  },
  formContainer: {
    marginBottom: 16,
  },
  formField: {
    marginBottom: 16,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 8,
  },
  required: {
    color: theme.colors.error,
  },
  formInput: {
    backgroundColor: theme.colors.inputBackground,
    borderWidth: 1,
    borderColor: theme.colors.inputBorder,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: theme.colors.inputText,
  },
  exampleButton: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '30' : '#EEF2FF',
    borderWidth: 1,
    borderColor: theme.colors.primary,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  exampleButtonText: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  exampleBox: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.primary + '20' : '#F0F9FF',
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    marginTop: -8,
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.primary,
    marginBottom: 12,
  },
  exampleText: {
    fontSize: 15,
    color: theme.colors.text,
    lineHeight: 24,
    fontStyle: 'italic',
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  navButton: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    minWidth: 100,
    alignItems: 'center',
  },
  navButtonDisabled: {
    opacity: 0.5,
  },
  navButtonText: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    flex: 1,
    marginLeft: 12,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  feedbackContainer: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  feedbackHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  feedbackTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    flex: 1,
  },
  scoreBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 60,
    alignItems: 'center',
  },
  scoreGood: {
    backgroundColor: theme.colors.success,
  },
  scoreNeedsWork: {
    backgroundColor: theme.colors.warning,
  },
  scoreText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  feedbackOverall: {
    fontSize: 16,
    color: theme.colors.text,
    lineHeight: 24,
    marginBottom: 16,
    fontStyle: 'italic',
  },
  strengthsBox: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.success + '20' : '#D1FAE5',
    borderWidth: 1,
    borderColor: theme.colors.success,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  errorsBox: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.error + '20' : '#FEE2E2',
    borderWidth: 1,
    borderColor: theme.colors.error,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  suggestionsBox: {
    backgroundColor: theme.mode === 'dark' ? theme.colors.warning + '20' : '#FEF3C7',
    borderWidth: 1,
    borderColor: theme.colors.warning,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  feedbackSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 8,
  },
  strengthText: {
    fontSize: 14,
    color: theme.colors.text,
    lineHeight: 20,
    marginBottom: 4,
  },
  errorText: {
    fontSize: 14,
    color: theme.colors.text,
    lineHeight: 20,
    marginBottom: 4,
  },
  suggestionText: {
    fontSize: 14,
    color: theme.colors.text,
    lineHeight: 20,
    marginBottom: 4,
  },
  continueButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  completionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    minHeight: 500,
  },
  completionIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  completionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  completionMessage: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 24,
  },
  backButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginTop: 30,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});

