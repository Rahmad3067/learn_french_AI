// Exam-style practice packs for DELF A2 (original content, exam-format inspired)
// DELF A2: Upper beginner level - 30 min reading, 25 min listening, 45 min writing, 6-8 min speaking

export const a2ExamPacks = [
  {
    id: 'a2-exam-1',
    title: 'DELF A2 – Exam Pack 1',
    description: 'Reading and Listening exam-style practices.',
    reading: {
      text: "Bonjour! Je m'appelle Sophie Martin. J'ai vingt-huit ans et je travaille comme infirmière dans un hôpital à Paris. J'habite dans un petit appartement près du centre-ville. Mes journées commencent tôt: je me lève à six heures, je prends une douche rapide et je prends mon petit déjeuner. Je pars au travail à sept heures et demie en métro. L'après-midi, après le travail, j'aime faire du sport ou rencontrer mes amis au café. Le week-end, je fais souvent des courses et je prépare des repas pour la semaine. J'aime beaucoup voyager et découvrir de nouveaux endroits.",
      translation: "Hello! My name is Sophie Martin. I'm twenty-eight years old and I work as a nurse in a hospital in Paris. I live in a small apartment near the city center. My days start early: I wake up at six o'clock, take a quick shower and have breakfast. I leave for work at seven thirty by metro. In the afternoon, after work, I like to exercise or meet my friends at the café. On weekends, I often do shopping and prepare meals for the week. I really like traveling and discovering new places.",
      questions: [
        {
          fr: "Quel est le métier de Sophie?",
          en: "What is Sophie's job?",
          options: [
            { fr: "Infirmière" },
            { fr: "Médecin" },
            { fr: "Professeur" },
            { fr: "Secrétaire" }
          ],
          correctIndex: 0
        },
        {
          fr: "À quelle heure Sophie se lève-t-elle?",
          en: "What time does Sophie wake up?",
          options: [
            { fr: "À cinq heures" },
            { fr: "À six heures" },
            { fr: "À sept heures" },
            { fr: "À huit heures" }
          ],
          correctIndex: 1
        },
        {
          fr: "Comment Sophie va-t-elle au travail?",
          en: "How does Sophie go to work?",
          options: [
            { fr: "En voiture" },
            { fr: "En métro" },
            { fr: "À pied" },
            { fr: "En bus" }
          ],
          correctIndex: 1
        },
        {
          fr: "Que fait Sophie le week-end?",
          en: "What does Sophie do on weekends?",
          options: [
            { fr: "Elle travaille" },
            { fr: "Elle fait des courses et prépare des repas" },
            { fr: "Elle reste à la maison" },
            { fr: "Elle étudie" }
          ],
          correctIndex: 1
        }
      ]
    },
    listening: {
      script: "Bonjour! Vous êtes bien à la librairie 'Le Livre et la Plume'. Nous sommes ouverts du lundi au samedi de neuf heures à dix-neuf heures. Le dimanche, nous ouvrons de dix heures à treize heures. Cette semaine, nous avons une promotion spéciale sur tous les livres de français: moins vingt pour cent. N'hésitez pas à venir nous rendre visite!",
      translation: "Hello! You have reached the bookstore 'Le Livre et la Plume'. We are open Monday to Saturday from nine a.m. to seven p.m. On Sunday, we open from ten a.m. to one p.m. This week, we have a special promotion on all French books: twenty percent off. Don't hesitate to come visit us!",
      questions: [
        {
          fr: "Quels sont les horaires d'ouverture en semaine?",
          en: "What are the weekday opening hours?",
          options: [
            { fr: "9h-19h" },
            { fr: "10h-18h" },
            { fr: "8h-20h" },
            { fr: "9h-17h" }
          ],
          correctIndex: 0
        },
        {
          fr: "Quelle est la promotion cette semaine?",
          en: "What is the promotion this week?",
          options: [
            { fr: "Moins 10%" },
            { fr: "Moins 15%" },
            { fr: "Moins 20%" },
            { fr: "Moins 25%" }
          ],
          correctIndex: 2
        },
        {
          fr: "Quels livres sont en promotion?",
          en: "Which books are on promotion?",
          options: [
            { fr: "Tous les livres" },
            { fr: "Les livres de français" },
            { fr: "Les romans" },
            { fr: "Les dictionnaires" }
          ],
          correctIndex: 1
        }
      ]
    }
  },
  {
    id: 'a2-exam-2',
    title: 'DELF A2 – Exam Pack 2',
    description: 'Reading and Listening exam-style practices.',
    reading: {
      text: "Invitation à un anniversaire\n\nSalut Marie!\n\nJe t'invite à mon anniversaire samedi prochain, le 15 mars. On se retrouve chez moi à partir de dix-neuf heures. J'organise une petite fête avec des amis. Il y aura de la musique, des pizzas et un gâteau d'anniversaire bien sûr!\n\nApporte quelque chose à boire si tu veux. On va danser et s'amuser toute la soirée.\n\nRéponds-moi avant mercredi si tu peux venir. J'espère te voir!\n\nBisous,\nClara\n\nPS: Mon adresse est 15 rue de la République, troisième étage, appartement 8.",
      translation: "Birthday Invitation\n\nHi Marie!\n\nI'm inviting you to my birthday next Saturday, March 15th. We'll meet at my place starting at seven p.m. I'm organizing a small party with friends. There will be music, pizzas and a birthday cake of course!\n\nBring something to drink if you want. We're going to dance and have fun all evening.\n\nReply to me before Wednesday if you can come. I hope to see you!\n\nHugs,\nClara\n\nPS: My address is 15 rue de la République, third floor, apartment 8.",
      questions: [
        {
          fr: "Quand a lieu l'anniversaire?",
          en: "When is the birthday party?",
          options: [
            { fr: "Samedi 15 mars" },
            { fr: "Dimanche 15 mars" },
            { fr: "Samedi 10 mars" },
            { fr: "Dimanche 10 mars" }
          ],
          correctIndex: 0
        },
        {
          fr: "À quelle heure commence la fête?",
          en: "What time does the party start?",
          options: [
            { fr: "À 18h" },
            { fr: "À 19h" },
            { fr: "À 20h" },
            { fr: "À 21h" }
          ],
          correctIndex: 1
        },
        {
          fr: "Que doit apporter Marie?",
          en: "What should Marie bring?",
          options: [
            { fr: "Des pizzas" },
            { fr: "Un gâteau" },
            { fr: "Quelque chose à boire" },
            { fr: "De la musique" }
          ],
          correctIndex: 2
        },
        {
          fr: "À quel étage habite Clara?",
          en: "On which floor does Clara live?",
          options: [
            { fr: "Premier étage" },
            { fr: "Deuxième étage" },
            { fr: "Troisième étage" },
            { fr: "Quatrième étage" }
          ],
          correctIndex: 2
        }
      ]
    },
    listening: {
      script: "Bonjour, je m'appelle Thomas Dubois. Je cherche un studio à louer dans le centre-ville. Mon budget est de six cents euros par mois maximum. J'aimerais un appartement meublé, près d'une station de métro, car je n'ai pas de voiture. Je travaille comme serveur dans un restaurant, donc j'ai besoin d'un endroit calme pour me reposer le matin. Si possible, je préfère un appartement avec une petite terrasse ou un balcon. Je peux commencer le loyer le premier du mois prochain.",
      translation: "Hello, my name is Thomas Dubois. I'm looking for a studio to rent in the city center. My budget is six hundred euros per month maximum. I would like a furnished apartment, near a metro station, because I don't have a car. I work as a waiter in a restaurant, so I need a quiet place to rest in the morning. If possible, I prefer an apartment with a small terrace or balcony. I can start the rent on the first of next month.",
      questions: [
        {
          fr: "Quel est le métier de Thomas?",
          en: "What is Thomas's job?",
          options: [
            { fr: "Serveur" },
            { fr: "Cuisinier" },
            { fr: "Manager" },
            { fr: "Client" }
          ],
          correctIndex: 0
        },
        {
          fr: "Quel est le budget maximum de Thomas?",
          en: "What is Thomas's maximum budget?",
          options: [
            { fr: "500 €" },
            { fr: "600 €" },
            { fr: "700 €" },
            { fr: "800 €" }
          ],
          correctIndex: 1
        },
        {
          fr: "Pourquoi Thomas veut-il un appartement près du métro?",
          en: "Why does Thomas want an apartment near the metro?",
          options: [
            { fr: "Il aime le métro" },
            { fr: "Il n'a pas de voiture" },
            { fr: "Il travaille dans le métro" },
            { fr: "C'est moins cher" }
          ],
          correctIndex: 1
        },
        {
          fr: "Quand peut-il commencer le loyer?",
          en: "When can he start the rent?",
          options: [
            { fr: "Aujourd'hui" },
            { fr: "Le premier du mois prochain" },
            { fr: "Dans une semaine" },
            { fr: "Dans un mois" }
          ],
          correctIndex: 1
        }
      ]
    }
  },
  {
    id: 'a2-exam-3',
    title: 'DELF A2 – Exam Pack 3',
    description: 'Reading and Listening exam-style practices.',
    reading: {
      text: "Programme de la semaine culturelle\n\nLundi 20 mai: Exposition de peintures au musée d'art moderne, de 10h à 18h. Entrée gratuite.\n\nMardi 21 mai: Concert de musique classique à la salle de concert, à 20h. Billets: 15 €.\n\nMercredi 22 mai: Projection de films français au cinéma Le Grand Écran, séances à 14h, 17h et 20h. Tarif réduit pour étudiants: 6 €.\n\nJeudi 23 mai: Atelier de cuisine française à l'école de cuisine, de 19h à 21h. Réservation obligatoire. Prix: 25 €.\n\nVendredi 24 mai: Spectacle de danse contemporaine au théâtre municipal, à 19h30. Places limitées.\n\nRenseignements et réservations: 01 23 45 67 89 ou www.culture-ville.fr",
      translation: "Cultural Week Program\n\nMonday May 20: Painting exhibition at the modern art museum, from 10 a.m. to 6 p.m. Free admission.\n\nTuesday May 21: Classical music concert at the concert hall, at 8 p.m. Tickets: 15 €.\n\nWednesday May 22: French film screenings at Le Grand Écran cinema, showings at 2 p.m., 5 p.m. and 8 p.m. Reduced rate for students: 6 €.\n\nThursday May 23: French cooking workshop at the cooking school, from 7 p.m. to 9 p.m. Reservation required. Price: 25 €.\n\nFriday May 24: Contemporary dance show at the municipal theater, at 7:30 p.m. Limited seats.\n\nInformation and reservations: 01 23 45 67 89 or www.culture-ville.fr",
      questions: [
        {
          fr: "Quel événement est gratuit?",
          en: "Which event is free?",
          options: [
            { fr: "Le concert" },
            { fr: "L'exposition de peintures" },
            { fr: "L'atelier de cuisine" },
            { fr: "Le spectacle de danse" }
          ],
          correctIndex: 1
        },
        {
          fr: "Combien coûte un billet pour le concert?",
          en: "How much does a ticket for the concert cost?",
          options: [
            { fr: "10 €" },
            { fr: "15 €" },
            { fr: "20 €" },
            { fr: "25 €" }
          ],
          correctIndex: 1
        },
        {
          fr: "Quel événement nécessite une réservation?",
          en: "Which event requires a reservation?",
          options: [
            { fr: "Le concert" },
            { fr: "L'exposition" },
            { fr: "L'atelier de cuisine" },
            { fr: "Les films" }
          ],
          correctIndex: 2
        },
        {
          fr: "Combien de séances de cinéma y a-t-il mercredi?",
          en: "How many cinema showings are there on Wednesday?",
          options: [
            { fr: "Une" },
            { fr: "Deux" },
            { fr: "Trois" },
            { fr: "Quatre" }
          ],
          correctIndex: 2
        }
      ]
    },
    listening: {
      script: "Bonjour, je voudrais réserver une table pour ce soir, s'il vous plaît. Nous sommes quatre personnes. Est-ce que vous avez une table disponible à vingt heures? Ah parfait! Et est-ce que vous avez un menu végétarien? Oui? Excellent. D'accord, je réserve pour quatre personnes ce soir à vingt heures. Mon nom est Dupont, Marie Dupont. Parfait, merci beaucoup! Au revoir!",
      translation: "Hello, I would like to book a table for tonight, please. We are four people. Do you have a table available at eight p.m.? Ah perfect! And do you have a vegetarian menu? Yes? Excellent. Okay, I'm booking for four people tonight at eight p.m. My name is Dupont, Marie Dupont. Perfect, thank you very much! Goodbye!",
      questions: [
        {
          fr: "Pour combien de personnes la réservation est-elle?",
          en: "For how many people is the reservation?",
          options: [
            { fr: "Deux" },
            { fr: "Trois" },
            { fr: "Quatre" },
            { fr: "Cinq" }
          ],
          correctIndex: 2
        },
        {
          fr: "À quelle heure est la réservation?",
          en: "What time is the reservation?",
          options: [
            { fr: "À 19h" },
            { fr: "À 20h" },
            { fr: "À 21h" },
            { fr: "À 22h" }
          ],
          correctIndex: 1
        },
        {
          fr: "Quel est le nom de la personne qui réserve?",
          en: "What is the name of the person making the reservation?",
          options: [
            { fr: "Marie Martin" },
            { fr: "Marie Dupont" },
            { fr: "Sophie Dupont" },
            { fr: "Marie Dubois" }
          ],
          correctIndex: 1
        },
        {
          fr: "Quel type de menu la personne demande-t-elle?",
          en: "What type of menu does the person ask for?",
          options: [
            { fr: "Menu enfant" },
            { fr: "Menu végétarien" },
            { fr: "Menu du jour" },
            { fr: "Menu dessert" }
          ],
          correctIndex: 1
        }
      ]
    }
  }
];

