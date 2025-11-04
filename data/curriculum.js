export const curriculum = {
  A1: {
    level: 'A1',
    title: 'French Beginner (A1)',
    description: 'Master the basics of French with essential vocabulary and grammar',
    color: '#4F46E5',
    lessons: [
      {
        id: 'A1-01',
        title: 'Greetings and Introductions',
        duration: '15 min',
        topics: [
          'Bonjour / Bonsoir / Salut',
          'Comment allez-vous?',
          'Je m\'appelle...',
          'Comment vous appelez-vous?'
        ],
        grammar: [
          {
            title: 'Basic Pronunciation Rules',
            explanation: 'French pronunciation differs from English. Silent letters are common, and letters can sound different. The final consonant of a word is usually silent unless the next word starts with a vowel.',
            examples: [
              { french: 'Bonjour (bon-JOUR)', english: 'The "r" is pronounced softly' },
              { french: 'Merci (mer-SEE)', english: 'Final "ci" sounds like "see"' },
              { french: 'Bien (bee-EN)', english: 'The "n" has a nasal sound' }
            ]
          },
          {
            title: 'Formal vs Informal Greetings',
            explanation: 'French uses different greetings for formal and informal situations. Formal greetings are used with strangers, elders, or in professional settings, while informal greetings are for friends and family.',
            examples: [
              { french: 'Bonjour (formal)', english: 'Hello / Good morning / Good day' },
              { french: 'Salut (informal)', english: 'Hi / Bye - used with friends' },
              { french: 'Comment allez-vous? (formal)', english: 'How are you? - polite version' }
            ]
          },
          {
            title: 'Tu vs Vous',
            explanation: 'French has two ways to say "you". "Tu" is informal and used with friends, family, or children. "Vous" is formal and used with strangers, elders, or when showing respect. Always use "Vous" if unsure!',
            examples: [
              { french: 'Comment vas-TU? (informal)', english: 'How are YOU? (to a friend)' },
              { french: 'Comment allez-VOUS? (formal)', english: 'How are YOU? (to a stranger/elder)' },
              { french: 'Je m\'appelle...', english: 'My name is... (works for both)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'Bonjour', english: 'Hello / Good morning', audio: 'bonjour.mp3' },
          { french: 'Bonsoir', english: 'Good evening', audio: 'bonsoir.mp3' },
          { french: 'Salut', english: 'Hi / Bye (informal)', audio: 'salut.mp3' },
          { french: 'Au revoir', english: 'Goodbye', audio: 'aurevoir.mp3' },
          { french: 'À bientôt', english: 'See you soon', audio: 'abientot.mp3' },
          { french: 'Comment allez-vous?', english: 'How are you? (formal)', audio: 'commentallez.mp3' },
          { french: 'Comment ça va?', english: 'How are you? (informal)', audio: 'commentcava.mp3' },
          { french: 'Bien', english: 'Good', audio: 'bien.mp3' },
          { french: 'Très bien', english: 'Very good', audio: 'tresbien.mp3' },
          { french: 'Merci', english: 'Thank you', audio: 'merci.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'How do you say "Hello" in French?',
            options: ['Bonjour', 'Merci', 'Au revoir', 'Bien'],
            correctAnswer: 0,
            explanation: 'Bonjour is the most common greeting meaning "Hello" or "Good morning"'
          },
          {
            type: 'multiple_choice',
            promptAudio: 'Bonjour! Comment allez-vous?',
            translation: 'Hello! How are you?',
            question: 'Listen and choose the correct meaning.',
            options: [
              { french: 'Au revoir! À bientôt?', english: 'Goodbye! See you soon?' },
              { french: 'Bonjour! Comment allez-vous?', english: 'Hello! How are you?' },
              { french: 'Merci beaucoup!', english: 'Thank you very much!' },
              { french: 'Je m\'appelle...', english: 'My name is...' }
            ],
            correctAnswer: 1,
            explanation: '"Bonjour! Comment allez-vous?" means "Hello! How are you?"'
          },
          {
            type: 'fill_in_blank',
            question: 'Je m\'appelle _____. (My name is _____)',
            options: ['Marie', 'Bien', 'Bonjour'],
            correctAnswer: 0,
            explanation: 'Je m\'appelle means "My name is" or "I call myself"'
          },
          {
            type: 'translation',
            question: 'Translate: "How are you?"',
            expectedAnswer: 'comment allez-vous',
            alternatives: ['comment ça va', 'comment vas-tu'],
            explanation: 'Common ways to ask "How are you?" in French'
          },
          {
            type: 'matching',
            pairs: [
              { french: 'Bonjour', english: 'Hello' },
              { french: 'Au revoir', english: 'Goodbye' },
              { french: 'Merci', english: 'Thank you' },
              { french: 'Bien', english: 'Good' }
            ]
          }
        ],
        reading: {
          text: 'Bonjour! Je m\'appelle Marie. Je suis française et j\'ai vingt-cinq ans. Je vis à Paris. Je suis étudiante en médecine. J\'aime le français et le sport. Comment allez-vous?',
          questions: [
            'What is the person\'s name?',
            'How old is Marie?',
            'Where does Marie live?',
            'What does Marie study?'
          ]
        },
        listenings: [
          {
            script: 'Bonjour! Je m\'appelle Marie. Comment allez-vous? Je suis très bien, merci. Et vous? Très bien aussi! Au revoir!',
            translation: 'Hello! My name is Marie. How are you? I\'m very well, thank you. And you? Very well too! Goodbye!'
          },
          {
            script: 'Bonsoir! Comment ça va? Ça va bien, merci! Et toi? Moi aussi, très bien. À bientôt!',
            translation: 'Good evening! How are you? I\'m fine, thank you! And you? Me too, very well. See you soon!'
          },
          {
            script: 'Salut! Je m\'appelle Pierre. Comment tu t\'appelles? Je m\'appelle Sophie. Enchanté!',
            translation: 'Hi! My name is Pierre. What is your name? My name is Sophie. Nice to meet you!'
          },
          {
            script: 'Bonjour monsieur! Comment allez-vous aujourd\'hui? Très bien, merci beaucoup. Excellente journée!',
            translation: 'Hello sir! How are you today? Very well, thank you very much. Have an excellent day!'
          }
        ]
      },
      {
        id: 'A1-02',
        title: 'Numbers 0-100',
        duration: '20 min',
        topics: [
          'Numbers 0-20',
          'Numbers 21-100',
          'Counting and pronunciation',
          'Using numbers in context'
        ],
        grammar: [
          {
            title: 'Number Formation Patterns',
            explanation: 'French numbers follow logical patterns. From 21-99, you say the tens number, then "et" (and), then the ones number. For example, 21 is "vingt-et-un", 45 is "quarante-cinq".',
            examples: [
              { french: '21 = vingt-et-un', english: 'twenty and one' },
              { french: '45 = quarante-cinq', english: 'forty five' },
              { french: '99 = quatre-vingt-dix-neuf', english: 'four twenties nineteen (90 is 4×20+10)' }
            ]
          },
          {
            title: 'Pronunciation of Numbers',
            explanation: 'Some French numbers have silent letters and unique pronunciations. The letter "s" in "trois" and "six" is not pronounced. "Huit" sounds like "weet" and "neuf" sounds like "nurf".',
            examples: [
              { french: 'trois (trwah)', english: 'The "s" is silent' },
              { french: 'six (sees)', english: 'Pronounced like "seas"' },
              { french: 'huit (weet)', english: 'Sounds like "wheat" without "h"' }
            ]
          },
          {
            title: 'Un vs Une (Masculine/Feminine)',
            explanation: 'The number "one" changes based on gender! "Un" is masculine (un livre = a book), "Une" is feminine (une pomme = an apple). Use "un" for masculine nouns and "une" for feminine nouns.',
            examples: [
              { french: 'un garçon', english: 'a boy (masculine noun)' },
              { french: 'une fille', english: 'a girl (feminine noun)' },
              { french: 'un café', english: 'a coffee (masculine)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'zéro', english: 'zero', audio: 'zero.mp3' },
          { french: 'un', english: 'one', audio: 'un.mp3' },
          { french: 'deux', english: 'two', audio: 'deux.mp3' },
          { french: 'trois', english: 'three', audio: 'trois.mp3' },
          { french: 'quatre', english: 'four', audio: 'quatre.mp3' },
          { french: 'cinq', english: 'five', audio: 'cinq.mp3' },
          { french: 'six', english: 'six', audio: 'six.mp3' },
          { french: 'sept', english: 'seven', audio: 'sept.mp3' },
          { french: 'huit', english: 'eight', audio: 'huit.mp3' },
          { french: 'neuf', english: 'nine', audio: 'neuf.mp3' },
          { french: 'dix', english: 'ten', audio: 'dix.mp3' },
          { french: 'vingt', english: 'twenty', audio: 'vingt.mp3' },
          { french: 'trente', english: 'thirty', audio: 'trente.mp3' },
          { french: 'cent', english: 'one hundred', audio: 'cent.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'How do you say "5" in French?',
            options: ['quatre', 'cinq', 'six', 'sept'],
            correctAnswer: 1,
            explanation: 'Cinq means five in French'
          },
          {
            type: 'multiple_choice',
            promptAudio: 'J\'ai sept pommes et trois oranges. Combien de fruits ai-je?',
            translation: 'I have seven apples and three oranges. How many fruits do I have?',
            question: 'Listen and choose the correct answer.',
            options: [
              { french: 'neuf', english: 'nine' },
              { french: 'sept', english: 'seven' },
              { french: 'dix', english: 'ten' },
              { french: 'huit', english: 'eight' }
            ],
            correctAnswer: 2,
            explanation: '7 + 3 = 10 (dix)'
          },
          {
            type: 'fill_in_blank',
            question: 'How much is "trois + quatre"?',
            options: ['six', 'sept', 'huit'],
            correctAnswer: 1,
            explanation: '3 + 4 = 7, which is "sept" in French'
          },
          {
            type: 'translation',
            question: 'Translate: "twenty"',
            expectedAnswer: 'vingt',
            explanation: 'Vingt is twenty in French'
          }
        ],
        reading: {
          text: 'J\'ai quinze ans. Mon frère a vingt ans et ma sœur a dix-huit ans. Nous sommes trois dans ma famille. Mon numéro de téléphone est zéro-un-deux-trois-quatre-cinq-six-sept-huit-neuf.',
          questions: [
            'How old is the person?',
            'How old is the brother?',
            'How many people are in the family?'
          ]
        },
        listenings: [
          {
            script: 'Combien de livres avez-vous? J\'ai vingt livres. Et combien de stylos? J\'ai cinq stylos rouges.',
            translation: 'How many books do you have? I have twenty books. And how many pens? I have five red pens.'
          },
          {
            script: 'Un, deux, trois, quatre, cinq. J\'ai cinq pommes. Six, sept, huit, neuf, dix. Maintenant j\'ai dix pommes.',
            translation: 'One, two, three, four, five. I have five apples. Six, seven, eight, nine, ten. Now I have ten apples.'
          },
          {
            script: 'Quel est votre numéro de téléphone? C\'est zéro-six-un-deux-trois-quatre-cinq-six-sept-huit-neuf.',
            translation: 'What is your phone number? It\'s zero-six-one-two-three-four-five-six-seven-eight-nine.'
          },
          {
            script: 'J\'ai trente ans. Mon frère a vingt-cinq ans. Ma sœur a dix-huit ans. Nous sommes trois.',
            translation: 'I am thirty years old. My brother is twenty-five years old. My sister is eighteen years old. We are three.'
          }
        ]
      },
      {
        id: 'A1-03',
        title: 'Days, Months, and Seasons',
        duration: '15 min',
        topics: [
          'Days of the week',
          'Months of the year',
          'Seasons',
          'Asking about dates'
        ],
        grammar: [
          {
            title: 'Days are not capitalized',
            explanation: 'Unlike in English, days of the week and months are NOT capitalized in French unless they start a sentence. This is a common mistake for English speakers.',
            examples: [
              { french: 'lundi, mardi, mercredi', english: 'Monday, Tuesday, Wednesday (lowercase)' },
              { french: 'janvier, février, mars', english: 'January, February, March (lowercase)' },
              { french: 'Lundi, je travaille.', english: 'On Monday, I work. (capitalized only at sentence start)' }
            ]
          },
          {
            title: 'Le/La/Les articles',
            explanation: 'Definite articles (the) are used with days of the week and months. Use "le" for days when referring to a specific day (le lundi = on Mondays). Use "en" or "au" for months and seasons.',
            examples: [
              { french: 'le lundi, le mardi', english: 'on Monday, on Tuesday' },
              { french: 'en janvier, en mars', english: 'in January, in March' },
              { french: 'au printemps, en été', english: 'in spring, in summer' },
              { french: 'Les lundis, je vais au cours.', english: 'On Mondays, I go to class.' }
            ]
          },
          {
            title: 'On vs Nous',
            explanation: '"On" is an informal pronoun meaning "we" or "one" (people in general). It\'s conjugated like "il/elle" (third person singular). "Nous" is the formal "we". Both mean "we" but "on" is more common in spoken French.',
            examples: [
              { french: 'On va au cinéma ce soir.', english: 'We are going to the cinema tonight. (informal)' },
              { french: 'Nous allons au cinéma ce soir.', english: 'We are going to the cinema tonight. (formal)' },
              { french: 'On dit que...', english: 'People say that... / One says that...' },
              { french: 'Nous sommes étudiants.', english: 'We are students. (formal)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'lundi', english: 'Monday', audio: 'lundi.mp3' },
          { french: 'mardi', english: 'Tuesday', audio: 'mardi.mp3' },
          { french: 'mercredi', english: 'Wednesday', audio: 'mercredi.mp3' },
          { french: 'jeudi', english: 'Thursday', audio: 'jeudi.mp3' },
          { french: 'vendredi', english: 'Friday', audio: 'vendredi.mp3' },
          { french: 'samedi', english: 'Saturday', audio: 'samedi.mp3' },
          { french: 'dimanche', english: 'Sunday', audio: 'dimanche.mp3' },
          { french: 'janvier', english: 'January', audio: 'janvier.mp3' },
          { french: 'février', english: 'February', audio: 'fevrier.mp3' },
          { french: 'mars', english: 'March', audio: 'mars.mp3' },
          { french: 'printemps', english: 'spring', audio: 'printemps.mp3' },
          { french: 'été', english: 'summer', audio: 'ete.mp3' },
          { french: 'automne', english: 'autumn/fall', audio: 'automne.mp3' },
          { french: 'hiver', english: 'winter', audio: 'hiver.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'What is "Sunday" in French?',
            options: ['samedi', 'dimanche', 'lundi', 'mardi'],
            correctAnswer: 1,
            explanation: 'Dimanche is Sunday in French'
          },
          {
            type: 'multiple_choice',
            promptAudio: 'Nous sommes mercredi. Demain, c\'est jeudi.',
            translation: 'Today is Wednesday. Tomorrow is Thursday.',
            question: 'Listen and choose what day comes tomorrow.',
            options: [
              { french: 'mardi', english: 'Tuesday' },
              { french: 'jeudi', english: 'Thursday' },
              { french: 'vendredi', english: 'Friday' },
              { french: 'dimanche', english: 'Sunday' }
            ],
            correctAnswer: 1,
            explanation: 'If today is mercredi (Wednesday), tomorrow is jeudi (Thursday).'
          },
          {
            type: 'matching',
            pairs: [
              { french: 'lundi', english: 'Monday' },
              { french: 'mercredi', english: 'Wednesday' },
              { french: 'vendredi', english: 'Friday' },
              { french: 'dimanche', english: 'Sunday' }
            ]
          }
        ],
        reading: {
          text: 'Je suis né en janvier. Mon anniversaire est le quinze janvier. J\'adore le printemps et l\'automne. Il fait beau en été aussi! Je travaille du lundi au vendredi.',
          questions: [
            'When is the birthday?',
            'What seasons does the person like?',
            'What days does the person work?'
          ]
        },
        listenings: [
          {
            script: 'Quel jour sommes-nous aujourd\'hui? Nous sommes lundi. Quel mois sommes-nous? Nous sommes en mars.',
            translation: 'What day is today? We are Monday. What month are we in? We are in March.'
          },
          {
            script: 'Aujourd\'hui c\'est mercredi. Demain c\'est jeudi. Après-demain c\'est vendredi.',
            translation: 'Today is Wednesday. Tomorrow is Thursday. The day after tomorrow is Friday.'
          },
          {
            script: 'Quelle est votre saison préférée? J\'aime l\'été. Il fait chaud et beau. J\'aime aussi le printemps.',
            translation: 'What is your favorite season? I like summer. It\'s hot and nice. I also like spring.'
          },
          {
            script: 'Mon anniversaire est en janvier. Mon frère est né en juin. Ma sœur est née en septembre.',
            translation: 'My birthday is in January. My brother was born in June. My sister was born in September.'
          }
        ]
      },
      {
        id: 'A1-04',
        title: 'Basic Verbs: Être and Avoir',
        duration: '25 min',
        topics: [
          'Verb "Être" (to be)',
          'Verb "Avoir" (to have)',
          'Conjugation practice',
          'Using in sentences'
        ],
        grammar: [
          {
            title: 'Present tense conjugation',
            explanation: 'Être (to be) and Avoir (to have) are irregular verbs in the present tense. They don\'t follow regular patterns, so their conjugations must be memorized. They are fundamental verbs used in many expressions and as auxiliary verbs.',
            examples: [
              { french: 'Je suis étudiant.', english: 'I am a student.' },
              { french: 'Tu es prêt.', english: 'You are ready.' },
              { french: 'Il est médecin.', english: 'He is a doctor.' },
              { french: 'Elle est contente.', english: 'She is happy.' },
              { french: 'Nous sommes à la maison.', english: 'We are at home.' },
              { french: 'Vous êtes en retard.', english: 'You (pl.) are late.' },
              { french: 'Ils sont ici.', english: 'They are here.' },
              { french: 'Elles sont françaises.', english: 'They (fem.) are French.' },
              { french: 'J\'ai une idée.', english: 'I have an idea.' },
              { french: 'Tu as faim.', english: 'You are hungry.' },
              { french: 'Il a une voiture.', english: 'He has a car.' },
              { french: 'Elle a froid.', english: 'She is cold.' },
              { french: 'Nous avons du temps.', english: 'We have time.' },
              { french: 'Vous avez raison.', english: 'You (pl.) are right.' },
              { french: 'Ils ont des questions.', english: 'They have questions.' },
              { french: 'Elles ont sommeil.', english: 'They (fem.) are sleepy.' }
            ]
          },
          {
            title: 'Irregular verbs',
            explanation: 'Être and Avoir are called irregular because they don\'t follow the regular -ER, -IR, or -RE verb patterns. Each person has a unique form that must be learned. Many common expressions use these verbs.',
            examples: [
              { french: 'avoir faim/soif/chaud/froid', english: 'to be hungry/thirsty/hot/cold' },
              { french: 'avoir besoin de', english: 'to need' },
              { french: 'avoir envie de', english: 'to want / feel like' },
              { french: 'avoir l\'air de', english: 'to seem / look like' },
              { french: 'être à', english: 'to belong to' },
              { french: 'être en train de', english: 'to be in the process of' }
            ]
          },
          {
            title: 'Subject pronouns',
            explanation: 'Subject pronouns replace nouns as the subject of a sentence. French has different pronouns for formal/informal "you" and distinguishes masculine/feminine "they".',
            examples: [
              { french: 'Je (I), Tu (You informal), Il/Elle (He/She)', english: 'Singular pronouns' },
              { french: 'Nous (We), Vous (You formal/plural), Ils/Elles (They)', english: 'Plural pronouns' },
              { french: 'Tu es mon ami.', english: 'You are my friend. (informal)' },
              { french: 'Vous êtes mon professeur.', english: 'You are my teacher. (formal)' }
            ]
          },
          {
            title: 'Sentence structure',
            explanation: 'Basic French sentence structure is Subject-Verb-Object (SVO), similar to English. However, adjectives usually come AFTER nouns (un livre intéressant), and questions can be formed in three ways: intonation, est-ce que, or inversion.',
            examples: [
              { french: 'Je mange une pomme.', english: 'I eat an apple. (SVO)' },
              { french: 'Un livre intéressant', english: 'An interesting book (adjective after noun)' },
              { french: 'Tu parles français?', english: 'Do you speak French? (intonation)' },
              { french: 'Est-ce que tu parles français?', english: 'Do you speak French? (est-ce que)' },
              { french: 'Parles-tu français?', english: 'Do you speak French? (inversion)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'Je suis', english: 'I am', audio: 'jesuis.mp3' },
          { french: 'Tu es', english: 'You are', audio: 'tues.mp3' },
          { french: 'Il/Elle est', english: 'He/She is', audio: 'ilest.mp3' },
          { french: 'Nous sommes', english: 'We are', audio: 'noussommes.mp3' },
          { french: 'Vous êtes', english: 'You are', audio: 'vousetes.mp3' },
          { french: 'Ils/Elles sont', english: 'They are', audio: 'ilssont.mp3' },
          { french: 'J\'ai', english: 'I have', audio: 'jai.mp3' },
          { french: 'Tu as', english: 'You have', audio: 'tuas.mp3' },
          { french: 'Il/Elle a', english: 'He/She has', audio: 'ila.mp3' },
          { french: 'Nous avons', english: 'We have', audio: 'nousavons.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'How do you say "I am" in French?',
            options: ['J\'ai', 'Je suis', 'Tu es', 'Il est'],
            correctAnswer: 1,
            explanation: 'Je suis is the conjugation of être for "I"'
          },
          {
            type: 'fill_in_blank',
            question: 'Nous _____ étudiants. (We are students)',
            options: ['sommes', 'avez', 'sont', 'êtes'],
            correctAnswer: 0,
            explanation: 'Nous sommes is "we are"'
          }
        ],
        listenings: [
          {
            script: 'Je suis étudiant. Tu es professeur. Il est médecin. Nous sommes français. Vous êtes de Paris.',
            translation: 'I am a student. You are a teacher. He is a doctor. We are French. You are from Paris.'
          },
          {
            script: 'J\'ai un livre. Tu as deux stylos. Il a trois pommes. Nous avons beaucoup de temps.',
            translation: 'I have a book. You have two pens. He has three apples. We have a lot of time.'
          },
          {
            script: 'Je suis très bien, merci! Et vous? Je suis bien aussi. Vous avez l\'air heureux. Oui, je suis heureux.',
            translation: 'I am very well, thank you! And you? I am well too. You look happy. Yes, I am happy.'
          },
          {
            script: 'Nous sommes amis. Vous êtes étudiants. Ils sont professeurs. Elles sont gentilles.',
            translation: 'We are friends. You are students. They are teachers. They (feminine) are nice.'
          }
        ]
      },
      {
        id: 'A1-05',
        title: 'Present Tense Regular Verbs',
        duration: '20 min',
        topics: [
          '-ER verbs (parler, manger)',
          '-IR verbs (finir)',
          '-RE verbs (vendre)',
          'Common regular verbs'
        ],
        grammar: [
          {
            title: 'Verb endings',
            explanation: 'Regular verbs in French are grouped by their infinitive endings: -ER (parler, manger), -IR (finir), and -RE (vendre). Each group has specific endings for each person in the present tense. Most verbs in French are -ER verbs.',
            examples: [
              { french: 'Je parle, Tu parles, Il/Elle parle', english: 'I/You/He/She speak (ER verbs)' },
              { french: 'Nous parlons, Vous parlez, Ils/Elles parlent', english: 'We/You/They speak (ER verbs)' },
              { french: 'Je finis, Tu finis, Il/Elle finit', english: 'I/You/He/She finish (IR verbs)' },
              { french: 'Nous finissons, Vous finissez, Ils/Elles finissent', english: 'We/You/They finish (IR verbs)' },
              { french: 'Je vends, Tu vends, Il/Elle vend', english: 'I/You/He/She sell (RE verbs)' },
              { french: 'Nous vendons, Vous vendez, Ils/Elles vendent', english: 'We/You/They sell (RE verbs)' }
            ]
          },
          {
            title: 'Present tense conjugation patterns',
            explanation: 'To conjugate regular verbs, remove the infinitive ending (-er, -ir, -re) and add the appropriate ending for each person. The endings are consistent within each verb group, making it easier to learn once you know the pattern.',
            examples: [
              { french: 'parler → je parl-e, tu parl-es, il/elle parl-e', english: 'ER verb pattern: -e, -es, -e, -ons, -ez, -ent' },
              { french: 'finir → je fin-is, tu fin-is, il/elle fin-it', english: 'IR verb pattern: -is, -is, -it, -issons, -issez, -issent' },
              { french: 'vendre → je vend-s, tu vend-s, il/elle vend-', english: 'RE verb pattern: -s, -s, -, -ons, -ez, -ent' }
            ]
          },
          {
            title: 'Infinitive vs conjugated forms',
            explanation: 'The infinitive is the base form of the verb (to speak, to eat, to finish). The conjugated form changes according to the subject. The infinitive is used after other verbs (je veux parler) and after prepositions.',
            examples: [
              { french: 'Je veux parler français.', english: 'I want to speak French. (infinitive after vouloir)' },
              { french: 'Je parle français.', english: 'I speak French. (conjugated form)' },
              { french: 'J\'aime manger.', english: 'I like to eat. (infinitive after aimer)' },
              { french: 'Je mange une pomme.', english: 'I eat an apple. (conjugated form)' },
              { french: 'Sans parler anglais', english: 'Without speaking English (infinitive after preposition)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'parler', english: 'to speak', audio: 'parler.mp3' },
          { french: 'manger', english: 'to eat', audio: 'manger.mp3' },
          { french: 'aimer', english: 'to like/love', audio: 'aimer.mp3' },
          { french: 'finir', english: 'to finish', audio: 'finir.mp3' },
          { french: 'vendre', english: 'to sell', audio: 'vendre.mp3' },
          { french: 'écouter', english: 'to listen', audio: 'ecouter.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'Je _____ français. (I speak French)',
            options: ['parlons', 'parlez', 'parle', 'parles'],
            correctAnswer: 2,
            explanation: 'Je parle means "I speak"'
          }
        ],
        listenings: [
          {
            script: 'Je parle français. Tu parles anglais. Il parle espagnol. Nous parlons ensemble.',
            translation: 'I speak French. You speak English. He speaks Spanish. We speak together.'
          },
          {
            script: 'Qu\'est-ce que vous mangez? Je mange du pain et du fromage. Et vous? Je mange une salade.',
            translation: 'What are you eating? I am eating bread and cheese. And you? I am eating a salad.'
          },
          {
            script: 'J\'aime la musique. Tu aimes le sport. Elle aime les livres. Nous aimons voyager.',
            translation: 'I like music. You like sports. She likes books. We like to travel.'
          },
          {
            script: 'Je finis mes devoirs. Tu finis le livre. Il finit le travail. Nous finissons à midi.',
            translation: 'I finish my homework. You finish the book. He finishes work. We finish at noon.'
          }
        ]
      },
      {
        id: 'A1-06',
        title: 'Family and Friends',
        duration: '20 min',
        topics: [
          'Family members',
          'Describing relationships',
          'Talking about people',
          'Possessive adjectives'
        ],
        grammar: [
          {
            title: 'Mon, Ma, Mes (my)',
            explanation: 'Possessive adjectives agree with the noun they describe, not the owner. "Mon" is masculine, "Ma" is feminine, "Mes" is plural. Use "Mon" before feminine nouns starting with a vowel (mon amie).',
            examples: [
              { french: 'mon père, mon frère', english: 'my father, my brother (masculine)' },
              { french: 'ma mère, ma sœur', english: 'my mother, my sister (feminine)' },
              { french: 'mes amis, mes amies', english: 'my friends (plural)' },
              { french: 'mon amie (not ma amie)', english: 'my friend (fem.) - mon before vowel' }
            ]
          },
          {
            title: 'Ton, Ta, Tes (your)',
            explanation: '"Ton/Ta/Tes" mean "your" (informal singular). They agree with the noun: "ton" for masculine, "ta" for feminine, "tes" for plural. Use "ton" before feminine nouns starting with a vowel.',
            examples: [
              { french: 'ton père, ton frère', english: 'your father, your brother (masculine, informal)' },
              { french: 'ta mère, ta sœur', english: 'your mother, your sister (feminine, informal)' },
              { french: 'tes amis', english: 'your friends (plural, informal)' },
              { french: 'ton école (not ta école)', english: 'your school (feminine but starts with vowel)' }
            ]
          },
          {
            title: 'Son, Sa, Ses (his/her)',
            explanation: '"Son/Sa/Ses" mean "his" or "her" - they are the same in French! The form agrees with the noun being possessed, not the gender of the owner. Use "son" before feminine nouns starting with a vowel.',
            examples: [
              { french: 'son père (his/her father)', english: 'his/her father (masculine noun)' },
              { french: 'sa mère (his/her mother)', english: 'his/her mother (feminine noun)' },
              { french: 'ses amis (his/her friends)', english: 'his/her friends (plural)' },
              { french: 'son amie (his/her female friend)', english: 'his/her friend (fem. noun, vowel starts)' }
            ]
          },
          {
            title: 'Family members and gender',
            explanation: 'Family member nouns have gender: le père (father), la mère (mother), le frère (brother), la sœur (sister). When using possessive adjectives, they must agree with these gendered nouns.',
            examples: [
              { french: 'mon père, ma mère', english: 'my father, my mother' },
              { french: 'ton frère, ta sœur', english: 'your brother, your sister' },
              { french: 'son grand-père, sa grand-mère', english: 'his/her grandfather, his/her grandmother' },
              { french: 'nos parents, nos enfants', english: 'our parents, our children' }
            ]
          }
        ],
        vocabularies: [
          { french: 'la famille', english: 'family', audio: 'famille.mp3' },
          { french: 'le père', english: 'father', audio: 'pere.mp3' },
          { french: 'la mère', english: 'mother', audio: 'mere.mp3' },
          { french: 'le frère', english: 'brother', audio: 'frere.mp3' },
          { french: 'la sœur', english: 'sister', audio: 'soeur.mp3' },
          { french: 'le fils', english: 'son', audio: 'fils.mp3' },
          { french: 'la fille', english: 'daughter / girl', audio: 'fille.mp3' },
          { french: 'l\'ami', english: 'friend (male)', audio: 'ami.mp3' },
          { french: 'l\'amie', english: 'friend (female)', audio: 'amie.mp3' },
          { french: 'le copain', english: 'friend / boyfriend', audio: 'copain.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'How do you say "brother" in French?',
            options: ['le frère', 'la sœur', 'le père', 'la mère'],
            correctAnswer: 0,
            explanation: 'Le frère means brother'
          },
          {
            type: 'fill_in_blank',
            question: '_____ amie est française. (My friend is French)',
            options: ['Mon', 'Ma', 'Mes', 'Ton'],
            correctAnswer: 1,
            explanation: 'Ma is used before feminine nouns starting with vowels'
          }
        ],
        reading: {
          text: 'Ma famille est petite. Mon père est médecin et ma mère est professeure. J\'ai un frère et une sœur. Mon frère a vingt ans et ma sœur a quinze ans. Nous aimons voyager ensemble.',
          questions: [
            'What does the father do?',
            'How many siblings does the person have?',
            'How old is the brother?'
          ]
        },
        listenings: [
          {
            script: 'Tu as des frères et sœurs? Oui, j\'ai un frère et deux sœurs. Et toi? Je n\'ai pas de frères ni de sœurs. Je suis enfant unique.',
            translation: 'Do you have brothers and sisters? Yes, I have one brother and two sisters. And you? I don\'t have any brothers or sisters. I am an only child.'
          },
          {
            script: 'Voici ma famille. Mon père est médecin. Ma mère est professeure. J\'ai deux frères.',
            translation: 'Here is my family. My father is a doctor. My mother is a teacher. I have two brothers.'
          },
          {
            script: 'J\'aime mes amis. Mon meilleur ami s\'appelle Marc. Ma meilleure amie s\'appelle Julie.',
            translation: 'I like my friends. My best friend is named Marc. My best friend (female) is named Julie.'
          },
          {
            script: 'Ma grand-mère habite à Paris. Mon grand-père habite à Lyon. Nous les visitons souvent.',
            translation: 'My grandmother lives in Paris. My grandfather lives in Lyon. We visit them often.'
          }
        ]
      },
      {
        id: 'A1-07',
        title: 'Food and Drinks',
        duration: '25 min',
        topics: [
          'Common foods',
          'Beverages',
          'Ordering in a restaurant',
          'Expressing likes and dislikes'
        ],
        grammar: [
          {
            title: 'J\'aime / Je n\'aime pas (I like / don\'t like)',
            explanation: '"Aimer" means "to like" or "to love". To express likes and dislikes, use "j\'aime" (I like) or "je n\'aime pas" (I don\'t like). The negative form uses "ne...pas" around the verb. You can also use "j\'adore" (I love) or "je déteste" (I hate).',
            examples: [
              { french: 'J\'aime le fromage.', english: 'I like cheese.' },
              { french: 'Je n\'aime pas le poisson.', english: 'I don\'t like fish.' },
              { french: 'Tu aimes le café?', english: 'Do you like coffee?' },
              { french: 'Il aime la pizza.', english: 'He likes pizza.' },
              { french: 'Elle n\'aime pas les légumes.', english: 'She doesn\'t like vegetables.' },
              { french: 'Nous aimons le chocolat.', english: 'We like chocolate.' },
              { french: 'Vous aimez le thé?', english: 'Do you like tea?' },
              { french: 'Ils aiment les fruits.', english: 'They like fruits.' },
              { french: 'Elles n\'aiment pas la viande.', english: 'They (fem.) don\'t like meat.' }
            ]
          },
          {
            title: 'Articles with food (le, la, l\', les)',
            explanation: 'When talking about food in general (not specific quantities), use definite articles: "le" (masculine), "la" (feminine), "l\'" (before vowel), "les" (plural). This is used with "aimer" and general statements.',
            examples: [
              { french: 'J\'aime le pain.', english: 'I like bread. (le = the/Ø in English)' },
              { french: 'J\'aime la pomme.', english: 'I like apples. (la = the/Ø in English)' },
              { french: 'J\'aime l\'eau.', english: 'I like water. (l\' before vowel)' },
              { french: 'J\'aime les fruits.', english: 'I like fruits. (les = plural)' },
              { french: 'Le fromage est bon.', english: 'Cheese is good.' },
              { french: 'Les légumes sont sains.', english: 'Vegetables are healthy.' }
            ]
          },
          {
            title: 'Du, De la, Des (some)',
            explanation: 'Partitive articles express quantities of uncountable things (like food). Use "du" (masculine), "de la" (feminine), "de l\'" (before vowel), or "des" (plural). They mean "some" but are often omitted in English translation. After negation, use "de" or "d\'".',
            examples: [
              { french: 'Je mange du pain.', english: 'I eat (some) bread.' },
              { french: 'Je bois de l\'eau.', english: 'I drink (some) water.' },
              { french: 'Je prends de la viande.', english: 'I take (some) meat.' },
              { french: 'Je veux des pommes.', english: 'I want (some) apples.' },
              { french: 'Je ne mange pas de pain.', english: 'I don\'t eat bread. (de after negation)' },
              { french: 'Je n\'ai pas d\'argent.', english: 'I don\'t have money. (d\' before vowel)' }
            ]
          },
          {
            title: 'Je voudrais (I would like)',
            explanation: '"Je voudrais" is the conditional form of "vouloir" (to want) and is the polite way to say "I would like". It\'s more polite than "Je veux" (I want). Use it when ordering in restaurants or making polite requests.',
            examples: [
              { french: 'Je voudrais un café, s\'il vous plaît.', english: 'I would like a coffee, please.' },
              { french: 'Je voudrais de l\'eau.', english: 'I would like some water.' },
              { french: 'Tu voudrais quoi?', english: 'What would you like?' },
              { french: 'Il voudrait un dessert.', english: 'He would like a dessert.' },
              { french: 'Elle voudrait une salade.', english: 'She would like a salad.' },
              { french: 'Nous voudrions commander.', english: 'We would like to order.' },
              { french: 'Vous voudriez une table?', english: 'Would you like a table?' },
              { french: 'Ils voudraient du vin.', english: 'They would like some wine.' }
            ]
          }
        ],
        vocabularies: [
          { french: 'le pain', english: 'bread', audio: 'pain.mp3' },
          { french: 'le fromage', english: 'cheese', audio: 'fromage.mp3' },
          { french: 'la pomme', english: 'apple', audio: 'pomme.mp3' },
          { french: 'le café', english: 'coffee', audio: 'cafe.mp3' },
          { french: 'l\'eau', english: 'water', audio: 'eau.mp3' },
          { french: 'le lait', english: 'milk', audio: 'lait.mp3' },
          { french: 'le jus', english: 'juice', audio: 'jus.mp3' },
          { french: 'le petit déjeuner', english: 'breakfast', audio: 'petitdej.mp3' },
          { french: 'le déjeuner', english: 'lunch', audio: 'dejeuner.mp3' },
          { french: 'le dîner', english: 'dinner', audio: 'diner.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'How do you say "I would like water"?',
            options: ['Je veux l\'eau', 'J\'aime l\'eau', 'Je voudrais de l\'eau', 'J\'ai de l\'eau'],
            correctAnswer: 2,
            explanation: 'Je voudrais is polite form of "I would like"'
          }
        ],
        reading: {
          text: 'Je mange mon petit déjeuner à sept heures. J\'aime le pain, le fromage et le café. Pour le déjeuner, je prends une salade ou une pomme. Le soir, je dîne avec ma famille. Nous aimons la cuisine française!',
          questions: [
            'What does the person eat for breakfast?',
            'What does the person have for lunch?',
            'When does the person eat dinner?'
          ]
        },
        listenings: [
          {
            script: 'Bonjour! Je voudrais un café et un croissant, s\'il vous plaît. Voilà! Merci beaucoup. Combien ça coûte? C\'est trois euros cinquante.',
            translation: 'Hello! I would like a coffee and a croissant, please. Here you are! Thank you very much. How much does it cost? It\'s three euros fifty.'
          },
          {
            script: 'Qu\'est-ce que vous voulez manger? Je voudrais une salade et de l\'eau, s\'il vous plaît. Et comme dessert? Une pomme, merci.',
            translation: 'What would you like to eat? I would like a salad and water, please. And for dessert? An apple, thank you.'
          },
          {
            script: 'J\'aime le fromage et le pain. Je n\'aime pas le poisson. Mon plat préféré est la pizza.',
            translation: 'I like cheese and bread. I don\'t like fish. My favorite dish is pizza.'
          },
          {
            script: 'Qu\'est-ce que vous prenez au petit déjeuner? Je prends du café, du pain et du beurre. Et vous? Moi aussi!',
            translation: 'What do you have for breakfast? I have coffee, bread and butter. And you? Me too!'
          }
        ]
      },
      {
        id: 'A1-08',
        title: 'Colors and Descriptions',
        duration: '20 min',
        topics: [
          'Basic colors',
          'Describing objects',
          'Masculine and feminine forms',
          'Simple adjectives'
        ],
        grammar: [
          {
            title: 'Color agreement (feminine/plural)',
            explanation: 'Most color adjectives agree in gender and number with the noun they describe. Add "-e" for feminine, "-s" for plural, "-es" for feminine plural. Some colors are invariable (especially compound colors like "bleu clair").',
            examples: [
              { french: 'une voiture rouge', english: 'a red car (feminine singular)' },
              { french: 'un livre rouge', english: 'a red book (masculine singular)' },
              { french: 'des voitures rouges', english: 'red cars (feminine plural)' },
              { french: 'des livres rouges', english: 'red books (masculine plural)' },
              { french: 'une jupe bleu clair', english: 'a light blue skirt (bleu clair is invariable)' },
              { french: 'des maisons blanches', english: 'white houses (feminine plural)' }
            ]
          },
          {
            title: 'Position of adjectives',
            explanation: 'Most French adjectives come AFTER the noun they describe (un livre intéressant). However, some common short adjectives come BEFORE the noun (BANGS: beau, bon, grand, petit, jeune, vieux, nouveau). The meaning can change with position (un grand homme vs un homme grand).',
            examples: [
              { french: 'un livre intéressant', english: 'an interesting book (adjective after)' },
              { french: 'une grande maison', english: 'a big house (grand before noun)' },
              { french: 'un homme grand', english: 'a tall man (grand after = tall)' },
              { french: 'un grand homme', english: 'a great man (grand before = great)' },
              { french: 'une belle voiture', english: 'a beautiful car (belle before)' },
              { french: 'une voiture rapide', english: 'a fast car (rapide after)' }
            ]
          },
          {
            title: 'Il est / Elle est (It is)',
            explanation: '"Il est" and "Elle est" are used with adjectives to describe characteristics or states. They agree with the subject. Use "il" for masculine things, "elle" for feminine things. This is used for descriptions, not identifications.',
            examples: [
              { french: 'Il est grand.', english: 'He is tall. / It is big.' },
              { french: 'Elle est petite.', english: 'She is short. / It is small.' },
              { french: 'Il est rouge.', english: 'It is red. (masculine object)' },
              { french: 'Elle est bleue.', english: 'It is blue. (feminine object)' },
              { french: 'Il est intéressant.', english: 'It is interesting. (masculine)' },
              { french: 'Elle est belle.', english: 'It is beautiful. (feminine)' }
            ]
          },
          {
            title: 'C\'est (This is / It\'s)',
            explanation: '"C\'est" is used for identification (naming), introducing, or general statements. It doesn\'t change for gender or number. Use "c\'est" for saying what something is, not describing characteristics. "Ce sont" is used for plural.',
            examples: [
              { french: 'C\'est un livre.', english: 'It\'s a book. / This is a book.' },
              { french: 'C\'est Marie.', english: 'It\'s Marie. / This is Marie.' },
              { french: 'C\'est intéressant.', english: 'It\'s interesting. (general statement)' },
              { french: 'C\'est facile.', english: 'It\'s easy.' },
              { french: 'Ce sont des étudiants.', english: 'They are students. / These are students. (plural)' },
              { french: 'C\'est une belle voiture.', english: 'It\'s a beautiful car. (introduction with adjective)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'rouge', english: 'red', audio: 'rouge.mp3' },
          { french: 'bleu', english: 'blue', audio: 'bleu.mp3' },
          { french: 'vert', english: 'green', audio: 'vert.mp3' },
          { french: 'jaune', english: 'yellow', audio: 'jaune.mp3' },
          { french: 'noir', english: 'black', audio: 'noir.mp3' },
          { french: 'blanc', english: 'white', audio: 'blanc.mp3' },
          { french: 'grand', english: 'big / tall', audio: 'grand.mp3' },
          { french: 'petit', english: 'small / short', audio: 'petit.mp3' },
          { french: 'beau', english: 'handsome / beautiful', audio: 'beau.mp3' },
          { french: 'bon', english: 'good', audio: 'bon.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'What is "green" in French?',
            options: ['vert', 'rouge', 'bleu', 'jaune'],
            correctAnswer: 0,
            explanation: 'Vert means green in French'
          },
          {
            type: 'fill_in_blank',
            question: 'Une voiture _____ (a red car)',
            options: ['rouge', 'rouges', 'bleu', 'vert'],
            correctAnswer: 0,
            explanation: 'Adjectives agree with the noun'
          }
        ],
        listenings: [
          {
            script: 'Quelle est votre couleur préférée? J\'aime le rouge. Moi, j\'aime le bleu. Et toi? Je préfère le vert.',
            translation: 'What is your favorite color? I like red. I like blue. And you? I prefer green.'
          },
          {
            script: 'Cette voiture est rouge. Cette voiture est bleue. Ces voitures sont vertes. Elles sont belles.',
            translation: 'This car is red. This car is blue. These cars are green. They are beautiful.'
          },
          {
            script: 'J\'ai une voiture blanche et une voiture noire. Mon amie a une voiture jaune. Les voitures sont jolies.',
            translation: 'I have a white car and a black car. My friend has a yellow car. The cars are pretty.'
          },
          {
            script: 'C\'est une grande maison. C\'est une petite voiture. Ce sont de beaux livres. Ils sont intéressants.',
            translation: 'It\'s a big house. It\'s a small car. These are beautiful books. They are interesting.'
          }
        ]
      },
      {
        id: 'A1-09',
        title: 'Nationalities and Countries',
        duration: '20 min',
        topics: [
          'Countries names',
          'Nationalities',
          'Asking where you\'re from',
          'Je suis (I am from)'
        ],
        grammar: [
          {
            title: 'Nationality adjectives',
            explanation: 'Nationality adjectives agree in gender and number with the person or thing they describe. Most nationalities add "-e" for feminine, "-s" for plural. Some are invariable (like "français" which stays the same).',
            examples: [
              { french: 'Je suis français (masc.) / française (fem.)', english: 'I am French.' },
              { french: 'Tu es anglais (masc.) / anglaise (fem.)', english: 'You are English.' },
              { french: 'Il est américain.', english: 'He is American.' },
              { french: 'Elle est américaine.', english: 'She is American.' },
              { french: 'Nous sommes canadiens (masc.) / canadiennes (fem.)', english: 'We are Canadian.' },
              { french: 'Vous êtes espagnols (masc.) / espagnoles (fem.)', english: 'You are Spanish.' },
              { french: 'Ils sont italiens.', english: 'They are Italian.' },
              { french: 'Elles sont italiennes.', english: 'They (fem.) are Italian.' }
            ]
          },
          {
            title: 'De + country',
            explanation: 'Use "de" (or "du", "de la", "des") before country names when expressing origin or nationality. Use "en" for feminine countries (la France → en France), "au" for masculine countries (le Canada → au Canada), "aux" for plural countries (les États-Unis → aux États-Unis).',
            examples: [
              { french: 'Je viens de France.', english: 'I come from France. (en France = in France)' },
              { french: 'Je viens du Canada.', english: 'I come from Canada. (au Canada = in Canada)' },
              { french: 'Je viens des États-Unis.', english: 'I come from the United States. (aux États-Unis = in the US)' },
              { french: 'Je viens d\'Espagne.', english: 'I come from Spain. (d\' before vowel)' },
              { french: 'Je suis de Paris.', english: 'I am from Paris. (city uses de)' }
            ]
          },
          {
            title: 'Je viens de (I come from)',
            explanation: '"Venir de" means "to come from" and is used to express origin. It\'s conjugated with "venir" (je viens, tu viens, il/elle vient, nous venons, vous venez, ils/elles viennent) followed by "de" + place.',
            examples: [
              { french: 'Je viens de France.', english: 'I come from France.' },
              { french: 'Tu viens de Paris.', english: 'You come from Paris.' },
              { french: 'Il vient du Canada.', english: 'He comes from Canada.' },
              { french: 'Elle vient d\'Espagne.', english: 'She comes from Spain.' },
              { french: 'Nous venons de Lyon.', english: 'We come from Lyon.' },
              { french: 'Vous venez des États-Unis.', english: 'You come from the United States.' },
              { french: 'Ils viennent de Londres.', english: 'They come from London.' },
              { french: 'Elles viennent d\'Italie.', english: 'They (fem.) come from Italy.' }
            ]
          },
          {
            title: 'D\'où êtes-vous? (Where are you from?)',
            explanation: '"D\'où" means "from where". To ask where someone is from, use "D\'où êtes-vous?" (formal) or "D\'où viens-tu?" (informal). You can also use "Vous êtes de quel pays?" (What country are you from?) or "Quelle est votre nationalité?" (What is your nationality?).',
            examples: [
              { french: 'D\'où êtes-vous?', english: 'Where are you from? (formal)' },
              { french: 'D\'où viens-tu?', english: 'Where do you come from? (informal)' },
              { french: 'Vous êtes de quel pays?', english: 'What country are you from?' },
              { french: 'Quelle est votre nationalité?', english: 'What is your nationality?' },
              { french: 'Je suis de Paris.', english: 'I am from Paris.' },
              { french: 'Je viens de France.', english: 'I come from France.' }
            ]
          }
        ],
        vocabularies: [
          { french: 'la France', english: 'France', audio: 'france.mp3' },
          { french: 'français', english: 'French (adj)', audio: 'francais.mp3' },
          { french: 'l\'Angleterre', english: 'England', audio: 'angleterre.mp3' },
          { french: 'anglais', english: 'English', audio: 'anglais.mp3' },
          { french: 'les États-Unis', english: 'United States', audio: 'etatsunis.mp3' },
          { french: 'américain', english: 'American', audio: 'americain.mp3' },
          { french: 'le Canada', english: 'Canada', audio: 'canada.mp3' },
          { french: 'canadien', english: 'Canadian', audio: 'canadien.mp3' },
          { french: 'l\'Espagne', english: 'Spain', audio: 'espagne.mp3' },
          { french: 'espagnol', english: 'Spanish', audio: 'espagnol.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'How do you say "I am French"?',
            options: ['Je suis français', 'Je viens de France', 'Je parle français', 'J\'aime la France'],
            correctAnswer: 0,
            explanation: 'Je suis means I am'
          }
        ],
        reading: {
          text: 'Je suis canadien. Je viens de Montréal au Canada. Ma copine est française. Elle vient de Paris. Nous parlons français ensemble. Nous aimons voyager en Europe.',
          questions: [
            'Where is the person from?',
            'Where is the girlfriend from?',
            'What language do they speak together?'
          ]
        },
        listenings: [
          {
            script: 'D\'où venez-vous? Je viens des États-Unis. Et vous? Je suis français. Je viens de Lyon.',
            translation: 'Where are you from? I come from the United States. And you? I am French. I come from Lyon.'
          },
          {
            script: 'Vous êtes de quelle nationalité? Je suis canadien. Et vous? Je suis espagnol. Nous parlons français ensemble.',
            translation: 'What is your nationality? I am Canadian. And you? I am Spanish. We speak French together.'
          },
          {
            script: 'Vous parlez français? Oui, je parle français et anglais. Moi, je parle français, italien et espagnol.',
            translation: 'Do you speak French? Yes, I speak French and English. I speak French, Italian and Spanish.'
          },
          {
            script: 'Où habitez-vous? J\'habite à Paris. C\'est une belle ville. Oui, j\'aime Paris aussi.',
            translation: 'Where do you live? I live in Paris. It\'s a beautiful city. Yes, I also like Paris.'
          }
        ]
      },
      {
        id: 'A1-10',
        title: 'Questions and Interrogatives',
        duration: '20 min',
        topics: [
          'Question words',
          'Forming questions',
          'Comment, Où, Quand',
          'Inversion and Est-ce que'
        ],
        grammar: [
          {
            title: 'Qui (Who), Quoi (What), Quand (When)',
            explanation: 'Question words (interrogatives) are used to ask questions. "Qui" means "who" (subject or object), "Quoi" means "what" (object only, often after prepositions), "Quand" means "when". These words are placed at the beginning of questions.',
            examples: [
              { french: 'Qui est-ce?', english: 'Who is that?' },
              { french: 'Qui parle français?', english: 'Who speaks French?' },
              { french: 'Avec qui parles-tu?', english: 'Who are you talking with?' },
              { french: 'Quoi? / Qu\'est-ce que?', english: 'What?' },
              { french: 'Qu\'est-ce que tu fais?', english: 'What are you doing?' },
              { french: 'De quoi parles-tu?', english: 'What are you talking about?' },
              { french: 'Quand arrives-tu?', english: 'When do you arrive?' },
              { french: 'Quand partez-vous?', english: 'When are you leaving?' }
            ]
          },
          {
            title: 'Où (Where), Comment (How), Pourquoi (Why)',
            explanation: '"Où" means "where", "Comment" means "how", and "Pourquoi" means "why". These question words are placed at the beginning of questions. "Pourquoi" is often answered with "parce que" (because).',
            examples: [
              { french: 'Où habites-tu?', english: 'Where do you live?' },
              { french: 'Où vas-tu?', english: 'Where are you going?' },
              { french: 'D\'où viens-tu?', english: 'Where do you come from?' },
              { french: 'Comment allez-vous?', english: 'How are you?' },
              { french: 'Comment tu fais ça?', english: 'How do you do that?' },
              { french: 'Pourquoi es-tu ici?', english: 'Why are you here?' },
              { french: 'Pourquoi? Parce que...', english: 'Why? Because...' }
            ]
          },
          {
            title: 'Est-ce que...? (Do/Does/Is...?)',
            explanation: '"Est-ce que" is a neutral question marker that turns a statement into a question. It doesn\'t change the word order. Place "est-ce que" at the beginning, followed by the subject and verb. This is the most common way to form questions in French.',
            examples: [
              { french: 'Est-ce que tu parles français?', english: 'Do you speak French?' },
              { french: 'Est-ce que vous êtes prêt?', english: 'Are you ready?' },
              { french: 'Est-ce qu\'il est là?', english: 'Is he there? (est-ce qu\' before vowel)' },
              { french: 'Est-ce que nous allons au cinéma?', english: 'Are we going to the cinema?' },
              { french: 'Est-ce que vous avez faim?', english: 'Are you hungry?' },
              { french: 'Est-ce qu\'elles sont étudiantes?', english: 'Are they students? (fem.)' }
            ]
          },
          {
            title: 'Question formation patterns',
            explanation: 'There are three main ways to form questions in French: 1) Intonation (rising voice at the end), 2) Est-ce que (neutral marker), 3) Inversion (subject-verb reversal). All three are correct; est-ce que is most common in spoken French.',
            examples: [
              { french: 'Tu parles français?', english: 'Do you speak French? (intonation)' },
              { french: 'Est-ce que tu parles français?', english: 'Do you speak French? (est-ce que)' },
              { french: 'Parles-tu français?', english: 'Do you speak French? (inversion)' },
              { french: 'Vous allez où?', english: 'Where are you going? (intonation)' },
              { french: 'Où allez-vous?', english: 'Where are you going? (inversion with question word)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'qui', english: 'who', audio: 'qui.mp3' },
          { french: 'quoi', english: 'what', audio: 'quoi.mp3' },
          { french: 'où', english: 'where', audio: 'ou.mp3' },
          { french: 'quand', english: 'when', audio: 'quand.mp3' },
          { french: 'comment', english: 'how', audio: 'comment.mp3' },
          { french: 'pourquoi', english: 'why', audio: 'pourquoi.mp3' },
          { french: 'combien', english: 'how much / how many', audio: 'combien.mp3' },
          { french: 'quel', english: 'which / what', audio: 'quel.mp3' },
          { french: 'est-ce que', english: 'question marker', audio: 'estceque.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'How do you ask "Where are you from?"',
            options: ['Comment êtes-vous?', 'Où êtes-vous?', 'D\'où êtes-vous?', 'Pourquoi êtes-vous?'],
            correctAnswer: 2,
            explanation: 'D\'où means from where'
          },
          {
            type: 'multiple_choice',
            promptAudio: 'Où habitez-vous? J\'habite à Paris.',
            translation: 'Where do you live? I live in Paris.',
            question: 'Listen and choose the correct meaning.',
            options: [
              { french: 'Où habitez-vous? J\'habite à Paris.', english: 'Where do you live? I live in Paris.' },
              { french: 'Où allez-vous? Je vais à Paris.', english: 'Where are you going? I go to Paris.' },
              { french: 'Qui êtes-vous? Je suis Paris.', english: 'Who are you? I am Paris.' },
              { french: 'Aimez-vous Paris? Oui, j\'aime Paris.', english: 'Do you like Paris? Yes, I like Paris.' }
            ],
            correctAnswer: 0,
            explanation: '"Où habitez-vous?" = Where do you live? "J\'habite à Paris." = I live in Paris.'
          },
          {
            type: 'fill_in_blank',
            question: '_____ tu habites? (Where do you live?)',
            options: ['Comment', 'Pourquoi', 'Où', 'Quand'],
            correctAnswer: 2,
            explanation: 'Où means where'
          }
        ],
        listenings: [
          {
            script: 'Qui est-ce? C\'est mon professeur. Où habitez-vous? J\'habite à Paris. Comment allez-vous? Je vais bien.',
            translation: 'Who is that? That\'s my teacher. Where do you live? I live in Paris. How are you? I\'m fine.'
          },
          {
            script: 'Quand partez-vous? Je pars demain. Où allez-vous? Je vais à Lyon. Pourquoi? Pour voir des amis.',
            translation: 'When are you leaving? I\'m leaving tomorrow. Where are you going? I\'m going to Lyon. Why? To see friends.'
          },
          {
            script: 'Qu\'est-ce que vous faites? Je lis un livre. Comment ça va? Ça va très bien! Combien coûte ce livre? C\'est dix euros.',
            translation: 'What are you doing? I\'m reading a book. How are you? Very well! How much does this book cost? It\'s ten euros.'
          },
          {
            script: 'Est-ce que vous parlez français? Oui, je parle français. Est-ce que vous êtes français? Non, je suis canadien.',
            translation: 'Do you speak French? Yes, I speak French. Are you French? No, I am Canadian.'
          }
        ]
      },
      {
        id: 'A1-11',
        title: 'Asking for Time and Making Plans',
        duration: '20 min',
        topics: [
          'Telling time',
          'Half past, quarter to/from',
          'Morning, afternoon, evening',
          'Making appointments'
        ],
        grammar: [
          {
            title: 'Quelle heure est-il? (What time is it?)',
            explanation: 'To ask for the time, use "Quelle heure est-il?" (formal) or "Quelle heure est-il?" (informal). The answer always starts with "Il est" followed by the hour. Use "et quart" (quarter past), "et demie" (half past), "moins le quart" (quarter to).',
            examples: [
              { french: 'Quelle heure est-il?', english: 'What time is it?' },
              { french: 'Il est neuf heures.', english: 'It is nine o\'clock.' },
              { french: 'Il est neuf heures et quart.', english: 'It is quarter past nine.' },
              { french: 'Il est neuf heures et demie.', english: 'It is half past nine.' },
              { french: 'Il est neuf heures moins le quart.', english: 'It is quarter to nine.' },
              { french: 'Il est dix heures cinq.', english: 'It is five past ten.' },
              { french: 'Il est midi.', english: 'It is noon.' },
              { french: 'Il est minuit.', english: 'It is midnight.' }
            ]
          },
          {
            title: 'À quelle heure...? (At what time...?)',
            explanation: '"À quelle heure" means "at what time". Use it to ask when something happens. The answer uses "à" + time. Use "à" before times (à 8h, à midi, à minuit).',
            examples: [
              { french: 'À quelle heure vous levez-vous?', english: 'At what time do you get up?' },
              { french: 'À quelle heure commence le cours?', english: 'At what time does the class start?' },
              { french: 'Je me lève à sept heures.', english: 'I get up at seven o\'clock.' },
              { french: 'Le cours commence à neuf heures.', english: 'The class starts at nine o\'clock.' },
              { french: 'Nous dînons à vingt heures.', english: 'We have dinner at 8 p.m. (20h).' },
              { french: 'Il arrive à midi.', english: 'He arrives at noon.' }
            ]
          },
          {
            title: 'Il est (It is)',
            explanation: '"Il est" is used to express time. It doesn\'t change for gender or number. Always use "Il est" to tell time, never "C\'est" or "Elle est". Use "heures" (hours) for all times except noon (midi) and midnight (minuit).',
            examples: [
              { french: 'Il est une heure.', english: 'It is one o\'clock. (une, not un)' },
              { french: 'Il est deux heures.', english: 'It is two o\'clock. (heures plural)' },
              { french: 'Il est trois heures vingt.', english: 'It is three twenty.' },
              { french: 'Il est midi.', english: 'It is noon. (no heures)' },
              { french: 'Il est minuit.', english: 'It is midnight. (no heures)' },
              { french: 'Il est 18h30.', english: 'It is 6:30 p.m. (24-hour format)' }
            ]
          },
          {
            title: 'Times of day',
            explanation: 'French uses specific expressions for times of day: "le matin" (morning), "l\'après-midi" (afternoon), "le soir" (evening), "la nuit" (night). Use "du matin" (in the morning), "de l\'après-midi" (in the afternoon), "du soir" (in the evening), "de la nuit" (at night).',
            examples: [
              { french: 'Je me lève le matin.', english: 'I get up in the morning.' },
              { french: 'Je travaille l\'après-midi.', english: 'I work in the afternoon.' },
              { french: 'Je dîne le soir.', english: 'I have dinner in the evening.' },
              { french: 'Je dors la nuit.', english: 'I sleep at night.' },
              { french: 'À huit heures du matin.', english: 'At eight o\'clock in the morning.' },
              { french: 'À trois heures de l\'après-midi.', english: 'At three o\'clock in the afternoon.' },
              { french: 'À vingt heures du soir.', english: 'At eight o\'clock in the evening.' },
              { french: 'À minuit, la nuit.', english: 'At midnight, at night.' }
            ]
          }
        ],
        vocabularies: [
          { french: 'l\'heure', english: 'hour / time', audio: 'heure.mp3' },
          { french: 'minute', english: 'minute', audio: 'minute.mp3' },
          { french: 'le matin', english: 'morning', audio: 'matin.mp3' },
          { french: 'l\'après-midi', english: 'afternoon', audio: 'apresmidi.mp3' },
          { french: 'le soir', english: 'evening', audio: 'soir.mp3' },
          { french: 'la nuit', english: 'night', audio: 'nuit.mp3' },
          { french: 'maintenant', english: 'now', audio: 'maintenant.mp3' },
          { french: 'après', english: 'after', audio: 'apres.mp3' },
          { french: 'avant', english: 'before', audio: 'avant.mp3' }
        ],
        exercises: [
          {
            type: 'translation',
            question: 'Translate: "What time is it?"',
            expectedAnswer: 'quelle heure est-il',
            explanation: 'Quelle heure est-il is how to ask for time'
          }
        ],
        reading: {
          text: 'Quelle heure est-il? Il est neuf heures et demie. Je vais à l\'école à huit heures du matin. Mon cours finit à quinze heures. Le soir, je fais mes devoirs à dix-neuf heures.',
          questions: [
            'What time does the person go to school?',
            'When does the class finish?',
            'What time does the person do homework?'
          ]
        },
        listenings: [
          {
            script: 'Excusez-moi, quelle heure est-il? Il est deux heures vingt. Merci! De rien!',
            translation: 'Excuse me, what time is it? It\'s two twenty. Thank you! You\'re welcome!'
          },
          {
            script: 'À quelle heure vous levez-vous? Je me lève à sept heures. Et vous? Moi, je me lève à huit heures.',
            translation: 'What time do you get up? I get up at seven o\'clock. And you? I get up at eight o\'clock.'
          },
          {
            script: 'Quand commence le cours? Le cours commence à neuf heures. Il finit à onze heures.',
            translation: 'When does the class start? The class starts at nine o\'clock. It finishes at eleven o\'clock.'
          },
          {
            script: 'Il est midi. C\'est l\'heure du déjeuner. Oui, j\'ai faim. Allons manger!',
            translation: 'It is noon. It\'s lunch time. Yes, I\'m hungry. Let\'s go eat!'
          }
        ]
      },
      {
        id: 'A1-12',
        title: 'Irregular Verbs: Aller, Prendre, Venir, Faire',
        duration: '25 min',
        topics: [
          'Aller (to go) conjugation',
          'Prendre (to take) conjugation',
          'Venir (to come) conjugation',
          'Faire (to do/make) conjugation'
        ],
        grammar: [
          {
            title: 'Aller (to go)',
            explanation: 'Aller is a highly irregular but essential verb meaning "to go". It doesn\'t follow any regular pattern, so it must be memorized. It\'s also used to form the near future tense.',
            examples: [
              { french: 'Je vais à Paris', english: 'I go to Paris / I am going to Paris' },
              { french: 'Tu vas bien?', english: 'Are you going well? (How are you?)' },
              { french: 'Nous allons au cinéma', english: 'We go to the cinema' }
            ]
          },
          {
            title: 'Prendre (to take)',
            explanation: 'Prendre means "to take" and is used in many contexts like taking transport, taking food/drinks, or taking decisions. It has irregular conjugations similar to regular -re verbs.',
            examples: [
              { french: 'Je prends un café', english: 'I take a coffee / I have a coffee' },
              { french: 'Tu prends le train?', english: 'Are you taking the train?' },
              { french: 'Elle prend son temps', english: 'She takes her time' }
            ]
          },
          {
            title: 'Venir (to come)',
            explanation: 'Venir means "to come" and is conjugated like tenir (to hold). It\'s used to indicate arrival or origin. "Venir de" means "to have just done" something.',
            examples: [
              { french: 'Je viens de France', english: 'I come from France' },
              { french: 'Tu viens demain?', english: 'Are you coming tomorrow?' },
              { french: 'Nous venons de manger', english: 'We just ate (we come from eating)' }
            ]
          },
          {
            title: 'Faire (to do/to make)',
            explanation: 'Faire is one of the most useful verbs meaning "to do" or "to make". It\'s used in many expressions and has irregular conjugations.',
            examples: [
              { french: 'Je fais mes devoirs', english: 'I do my homework' },
              { french: 'Tu fais du sport?', english: 'Do you play sports?' },
              { french: 'Il fait chaud', english: 'It is hot (weather)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'aller', english: 'to go', audio: 'aller.mp3' },
          { french: 'prendre', english: 'to take', audio: 'prendre.mp3' },
          { french: 'venir', english: 'to come', audio: 'venir.mp3' },
          { french: 'faire', english: 'to do / to make', audio: 'faire.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'Je _____ au restaurant. (I go to the restaurant)',
            options: ['va', 'vas', 'vais', 'allez'],
            correctAnswer: 2,
            explanation: 'Je vais is "I go"'
          },
          {
            type: 'fill_in_blank',
            question: 'Tu _____ un café? (Are you having a coffee?)',
            options: ['prends', 'prend', 'prendons', 'prenez'],
            correctAnswer: 0,
            explanation: 'Tu prends means "you take/have"'
          }
        ],
        listenings: [
          {
            script: 'Je vais à Paris demain. Tu prends le train? Oui, je prends le train. Nous venons avec toi? Bien sûr!',
            translation: 'I\'m going to Paris tomorrow. Are you taking the train? Yes, I\'m taking the train. Are we coming with you? Of course!'
          },
          {
            script: 'Qu\'est-ce que tu fais? Je fais mes devoirs. Tu fais du sport? Oui, je fais du sport tous les jours.',
            translation: 'What are you doing? I\'m doing my homework. Do you play sports? Yes, I play sports every day.'
          },
          {
            script: 'D\'où venez-vous? Je viens de la maison. Vous venez de manger? Oui, nous venons de manger.',
            translation: 'Where are you coming from? I\'m coming from home. Did you just eat? Yes, we just ate.'
          },
          {
            script: 'Où vas-tu? Je vais au supermarché. Tu prends le bus? Non, je vais à pied.',
            translation: 'Where are you going? I\'m going to the supermarket. Are you taking the bus? No, I\'m walking.'
          }
        ]
      },
      {
        id: 'A1-13',
        title: 'Articles and Negation',
        duration: '25 min',
        topics: [
          'Definite articles (le, la, les)',
          'Indefinite articles (un, une, des)',
          'Partitive articles (du, de la)',
          'Negation with ne...pas'
        ],
        grammar: [
          {
            title: 'Definite Articles (the)',
            explanation: 'Definite articles mean "the". "Le" is masculine, "La" is feminine, "Les" is plural. "L\'" is used before vowels. Articles agree with the noun\'s gender and number.',
            examples: [
              { french: 'le livre', english: 'the book (masculine)' },
              { french: 'la pomme', english: 'the apple (feminine)' },
              { french: 'l\'école', english: 'the school (before vowel)' },
              { french: 'les étudiants', english: 'the students (plural)' }
            ]
          },
          {
            title: 'Indefinite Articles (a/an/some)',
            explanation: 'Indefinite articles mean "a/an" or "some". "Un" is masculine, "Une" is feminine, "Des" is plural. They agree with the noun\'s gender and number.',
            examples: [
              { french: 'un garçon', english: 'a boy' },
              { french: 'une fille', english: 'a girl' },
              { french: 'des livres', english: 'some books / books' }
            ]
          },
          {
            title: 'Partitive Articles (some)',
            explanation: 'Partitive articles express quantities of uncountable things (like food). Use "du" (masculine), "de la" (feminine), "de l\'" (before vowel), or "des" (plural).',
            examples: [
              { french: 'du pain', english: 'some bread' },
              { french: 'de la viande', english: 'some meat' },
              { french: 'de l\'eau', english: 'some water' }
            ]
          },
          {
            title: 'Negation: ne...pas',
            explanation: 'To make negative sentences in French, wrap the verb with "ne...pas". "Ne" goes before the verb, "pas" goes after. In informal speech, "ne" is often dropped.',
            examples: [
              { french: 'Je ne parle pas anglais', english: 'I don\'t speak English' },
              { french: 'Il n\'est pas ici', english: 'He is not here (ne becomes n\' before vowel)' },
              { french: 'Tu ne vas pas', english: 'You are not going' }
            ]
          }
        ],
        vocabularies: [
          { french: 'le/la/les', english: 'the', audio: 'articles.mp3' },
          { french: 'un/une/des', english: 'a/an/some', audio: 'indefinite.mp3' },
          { french: 'ne...pas', english: 'not', audio: 'negation.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'Je _____ suis _____ étudiant. (I am not a student)',
            options: ['ne...un', 'ne...pas', 'n\'...pas', 'ne...de'],
            correctAnswer: 1,
            explanation: 'ne...pas means "not"'
          }
        ],
        listenings: [
          {
            script: 'J\'ai le livre. Tu as la pomme. Il a les stylos. Nous avons l\'eau. Vous avez des amis.',
            translation: 'I have the book. You have the apple. He has the pens. We have the water. You have some friends.'
          },
          {
            script: 'J\'ai un livre. Tu as une pomme. Il a des stylos. Nous avons de l\'eau. C\'est bon!',
            translation: 'I have a book. You have an apple. He has some pens. We have some water. It\'s good!'
          },
          {
            script: 'Je veux du pain. Tu veux de la viande? Oui, je veux de la viande. Il veut de l\'eau aussi.',
            translation: 'I want some bread. Do you want some meat? Yes, I want some meat. He wants some water too.'
          },
          {
            script: 'Je ne parle pas anglais. Tu ne manges pas? Non, je ne mange pas. Il n\'est pas ici. Elle n\'a pas de livre.',
            translation: 'I don\'t speak English. Aren\'t you eating? No, I\'m not eating. He is not here. She doesn\'t have a book.'
          }
        ]
      },
      {
        id: 'A1-14',
        title: 'Professions and Transportation',
        duration: '20 min',
        topics: [
          'Job titles and professions',
          'Modes of transportation',
          'Asking about work',
          'Talking about travel'
        ],
        grammar: [
          {
            title: 'Professions and Gender',
            explanation: 'Most profession nouns have masculine and feminine forms. Add "-e" to make feminine, but some are identical, and some are completely different.',
            examples: [
              { french: 'un étudiant / une étudiante', english: 'a student (m/f)' },
              { french: 'un professeur / une professeure', english: 'a professor (m/f)' },
              { french: 'un médecin / une médecin', english: 'a doctor (same form)' }
            ]
          },
          {
            title: 'Transportation with Prepositions',
            explanation: 'Different modes of transport use different prepositions: "en" for most transports (en voiture, en train), "à" for walking and cycling (à pied, à vélo).',
            examples: [
              { french: 'en voiture', english: 'by car' },
              { french: 'en train', english: 'by train' },
              { french: 'à pied', english: 'on foot' },
              { french: 'à vélo', english: 'by bicycle' }
            ]
          }
        ],
        vocabularies: [
          { french: 'le professeur', english: 'teacher / professor', audio: 'professeur.mp3' },
          { french: 'le médecin', english: 'doctor', audio: 'medecin.mp3' },
          { french: 'l\'étudiant(e)', english: 'student', audio: 'etudiant.mp3' },
          { french: 'la voiture', english: 'car', audio: 'voiture.mp3' },
          { french: 'le train', english: 'train', audio: 'train.mp3' },
          { french: 'l\'avion', english: 'airplane', audio: 'avion.mp3' },
          { french: 'le bus', english: 'bus', audio: 'bus.mp3' },
          { french: 'le vélo', english: 'bicycle', audio: 'velo.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'Je voyage _____. (I travel by plane)',
            options: ['à avion', 'en avion', 'de avion', 'avec avion'],
            correctAnswer: 1,
            explanation: 'en avion means by plane'
          }
        ],
        listenings: [
          {
            script: 'Qu\'est-ce que vous faites dans la vie? Je suis étudiant. Et vous? Je suis professeur. Il est médecin.',
            translation: 'What do you do for a living? I am a student. And you? I am a teacher. He is a doctor.'
          },
          {
            script: 'Comment vous allez au travail? Je vais en voiture. Et vous? Je prends le train. Elle va à pied.',
            translation: 'How do you go to work? I go by car. And you? I take the train. She walks.'
          },
          {
            script: 'Vous voyagez comment? Je voyage en avion. C\'est rapide! Oui, mais c\'est cher aussi.',
            translation: 'How do you travel? I travel by plane. It\'s fast! Yes, but it\'s expensive too.'
          },
          {
            script: 'Je suis étudiant en médecine. Ma sœur est professeure. Mon père est médecin. Ma mère est étudiante aussi.',
            translation: 'I am a medical student. My sister is a teacher. My father is a doctor. My mother is also a student.'
          }
        ]
      }
    ]
  },
  A2: {
    level: 'A2',
    title: 'French Elementary (A2)',
    description: 'Build confidence with everyday conversations and past tense',
    color: '#10B981',
    lessons: [
      {
        id: 'A2-01',
        title: 'Passé Composé (Past Tense)',
        duration: '30 min',
        topics: [
          'Forming passé composé',
          'Avoir as auxiliary verb',
          'Être as auxiliary verb (DR MRS VANDERTRAMP)',
          'Regular and irregular past participles'
        ],
        grammar: [
          {
            title: 'Avoir + past participle',
            explanation: 'Most verbs form the passé composé with the auxiliary avoir + past participle. The past participle is invariable (no agreement) when the direct object comes after the verb. Common irregular participles: eu (avoir), été (être), fait (faire), pris (prendre), vu (voir), mis (mettre), dit (dire), lu (lire). Time expressions such as hier, ce matin, la semaine dernière are frequent.',
            examples: [
              { french: "J'ai mangé à midi.", english: 'I ate at noon.' },
              { french: "Tu as pris le bus hier.", english: 'You took the bus yesterday.' },
              { french: "Ils ont vu un film français.", english: 'They saw a French film.' },
              { french: "Nous avons fait nos devoirs.", english: 'We did our homework.' }
            ]
          },
          {
            title: 'Être + past participle (DR MRS VANDERTRAMP) & pronominal verbs',
            explanation: 'A smaller group of intransitive verbs of movement/change form the passé composé with être (aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, retourner, tomber, devenir, revenir, etc.). All pronominal verbs (se lever, s’installer, se souvenir, etc.) also use être.',
            examples: [
              { french: "Elle est allée au marché.", english: 'She went to the market.' },
              { french: "Nous sommes arrivés à 10h.", english: 'We arrived at 10 a.m.' },
              { french: "Je me suis levé(e) tôt.", english: 'I got up early.' },
              { french: "Il est né en 2000 et il est devenu médecin.", english: 'He was born in 2000 and became a doctor.' }
            ]
          },
          {
            title: 'Agreement of the past participle',
            explanation: 'With être, the past participle agrees in gender and number with the subject (–e for feminine, –s for plural). With avoir, there is no agreement unless the direct object precedes the verb (object pronoun le/la/les or a relative pronoun que).',
            examples: [
              { french: "Elle est partie tôt.", english: 'She left early.' },
              { french: "Ils sont arrivés en retard.", english: 'They arrived late.' },
              { french: "Les photos que j\'ai prises sont belles.", english: 'The photos that I took are beautiful. (agreement because the object precedes)'}
            ]
          },
          {
            title: 'Negative form in passé composé',
            explanation: 'Place ne … pas (jamais, plus, rien, etc.) around the auxiliary (avoir/être). Object pronouns come before the auxiliary. With ne … personne, personne usually comes after the past participle.',
            examples: [
              { french: "Je n\'ai pas regardé la télé.", english: 'I did not watch TV.' },
              { french: "Il n\'est jamais venu.", english: 'He never came.' },
              { french: "Nous ne les avons pas vus.", english: 'We did not see them.' },
              { french: "Je n\'ai vu personne.", english: 'I saw nobody.' }
            ]
          }
        ],
        vocabularies: [
          { french: 'J\'ai mangé', english: 'I ate / I have eaten', audio: 'jaimange.mp3' },
          { french: 'Il a parlé', english: 'He spoke', audio: 'ilaparle.mp3' },
          { french: 'Je suis allé(e)', english: 'I went', audio: 'jesuisalle.mp3' },
          { french: 'Il est venu', english: 'He came', audio: 'ilestvenu.mp3' },
          { french: 'hier', english: 'yesterday', audio: 'hier.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'Hier, je _____ un livre. (Yesterday, I read a book)',
            options: ['lit', 'lire', 'ai lu', 'lis'],
            correctAnswer: 2,
            explanation: 'Passé composé of lire is "ai lu"'
          },
          {
            type: 'fill_in_blank',
            question: 'Elle _____ à Paris. (She went to Paris)',
            options: ['va', 'est allée', 'aller', 'a allé'],
            correctAnswer: 1,
            explanation: 'Aller uses être, so "est allée"'
          },
          {
            type: 'translation',
            question: 'Translate: "We visited the museum yesterday"',
            expectedAnswer: 'nous avons visité le musée hier',
            alternatives: ['on a visité le musée hier'],
            explanation: 'Visiter with avoir; time word often at end'
          },
          {
            type: 'multiple_choice',
            question: 'Which uses être as an auxiliary in passé composé?',
            options: ['manger', 'venir', 'lire', 'prendre'],
            correctAnswer: 1,
            explanation: 'Venir is an être verb (movement)'
          },
          {
            type: 'fill_in_blank',
            question: 'Nous _____ (prendre) le bus ce matin.',
            options: ['avons pris', 'sommes pris', 'avons prende', 'prenons'],
            correctAnswer: 0,
            explanation: 'Prendre → pris; uses avoir'
          },
          {
            type: 'multiple_choice',
            question: 'Choose the correct negative: "I did not watch TV"',
            options: [
              'Je ne regarde pas la télé',
              'Je n’ai pas regardé la télé',
              'Je ne regardais pas la télé',
              'Je ne regarderai pas la télé'
            ],
            correctAnswer: 1,
            explanation: 'Passé composé requires auxiliary inside ne…pas'
          },
          {
            type: 'matching',
            pairs: [
              { french: 'j’ai vu', english: 'I saw' },
              { french: 'nous sommes arrivés', english: 'we arrived' },
              { french: 'elle a pris', english: 'she took' },
              { french: 'ils ont écrit', english: 'they wrote' }
            ]
          }
        ],
        reading: {
          text: 'Hier, j\'ai mangé dans un restaurant français. J\'ai pris une salade et du poisson. C\'était très bon! Après, je suis allé au cinéma avec des amis. Nous avons regardé un film français. J\'ai passé une excellente soirée!',
          questions: [
            'Where did the person eat yesterday?',
            'What did the person order?',
            'What did the person do after dinner?'
          ]
        },
        listenings: [
          {
            script: 'Qu\'avez-vous fait hier soir? J\'ai mangé au restaurant avec ma famille. Et vous? Je suis resté à la maison. J\'ai regardé la télévision.',
            translation: 'What did you do last night? I ate at the restaurant with my family. And you? I stayed at home. I watched television.'
          },
          {
            script: 'Hier, je suis allé au cinéma. J\'ai vu un film français. C\'était très intéressant. Moi aussi, j\'ai aimé le film.',
            translation: 'Yesterday, I went to the cinema. I saw a French film. It was very interesting. I also liked the film.'
          },
          {
            script: 'Qu\'est-ce que vous avez fait ce matin? J\'ai fait du sport. Ensuite, j\'ai pris une douche. Très bien!',
            translation: 'What did you do this morning? I did sports. Then, I took a shower. Very good!'
          },
          {
            script: 'Samedi dernier, nous avons visité un musée. Nous avons vu beaucoup de tableaux. C\'était magnifique!',
            translation: 'Last Saturday, we visited a museum. We saw many paintings. It was magnificent!'
          }
        ]
      },
      {
        id: 'A2-02',
        title: 'Future Tense (Futur Simple)',
        duration: '25 min',
        topics: [
          'Forming future tense',
          'Future endings',
          'Irregular stems',
          'Using future tense'
        ],
        grammar: [
          {
            title: 'Infinitive + future endings',
            explanation: 'The futur simple (simple future) is formed by adding specific endings to the infinitive of the verb. For most -ER and -IR verbs, add -ai, -as, -a, -ons, -ez, -ont to the infinitive. For -RE verbs, drop the final "e" first. The endings are the same for all regular verbs.',
            examples: [
              { french: 'Je parler-ai', english: 'I will speak (parler + ai)' },
              { french: 'Tu parler-as', english: 'You will speak (parler + as)' },
              { french: 'Il/Elle parler-a', english: 'He/She will speak (parler + a)' },
              { french: 'Nous parler-ons', english: 'We will speak (parler + ons)' },
              { french: 'Vous parler-ez', english: 'You will speak (parler + ez)' },
              { french: 'Ils/Elles parler-ont', english: 'They will speak (parler + ont)' },
              { french: 'Je finir-ai', english: 'I will finish (finir + ai)' },
              { french: 'Je vendr-ai', english: 'I will sell (vendre → vendr + ai, drop e)' },
              { french: 'Tu vendr-as', english: 'You will sell (vendre → vendr + as)' },
              { french: 'Il vendr-a', english: 'He will sell (vendre → vendr + a)' },
              { french: 'Nous vendr-ons', english: 'We will sell (vendre → vendr + ons)' },
              { french: 'Vous vendr-ez', english: 'You will sell (vendre → vendr + ez)' },
              { french: 'Ils vendr-ont', english: 'They will sell (vendre → vendr + ont)' }
            ]
          },
          {
            title: 'Future vs aller + infinitive',
            explanation: 'There are two ways to express the future in French: "futur simple" (je parlerai) and "futur proche" (je vais parler). The futur proche (near future) uses "aller + infinitive" and is more common in spoken French. The futur simple is used for more distant or formal future events.',
            examples: [
              { french: 'Je vais parler demain.', english: 'I am going to speak tomorrow. (futur proche - near future)' },
              { french: 'Je parlerai français.', english: 'I will speak French. (futur simple - formal/distant)' },
              { french: 'Tu vas manger?', english: 'Are you going to eat? (futur proche - common in speech)' },
              { french: 'Tu mangeras plus tard.', english: 'You will eat later. (futur simple - more formal)' },
              { french: 'Il va finir bientôt.', english: 'He is going to finish soon. (futur proche)' },
              { french: 'Il finira l\'année prochaine.', english: 'He will finish next year. (futur simple - distant)' }
            ]
          },
          {
            title: 'Irregular future stems',
            explanation: 'Some verbs have irregular stems in the futur simple. These must be memorized. Common irregular verbs: être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, voir → verr-, pouvoir → pourr-, vouloir → voudr-, devoir → devr-, savoir → saur-.',
            examples: [
              { french: 'Je ser-ai, Tu ser-as, Il ser-a', english: 'I/You/He will be (être → ser-)' },
              { french: 'Nous ser-ons, Vous ser-ez, Ils ser-ont', english: 'We/You/They will be' },
              { french: 'J\'aur-ai, Tu aur-as, Il aur-a', english: 'I/You/He will have (avoir → aur-)' },
              { french: 'Nous aur-ons, Vous aur-ez, Ils aur-ont', english: 'We/You/They will have' },
              { french: 'J\'ir-ai, Tu ir-as, Il ir-a', english: 'I/You/He will go (aller → ir-)' },
              { french: 'Je fer-ai, Tu fer-as, Il fer-a', english: 'I/You/He will do/make (faire → fer-)' },
              { french: 'Je viendr-ai, Tu viendr-as', english: 'I/You will come (venir → viendr-)' },
              { french: 'Je pourr-ai, Tu pourr-as', english: 'I/You will be able (pouvoir → pourr-)' },
              { french: 'Je voudr-ai, Tu voudr-as', english: 'I/You will want (vouloir → voudr-)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'Je parlerai', english: 'I will speak', audio: 'jeparlerai.mp3' },
          { french: 'Tu mangeras', english: 'You will eat', audio: 'tumangeras.mp3' },
          { french: 'Il finira', english: 'He will finish', audio: 'ilfinira.mp3' },
          { french: 'demain', english: 'tomorrow', audio: 'demain.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'Demain, nous _____ au café. (Tomorrow, we will go to the café)',
            options: ['allons', 'irons', 'aller', 'allées'],
            correctAnswer: 1,
            explanation: 'Future of aller is irons'
          },
          {
            type: 'fill_in_blank',
            question: 'Je _____ (être) en France l’année prochaine.',
            options: ['serai', 'suis', 'serais', 'étais'],
            correctAnswer: 0,
            explanation: 'Future simple of être → je serai'
          },
          {
            type: 'multiple_choice',
            question: 'Which sentence is futur proche (near future)?',
            options: [
              'Je voyagerai demain',
              'Je vais voyager demain',
              'Je voyage demain',
              'Je voyagerais demain'
            ],
            correctAnswer: 1,
            explanation: 'Aller + infinitif is futur proche'
          },
          {
            type: 'translation',
            question: 'Translate: "She will finish at 6 p.m."',
            expectedAnswer: 'elle finira à dix-huit heures',
            alternatives: ['elle finira à 18h'],
            explanation: 'Future simple with time expression'
          },
          {
            type: 'matching',
            pairs: [
              { french: 'j’irai', english: 'I will go' },
              { french: 'tu verras', english: 'you will see' },
              { french: 'il fera', english: 'he will do' },
              { french: 'nous aurons', english: 'we will have' }
            ]
          }
        ],
        listenings: [
          {
            script: 'Demain, je parlerai français. Tu mangeras au restaurant. Il finira son travail. Nous irons au cinéma.',
            translation: 'Tomorrow, I will speak French. You will eat at the restaurant. He will finish his work. We will go to the cinema.'
          },
          {
            script: 'Que ferez-vous ce week-end? Je voyagerai à Paris. Et vous? Je resterai à la maison. J\'étudierai le français.',
            translation: 'What will you do this weekend? I will travel to Paris. And you? I will stay at home. I will study French.'
          },
          {
            script: 'Dans une semaine, nous partirons en vacances. Vous viendrez avec nous? Oui, je viendrai avec plaisir!',
            translation: 'In a week, we will leave on vacation. Will you come with us? Yes, I will come with pleasure!'
          },
          {
            script: 'L\'année prochaine, je serai étudiant. Tu seras professeur. Il sera médecin. Nous serons amis.',
            translation: 'Next year, I will be a student. You will be a teacher. He will be a doctor. We will be friends.'
          }
        ]
      },
      {
        id: 'A2-03',
        title: 'Shopping and Directions',
        duration: '20 min',
        topics: [
          'Shopping vocabulary',
          'Asking for prices',
          'Giving directions',
          'Prepositions of place'
        ],
        grammar: [
          {
            title: 'Combien (How much)',
            explanation: '"Combien" means "how much" or "how many". Use "Combien" to ask about prices, quantities, or amounts. It\'s often followed by "ça coûte" (does it cost), "de" (of), or a question word. "Combien" doesn\'t change for gender or number.',
            examples: [
              { french: 'Combien ça coûte?', english: 'How much does it cost?' },
              { french: 'Combien de pommes?', english: 'How many apples?' },
              { french: 'Combien de temps?', english: 'How much time?' },
              { french: 'Combien coûte ce livre?', english: 'How much does this book cost?' },
              { french: 'Combien vous devez?', english: 'How much do you owe?' },
              { french: 'C\'est combien?', english: 'How much is it? (informal)' },
              { french: 'Combien de personnes?', english: 'How many people?' },
              { french: 'À combien?', english: 'At what price? / How much?' }
            ]
          },
          {
            title: 'Indicative directions',
            explanation: 'To give directions, use imperative verbs (commands). Common direction verbs: "allez" (go), "tournez" (turn), "prenez" (take), "continuez" (continue), "arrêtez-vous" (stop). Use "à droite" (to the right), "à gauche" (to the left), "tout droit" (straight ahead).',
            examples: [
              { french: 'Allez tout droit.', english: 'Go straight ahead.' },
              { french: 'Tournez à droite.', english: 'Turn right.' },
              { french: 'Tournez à gauche.', english: 'Turn left.' },
              { french: 'Prenez la première rue.', english: 'Take the first street.' },
              { french: 'Continuez jusqu\'à la gare.', english: 'Continue until the station.' },
              { french: 'Allez tout droit, puis tournez à gauche.', english: 'Go straight ahead, then turn left.' },
              { french: 'C\'est à droite.', english: 'It\'s on the right.' },
              { french: 'C\'est à gauche.', english: 'It\'s on the left.' }
            ]
          },
          {
            title: 'Prepositions (à, en, dans, sur)',
            explanation: 'Prepositions indicate location, direction, or relationship. "À" means "to/at/in", "en" means "in/by" (transport, countries), "dans" means "inside/in", "sur" means "on/upon". The choice depends on the context and what follows.',
            examples: [
              { french: 'Je vais à Paris.', english: 'I am going to Paris. (à = to)' },
              { french: 'Je suis à la maison.', english: 'I am at home. (à = at)' },
              { french: 'Je voyage en France.', english: 'I travel in France. (en = in, feminine countries)' },
              { french: 'Je vais en train.', english: 'I go by train. (en = by, transport)' },
              { french: 'Je suis dans la voiture.', english: 'I am in the car. (dans = inside)' },
              { french: 'Le livre est dans le sac.', english: 'The book is in the bag. (dans = inside)' },
              { french: 'Le livre est sur la table.', english: 'The book is on the table. (sur = on)' },
              { french: 'Je vais sur le pont.', english: 'I am going on the bridge. (sur = on/upon)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'Combien ça coûte?', english: 'How much does it cost?', audio: 'combien.mp3' },
          { french: 'Je voudrais', english: 'I would like', audio: 'voudrais.mp3' },
          { french: 'Où est...?', english: 'Where is...?', audio: 'ouest.mp3' },
          { french: 'Tournez à droite', english: 'Turn right', audio: 'tournez.mp3' },
          { french: 'Tout droit', english: 'Straight ahead', audio: 'toutdroit.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'How do you say "I would like" in French?',
            options: ['Je voudrais', 'Je suis', 'J\'ai', 'Je vais'],
            correctAnswer: 0,
            explanation: 'Je voudrais is the polite way to say "I would like"'
          },
          {
            type: 'multiple_choice',
            promptAudio: 'Combien ça coûte? C\'est dix euros. D\'accord, je prends ça.',
            translation: 'How much does it cost? It\'s ten euros. Okay, I\'ll take that.',
            question: 'Listen and choose what happened.',
            options: [
              { french: 'Combien ça coûte? Je l\'achète.', english: 'Person asked for price and bought item' },
              { french: 'Où est la gare?', english: 'Person asked directions' },
              { french: 'Je voudrais un café.', english: 'Person ordered food' },
              { french: 'Appelez un taxi, s\'il vous plaît.', english: 'Person called taxi' }
            ],
            correctAnswer: 0,
            explanation: 'The audio is about asking price and buying something.'
          },
          {
            type: 'fill_in_blank',
            question: '_____ à gauche, puis allez tout droit.',
            options: ['Tournez', 'Tourne', 'Tournes', 'Tournez-vous'],
            correctAnswer: 0,
            explanation: 'Imperative plural/polite: Tournez'
          },
          {
            type: 'translation',
            question: 'Translate: "Where is the station, please?"',
            expectedAnswer: 'où est la gare s\'il vous plaît',
            alternatives: ['où est la gare, s\'il vous plaît'],
            explanation: 'Polite request formula'
          },
          {
            type: 'multiple_choice',
            question: 'Choose the correct preposition: "Je vais ___ bus"',
            options: ['à', 'en', 'au', 'chez'],
            correctAnswer: 1,
            explanation: 'Most transports use en (en bus)'
          },
          {
            type: 'matching',
            pairs: [
              { french: 'la caisse', english: 'cash register' },
              { french: 'le reçu', english: 'receipt' },
              { french: 'la cabine d\'essayage', english: 'changing room' },
              { french: 'la réduction', english: 'discount' }
            ]
          }
        ],
        reading: {
          text: 'Excusez-moi, où est la gare, s\'il vous plaît? La gare? Vous allez tout droit, puis vous tournez à gauche. Merci beaucoup! De rien.',
          questions: [
            'Where is the person trying to go?',
            'What directions are given?'
          ]
        },
        listenings: [
          {
            script: 'Combien ça coûte? C\'est dix euros. D\'accord, je prends ça. Merci! Bonne journée!',
            translation: 'How much does it cost? It\'s ten euros. Okay, I\'ll take that. Thanks! Have a nice day!'
          },
          {
            script: 'Je voudrais acheter cette chemise. Elle coûte vingt-cinq euros. C\'est cher mais c\'est beau. Je prends.',
            translation: 'I would like to buy this shirt. It costs twenty-five euros. It\'s expensive but it\'s nice. I\'ll take it.'
          },
          {
            script: 'Excusez-moi, où est la caisse? La caisse est là-bas. Merci beaucoup. Pas de problème!',
            translation: 'Excuse me, where is the cash register? The cash register is over there. Thank you very much. No problem!'
          },
          {
            script: 'Avez-vous cette veste en taille moyenne? Oui, voici la dernière. Parfait, je l\'achète.',
            translation: 'Do you have this jacket in medium size? Yes, here is the last one. Perfect, I\'ll buy it.'
          }
        ]
      },
      {
        id: 'A2-04',
        title: 'Daily Routines',
        duration: '20 min',
        topics: [
          'Morning routine',
          'Work and school activities',
          'Evening activities',
          'Time expressions'
        ],
        grammar: [
          {
            title: 'Reflexive verbs (se lever, se coucher)',
            explanation: 'Reflexive verbs are verbs where the subject and object are the same (I wake myself up). They use reflexive pronouns (me, te, se, nous, vous, se) before the verb. In the passé composé, they use "être" as auxiliary. Common reflexive verbs: se lever (to get up), se coucher (to go to bed), se laver (to wash oneself), s\'habiller (to dress oneself).',
            examples: [
              { french: 'Je me lève à sept heures.', english: 'I get up at seven o\'clock. (me = myself)' },
              { french: 'Tu te lèves à huit heures.', english: 'You get up at eight o\'clock. (te = yourself)' },
              { french: 'Il/Elle se lève tôt.', english: 'He/She gets up early. (se = himself/herself)' },
              { french: 'Nous nous levons le matin.', english: 'We get up in the morning. (nous = ourselves)' },
              { french: 'Vous vous levez à quelle heure?', english: 'What time do you get up? (vous = yourself/yourselves)' },
              { french: 'Ils/Elles se lèvent tard.', english: 'They get up late. (se = themselves)' },
              { french: 'Je me couche à onze heures.', english: 'I go to bed at eleven o\'clock.' },
              { french: 'Tu te laves le matin.', english: 'You wash yourself in the morning.' },
              { french: 'Elle s\'habille rapidement.', english: 'She dresses herself quickly.' },
              { french: 'Je me suis levé(e) tôt.', english: 'I got up early. (passé composé with être)' },
              { french: 'Nous nous sommes couchés à minuit.', english: 'We went to bed at midnight. (passé composé)' }
            ]
          },
          {
            title: 'Time expressions',
            explanation: 'Time expressions help indicate when actions occur. Common expressions: "le matin" (in the morning), "l\'après-midi" (in the afternoon), "le soir" (in the evening), "la nuit" (at night), "tous les jours" (every day), "une fois par semaine" (once a week), "souvent" (often), "parfois" (sometimes), "toujours" (always), "jamais" (never).',
            examples: [
              { french: 'Je me lève le matin.', english: 'I get up in the morning.' },
              { french: 'Je travaille l\'après-midi.', english: 'I work in the afternoon.' },
              { french: 'Je dîne le soir.', english: 'I have dinner in the evening.' },
              { french: 'Je dors la nuit.', english: 'I sleep at night.' },
              { french: 'Je fais du sport tous les jours.', english: 'I do sports every day.' },
              { french: 'Je vais au cinéma une fois par semaine.', english: 'I go to the cinema once a week.' },
              { french: 'Je lis souvent.', english: 'I read often.' },
              { french: 'Je voyage parfois.', english: 'I travel sometimes.' },
              { french: 'Je suis toujours content.', english: 'I am always happy.' },
              { french: 'Je ne suis jamais en retard.', english: 'I am never late.' }
            ]
          },
          {
            title: 'Adverbs of frequency',
            explanation: 'Adverbs of frequency indicate how often something happens. Common adverbs: "toujours" (always), "souvent" (often), "parfois" (sometimes), "rarement" (rarely), "jamais" (never). They are usually placed after the verb (or after the auxiliary in compound tenses). With negation, "jamais" means "never" and is used with "ne...pas" or "ne...jamais".',
            examples: [
              { french: 'Je vais toujours au cinéma.', english: 'I always go to the cinema.' },
              { french: 'Tu manges souvent des fruits.', english: 'You often eat fruits.' },
              { french: 'Il lit parfois des livres.', english: 'He sometimes reads books.' },
              { french: 'Elle voyage rarement.', english: 'She rarely travels.' },
              { french: 'Nous ne sommes jamais en retard.', english: 'We are never late. (ne...jamais)' },
              { french: 'Vous mangez toujours à la maison?', english: 'Do you always eat at home?' },
              { french: 'Ils vont souvent au restaurant.', english: 'They often go to the restaurant.' },
              { french: 'Elles ne font jamais de sport.', english: 'They never do sports. (ne...jamais)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'Je me lève', english: 'I get up', audio: 'jemeleve.mp3' },
          { french: 'Je me couche', english: 'I go to bed', audio: 'jemecouche.mp3' },
          { french: 'Je prends mon petit déjeuner', english: 'I have breakfast', audio: 'petitdej.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'Je me _____ à sept heures. (I get up at seven o\'clock)',
            options: ['lève', 'laves', 'lève-moi', 'léve'],
            correctAnswer: 0,
            explanation: 'Reflexive verb se lever → je me lève'
          },
          {
            type: 'fill_in_blank',
            question: 'Le soir, nous _____ (se coucher) à dix heures.',
            options: ['nous couchons', 'nous nous couchons', 'se coucher', 'nous sommes couchés'],
            correctAnswer: 1,
            explanation: 'Reflexive present: nous nous couchons'
          },
          {
            type: 'translation',
            question: 'Translate: "I have breakfast at 7:30."',
            expectedAnswer: 'je prends mon petit déjeuner à sept heures trente',
            alternatives: ['je prends mon petit-déjeuner à 7h30'],
            explanation: 'Prendre le petit déjeuner'
          },
          {
            type: 'multiple_choice',
            question: 'Choose a frequency adverb meaning "often"',
            options: ['souvent', 'rarement', 'parfois', 'toujours'],
            correctAnswer: 0,
            explanation: 'Souvent = often'
          }
        ],
        listenings: [
          {
            script: 'Je me lève à sept heures. Je prends ma douche. Je mange mon petit déjeuner. Je me couche à onze heures.',
            translation: 'I get up at seven o\'clock. I take my shower. I eat my breakfast. I go to bed at eleven o\'clock.'
          },
          {
            script: 'Qu\'est-ce que tu fais le matin? Je me lève tôt. Je fais du sport. Je prends mon petit déjeuner. Ensuite, je vais au travail.',
            translation: 'What do you do in the morning? I get up early. I do sports. I have breakfast. Then, I go to work.'
          },
          {
            script: 'Comment est votre routine? Le matin, je me lève à six heures. Le soir, je me couche à dix heures. Je prends ma douche tous les jours.',
            translation: 'What is your routine? In the morning, I get up at six o\'clock. In the evening, I go to bed at ten o\'clock. I take a shower every day.'
          },
          {
            script: 'Vous vous levez à quelle heure? Je me lève à huit heures. Et vous? Je me lève à sept heures. Vous vous couchez tard? Non, je me couche tôt.',
            translation: 'What time do you get up? I get up at eight o\'clock. And you? I get up at seven o\'clock. Do you go to bed late? No, I go to bed early.'
          }
        ]
      }
    ]
  },
  B1: {
    level: 'B1',
    title: 'French Intermediate (B1)',
    description: 'Express opinions, discuss experiences, and handle complex situations',
    color: '#F59E0B',
    lessons: [
      {
        id: 'B1-01',
        title: 'Conditional Tense',
        duration: '30 min',
        topics: [
          'Forming conditional tense',
          'Si clauses (if clauses)',
          'Polite requests',
          'Expressing wishes'
        ],
        grammar: [
          {
            title: 'Future stem + conditional endings',
            explanation: 'The conditional tense (le conditionnel) is formed using the future stem + conditional endings (-ais, -ais, -ait, -ions, -iez, -aient). The future stem is the same as the future simple stem. Regular verbs: use infinitive + endings. Irregular verbs: use irregular future stem + endings.',
            examples: [
              { french: 'Je parler-ais', english: 'I would speak (parler + ais)' },
              { french: 'Tu parler-ais', english: 'You would speak (parler + ais)' },
              { french: 'Il/Elle parler-ait', english: 'He/She would speak (parler + ait)' },
              { french: 'Nous parler-ions', english: 'We would speak (parler + ions)' },
              { french: 'Vous parler-iez', english: 'You would speak (parler + iez)' },
              { french: 'Ils/Elles parler-aient', english: 'They would speak (parler + aient)' },
              { french: 'Je ser-ais, Tu ser-ais, Il ser-ait', english: 'I/You/He would be (être → ser-)' },
              { french: 'J\'aur-ais, Tu aur-ais, Il aur-ait', english: 'I/You/He would have (avoir → aur-)' },
              { french: 'J\'ir-ais, Tu ir-ais, Il ir-ait', english: 'I/You/He would go (aller → ir-)' },
              { french: 'Je fer-ais, Tu fer-ais, Il fer-ait', english: 'I/You/He would do/make (faire → fer-)' },
              { french: 'Je pourr-ais, Tu pourr-ais', english: 'I/You would be able (pouvoir → pourr-)' },
              { french: 'Je voudr-ais, Tu voudr-ais', english: 'I/You would want (vouloir → voudr-)' }
            ]
          },
          {
            title: 'Si + imparfait + conditionnel',
            explanation: 'The conditional is often used in "si clauses" (if clauses) to express hypothetical situations. Structure: "Si + imparfait" (if clause) + "conditionnel" (result clause). This expresses "if X happened, then Y would happen" (hypothetical present/future).',
            examples: [
              { french: 'Si j\'avais de l\'argent, j\'achèterais une voiture.', english: 'If I had money, I would buy a car.' },
              { french: 'Si tu venais, nous irions au cinéma.', english: 'If you came, we would go to the cinema.' },
              { french: 'Si elle étudiait plus, elle réussirait.', english: 'If she studied more, she would succeed.' },
              { french: 'Si nous avions le temps, nous voyagerions.', english: 'If we had time, we would travel.' },
              { french: 'Si vous étiez ici, je serais heureux.', english: 'If you were here, I would be happy.' },
              { french: 'Si elles parlaient français, elles comprendraient.', english: 'If they (fem.) spoke French, they would understand.' },
              { french: 'Si j\'étais riche, je voyagerais partout.', english: 'If I were rich, I would travel everywhere.' },
              { french: 'Si tu pouvais, tu viendrais?', english: 'If you could, would you come?' }
            ]
          },
          {
            title: 'Using conditional for politeness',
            explanation: 'The conditional is commonly used to make polite requests and soften statements. Instead of "Je veux" (I want), use "Je voudrais" (I would like). Instead of "Je peux" (I can), use "Je pourrais" (I could/would be able). This makes requests more polite and less direct.',
            examples: [
              { french: 'Je voudrais un café, s\'il vous plaît.', english: 'I would like a coffee, please. (polite)' },
              { french: 'Tu voudrais quoi?', english: 'What would you like? (polite)' },
              { french: 'Il voudrait parler avec vous.', english: 'He would like to speak with you. (polite)' },
              { french: 'Elle aimerait commander.', english: 'She would like to order. (polite)' },
              { french: 'Nous souhaiterions réserver une table.', english: 'We would like to reserve a table. (polite)' },
              { french: 'Vous pourriez m\'aider?', english: 'Could you help me? (polite request)' },
              { french: 'Je pourrais vous poser une question?', english: 'Could I ask you a question? (polite)' },
              { french: 'Pourrais-je avoir l\'addition?', english: 'Could I have the check? (very polite)' },
              { french: 'Auriez-vous l\'heure?', english: 'Would you have the time? (polite)' },
              { french: 'Pourriez-vous répéter?', english: 'Could you repeat? (polite request)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'Je voudrais', english: 'I would like', audio: 'voudrais.mp3' },
          { french: 'Si j\'avais de l\'argent', english: 'If I had money', audio: 'siaj.mp3' },
          { french: 'J\'aimerais', english: 'I would like/love', audio: 'jaimerais.mp3' }
        ],
        exercises: [
          {
            type: 'multiple_choice',
            question: 'How do you politely say "Can I have?"',
            options: ['Je peux avoir', 'J\'aurais', 'Pourrais-je avoir', 'Avoir'],
            correctAnswer: 2,
            explanation: 'Pourrais-je avoir is the most polite conditional form'
          }
        ]
      },
      {
        id: 'B1-02',
        title: 'Subjunctive Mood (Le Subjonctif)',
        duration: '35 min',
        topics: [
          'When to use subjunctive',
          'Subjunctive formation',
          'Irregular subjunctive forms',
          'Common triggers'
        ],
        grammar: [
          {
            title: 'Subjunctive endings',
            explanation: 'The subjunctive (le subjonctif) is a mood used to express doubt, emotion, necessity, or uncertainty. It\'s formed by taking the "ils" form of the present indicative, dropping "-ent", and adding subjunctive endings: -e, -es, -e, -ions, -iez, -ent. Regular verbs follow this pattern, but many verbs have irregular stems.',
            examples: [
              { french: 'Je parle (subj: que je parl-e)', english: 'that I speak (parler → parl-)' },
              { french: 'Tu parles (subj: que tu parl-es)', english: 'that you speak' },
              { french: 'Il/Elle parle (subj: qu\'il/elle parl-e)', english: 'that he/she speak' },
              { french: 'Nous parlons (subj: que nous parl-ions)', english: 'that we speak' },
              { french: 'Vous parlez (subj: que vous parl-iez)', english: 'that you speak' },
              { french: 'Ils/Elles parlent (subj: qu\'ils/elles parl-ent)', english: 'that they speak' },
              { french: 'que je sois, que tu sois, qu\'il soit', english: 'that I/you/he be (être → irregular)' },
              { french: 'que j\'aie, que tu aies, qu\'il ait', english: 'that I/you/he have (avoir → irregular)' },
              { french: 'que je fasse, que tu fasses, qu\'il fasse', english: 'that I/you/he do/make (faire → irregular)' },
              { french: 'que je puisse, que tu puisses', english: 'that I/you be able (pouvoir → irregular)' },
              { french: 'que je veuille, que tu veuilles', english: 'that I/you want (vouloir → irregular)' }
            ]
          },
          {
            title: 'Il faut que, Il est important que',
            explanation: 'The subjunctive is required after certain expressions that express necessity, obligation, or importance. Common triggers: "Il faut que" (It is necessary that), "Il est important que" (It is important that), "Il est nécessaire que" (It is necessary that), "Il est essentiel que" (It is essential that).',
            examples: [
              { french: 'Il faut que je fasse mes devoirs.', english: 'It is necessary that I do my homework.' },
              { french: 'Il faut que tu viennes demain.', english: 'It is necessary that you come tomorrow.' },
              { french: 'Il faut qu\'il soit ici.', english: 'It is necessary that he be here.' },
              { french: 'Il faut qu\'elle étudie plus.', english: 'It is necessary that she study more.' },
              { french: 'Il faut que nous partions tôt.', english: 'It is necessary that we leave early.' },
              { french: 'Il faut que vous finissiez.', english: 'It is necessary that you finish.' },
              { french: 'Il est important que je comprenne.', english: 'It is important that I understand.' },
              { french: 'Il est important que tu réussisses.', english: 'It is important that you succeed.' },
              { french: 'Il est nécessaire qu\'il vienne.', english: 'It is necessary that he come.' },
              { french: 'Il est essentiel qu\'elles soient prêtes.', english: 'It is essential that they (fem.) be ready.' }
            ]
          },
          {
            title: 'Expressing doubt, emotion, necessity',
            explanation: 'The subjunctive is used after expressions of doubt, emotion, or necessity. Doubt triggers: "Je doute que" (I doubt that), "Il est possible que" (It is possible that). Emotion triggers: "Je suis content que" (I am happy that), "J\'ai peur que" (I am afraid that). Necessity triggers: "Il faut que", "Je veux que" (I want that).',
            examples: [
              { french: 'Je doute qu\'il vienne.', english: 'I doubt that he will come. (doubt)' },
              { french: 'Il est possible que nous soyons en retard.', english: 'It is possible that we are late. (doubt)' },
              { french: 'Je suis content que tu sois là.', english: 'I am happy that you are here. (emotion)' },
              { french: 'Je suis triste qu\'elle parte.', english: 'I am sad that she is leaving. (emotion)' },
              { french: 'J\'ai peur qu\'il ne vienne pas.', english: 'I am afraid that he won\'t come. (emotion)' },
              { french: 'Je suis ravi que vous réussissiez.', english: 'I am delighted that you succeed. (emotion)' },
              { french: 'Je veux que tu finisses.', english: 'I want that you finish. (necessity/will)' },
              { french: 'Je préfère qu\'il étudie.', english: 'I prefer that he study. (necessity/will)' },
              { french: 'Je souhaite que nous partions.', english: 'I wish that we leave. (necessity/will)' },
              { french: 'Il faut que j\'apprenne le français.', english: 'It is necessary that I learn French. (necessity)' }
            ]
          }
        ],
        vocabularies: [
          { french: 'Il faut que', english: 'It is necessary that', audio: 'fautque.mp3' },
          { french: 'Je veux que', english: 'I want that', audio: 'veuxque.mp3' },
          { french: 'Je suis content que', english: 'I am happy that', audio: 'content.mp3' }
        ],
        exercises: []
      },
      {
        id: 'B1-03',
        title: 'Relative Pronouns',
        duration: '25 min',
        topics: [
          'Qui (who/which)',
          'Que (whom/which)',
          'Dont (whose/of which)',
          'Où (where)'
        ],
        grammar: [
          {
            title: 'Choosing the right relative pronoun',
            explanation: 'Relative pronouns connect a main clause to a subordinate clause. The choice depends on the function in the subordinate clause: "qui" (subject), "que" (direct object), "dont" (possession/from which), "où" (place/time). They agree with their antecedent in gender and number.',
            examples: [
              { french: 'L\'homme qui parle est mon professeur.', english: 'The man who speaks is my teacher. (qui = subject)' },
              { french: 'Le livre que je lis est intéressant.', english: 'The book that I read is interesting. (que = direct object)' },
              { french: 'La femme dont je parle est française.', english: 'The woman I am talking about is French. (dont = about whom)' },
              { french: 'La ville où j\'habite est belle.', english: 'The city where I live is beautiful. (où = place)' },
              { french: 'Le jour où je suis arrivé, il pleuvait.', english: 'The day when I arrived, it was raining. (où = time)' }
            ]
          },
          {
            title: 'Qui vs Que',
            explanation: '"Qui" is used when the relative pronoun is the SUBJECT of the subordinate clause. "Que" is used when the relative pronoun is the DIRECT OBJECT of the subordinate clause. "Qui" doesn\'t change, but "que" becomes "qu\'" before vowels.',
            examples: [
              { french: 'L\'étudiant qui étudie réussit.', english: 'The student who studies succeeds. (qui = subject of étudie)' },
              { french: 'L\'étudiant que je connais est intelligent.', english: 'The student that I know is intelligent. (que = object of je connais)' },
              { french: 'La fille qui chante est ma sœur.', english: 'The girl who sings is my sister. (qui = subject of chante)' },
              { french: 'La fille que j\'aime est ma sœur.', english: 'The girl that I love is my sister. (que = object of j\'aime)' },
              { french: 'Les livres qui sont sur la table sont à moi.', english: 'The books that are on the table are mine. (qui = subject of sont)' },
              { french: 'Les livres que j\'ai lus sont intéressants.', english: 'The books that I read are interesting. (que = object of j\'ai lus)' },
              { french: 'L\'homme qu\'elle aime est français.', english: 'The man that she loves is French. (qu\' before vowel)' }
            ]
          },
          {
            title: 'Dont usage',
            explanation: '"Dont" means "of which", "from which", "whose", or replaces "de + noun". It\'s used when the subordinate clause requires "de" (from, about, of, with). "Dont" is used for possession, relationships, or after verbs/expressions that require "de".',
            examples: [
              { french: 'L\'homme dont je parle est mon ami.', english: 'The man I am talking about is my friend. (parler de)' },
              { french: 'Le livre dont j\'ai besoin est ici.', english: 'The book I need is here. (avoir besoin de)' },
              { french: 'La femme dont le fils est étudiant est française.', english: 'The woman whose son is a student is French. (dont = whose)' },
              { french: 'La ville dont je viens est Paris.', english: 'The city I come from is Paris. (venir de)' },
              { french: 'Le professeur dont les cours sont intéressants.', english: 'The teacher whose classes are interesting. (dont = whose)' },
              { french: 'L\'appartement dont je rêve est cher.', english: 'The apartment I dream of is expensive. (rêver de)' },
              { french: 'La chose dont je suis sûr.', english: 'The thing I am sure of. (être sûr de)' }
            ]
          },
          {
            title: 'Où for places and times',
            explanation: '"Où" means "where" (for places) or "when" (for times). It\'s used to refer to locations or specific moments in time. "Où" doesn\'t change and is used when the relative pronoun refers to a place or time expression.',
            examples: [
              { french: 'La ville où j\'habite est belle.', english: 'The city where I live is beautiful. (où = place)' },
              { french: 'La maison où nous sommes nés.', english: 'The house where we were born. (où = place)' },
              { french: 'Le restaurant où nous avons mangé.', english: 'The restaurant where we ate. (où = place)' },
              { french: 'Le jour où je suis arrivé, il pleuvait.', english: 'The day when I arrived, it was raining. (où = time)' },
              { french: 'L\'année où j\'ai voyagé en France.', english: 'The year when I traveled to France. (où = time)' },
              { french: 'Le moment où nous nous sommes rencontrés.', english: 'The moment when we met. (où = time)' },
              { french: 'L\'endroit où je travaille est près d\'ici.', english: 'The place where I work is near here. (où = place)' }
            ]
          }
        ],
        vocabularies: [],
        exercises: [
          {
            type: 'fill_in_blank',
            question: 'L\'homme _____ parle est mon professeur. (The man who is speaking is my teacher)',
            options: ['que', 'qui', 'dont', 'où'],
            correctAnswer: 1,
            explanation: 'Qui is used when the pronoun is the subject'
          }
        ]
      },
      {
        id: 'B1-04',
        title: 'Expressing Opinions and Debating',
        duration: '25 min',
        topics: [
          'Stating opinions',
          'Agreeing and disagreeing',
          'Supporting arguments',
          'Common debate phrases'
        ],
        grammar: [
          {
            title: 'À mon avis, Selon moi',
            explanation: 'To express opinions in French, use phrases like "À mon avis" (In my opinion) or "Selon moi" (According to me). These phrases introduce your personal viewpoint. They are followed by statements or clauses. "À mon avis" is more formal, while "Selon moi" is slightly more conversational.',
            examples: [
              { french: 'À mon avis, le français est une belle langue.', english: 'In my opinion, French is a beautiful language.' },
              { french: 'Selon moi, voyager est important.', english: 'According to me, traveling is important.' },
              { french: 'À mon avis, ce livre est excellent.', english: 'In my opinion, this book is excellent.' },
              { french: 'Selon moi, il faut étudier plus.', english: 'According to me, it is necessary to study more.' },
              { french: 'À mon avis, c\'est une bonne idée.', english: 'In my opinion, it\'s a good idea.' },
              { french: 'Selon moi, le cinéma français est intéressant.', english: 'According to me, French cinema is interesting.' },
              { french: 'À mon avis, nous devrions partir tôt.', english: 'In my opinion, we should leave early.' },
              { french: 'Selon moi, il a raison.', english: 'According to me, he is right.' }
            ]
          },
          {
            title: 'Je pense que, Je crois que',
            explanation: '"Je pense que" (I think that) and "Je crois que" (I believe that) are common ways to express opinions. They are followed by a clause introduced by "que". "Penser" is more neutral, while "croire" implies more conviction or belief. Both can be used in all persons.',
            examples: [
              { french: 'Je pense que le français est facile.', english: 'I think that French is easy.' },
              { french: 'Tu penses que c\'est vrai?', english: 'Do you think that it\'s true?' },
              { french: 'Il pense que nous devons partir.', english: 'He thinks that we must leave.' },
              { french: 'Elle pense que c\'est une bonne idée.', english: 'She thinks that it\'s a good idea.' },
              { french: 'Nous pensons que vous avez raison.', english: 'We think that you are right.' },
              { french: 'Vous pensez que c\'est possible?', english: 'Do you think that it\'s possible?' },
              { french: 'Ils pensent que le film est bon.', english: 'They think that the film is good.' },
              { french: 'Je crois que tu as tort.', english: 'I believe that you are wrong.' },
              { french: 'Tu crois qu\'il viendra?', english: 'Do you believe that he will come?' },
              { french: 'Elle croit que nous réussirons.', english: 'She believes that we will succeed.' },
              { french: 'Nous croyons que c\'est important.', english: 'We believe that it\'s important.' }
            ]
          },
          {
            title: 'D\'accord, Pas d\'accord',
            explanation: 'To agree or disagree, use "Je suis d\'accord" (I agree) or "Je ne suis pas d\'accord" (I don\'t agree). You can also use "D\'accord" (Okay/Agreed) as a standalone response. To agree with someone, use "Je suis d\'accord avec vous/toi" (I agree with you).',
            examples: [
              { french: 'Je suis d\'accord avec vous.', english: 'I agree with you. (formal)' },
              { french: 'Je suis d\'accord avec toi.', english: 'I agree with you. (informal)' },
              { french: 'Tu es d\'accord?', english: 'Do you agree?' },
              { french: 'Il est d\'accord avec moi.', english: 'He agrees with me.' },
              { french: 'Elle est d\'accord.', english: 'She agrees.' },
              { french: 'Nous sommes d\'accord.', english: 'We agree.' },
              { french: 'Vous êtes d\'accord?', english: 'Do you agree? (formal)' },
              { french: 'Ils sont d\'accord.', english: 'They agree.' },
              { french: 'Je ne suis pas d\'accord.', english: 'I don\'t agree. / I disagree.' },
              { french: 'Tu n\'es pas d\'accord?', english: 'Don\'t you agree?' },
              { french: 'Il n\'est pas d\'accord avec moi.', english: 'He doesn\'t agree with me.' },
              { french: 'Nous ne sommes pas d\'accord.', english: 'We don\'t agree.' },
              { french: 'D\'accord, je vais le faire.', english: 'Okay, I\'ll do it. / Agreed, I\'ll do it.' },
              { french: 'D\'accord, partons demain.', english: 'Okay, let\'s leave tomorrow. / Agreed, let\'s leave tomorrow.' }
            ]
          }
        ],
        vocabularies: [
          { french: 'À mon avis', english: 'In my opinion', audio: 'amonavis.mp3' },
          { french: 'Je pense que', english: 'I think that', audio: 'jepense.mp3' },
          { french: 'Je suis d\'accord', english: 'I agree', audio: 'daccord.mp3' },
          { french: 'Je ne suis pas d\'accord', english: 'I disagree', audio: 'pasdaccord.mp3' }
        ],
        exercises: [],
        reading: {
          text: 'À mon avis, apprendre une langue est très important. Je pense que le français est une belle langue. Je crois que voyager aide à améliorer le français. Êtes-vous d\'accord?',
          questions: [
            'Why does the person think learning a language is important?',
            'What does the person think about French?',
            'Does the person agree or disagree about traveling?'
          ]
        },
        listenings: [
          {
            script: 'À mon avis, le cinéma français est excellent. Je suis d\'accord! Je pense que les films français sont intéressants. Moi aussi, je suis d\'accord!',
            translation: 'In my opinion, French cinema is excellent. I agree! I think French films are interesting. Me too, I agree!'
          },
          {
            script: 'Je pense que voyager est important. Je ne suis pas d\'accord. Je préfère rester à la maison. Chacun son avis!',
            translation: 'I think traveling is important. I don\'t agree. I prefer to stay at home. Each to their own opinion!'
          },
          {
            script: 'Selon moi, apprendre une langue est facile. Je crois que c\'est difficile mais intéressant. Nous avons raison tous les deux.',
            translation: 'According to me, learning a language is easy. I believe it\'s difficult but interesting. We are both right.'
          },
          {
            script: 'Qu\'est-ce que vous pensez de ce livre? À mon avis, c\'est très bon. Je suis complètement d\'accord avec vous.',
            translation: 'What do you think of this book? In my opinion, it\'s very good. I completely agree with you.'
          }
        ]
      }
    ]
  }
};

export const getLevelData = (level) => {
  return curriculum[level] || null;
};

export const getLesson = (level, lessonId) => {
  const levelData = curriculum[level];
  if (!levelData) return null;
  return levelData.lessons.find(lesson => lesson.id === lessonId);
};

export const getAllLevels = () => {
  return Object.values(curriculum);
};

