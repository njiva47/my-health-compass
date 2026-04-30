import { UserProfile, BloodWork } from './types';

export const mockBloodWork: BloodWork = {
  hemoglobin: 14.5,
  glucose: 95,
  cholesterol: 180,
  bloodPressure: '120/80',
  testDate: '2024-04-15',
};

export const mockUserProfile: UserProfile = {
  id: '1',
  name: 'Jean Martin',
  email: 'jean.martin@example.com',
  age: 32,
  gender: 'male',
  weight: 78,
  height: 180,
  dailySleepHours: 6.5,
  bloodWork: mockBloodWork,
  createdAt: '2024-01-15',
  updatedAt: '2024-04-20',
};

export const healthArticles = [
  {
    title: 'Améliorer votre sommeil',
    content: 'Vous dormez 6.5 heures par nuit. L\'idéal pour votre santé est de 7-9 heures. Essayez de vous coucher 30 minutes plus tôt.',
    tips: [
      'Créer une routine avant le coucher',
      'Éviter les écrans 1 heure avant le sommeil',
      'Maintenir une température fraîche dans la chambre',
      'Pratiquer la méditation ou la respiration profonde',
    ],
  },
  {
    title: 'Nutrition équilibrée pour votre poids',
    content: 'Avec un poids de 78 kg et une taille de 180 cm, votre IMC est de 24. Vous êtes dans la zone normale. Maintenez une alimentation équilibrée.',
    tips: [
      '50% de glucides complexes',
      '25% de protéines maigres',
      '25% de graisses saines',
      'Hydratez-vous avec 2L d\'eau par jour',
    ],
  },
  {
    title: 'Exercice et activité physique',
    content: 'Pour maintenir votre santé, pratiquez 150 minutes d\'exercice modéré par semaine.',
    tips: [
      'Marche rapide: 30 min, 5 jours par semaine',
      'Renforcement musculaire: 2 jours par semaine',
      'Exercices de flexibilité: yoga ou stretching',
      'Trouvez une activité que vous aimez',
    ],
  },
  {
    title: 'Santé cardiaque - Analyses sanguines',
    content: 'Vos résultats sanguins sont excellents. Cholestérol: 180, Glucose: 95, Tension: 120/80. Continuez ainsi!',
    tips: [
      'Maintenez une alimentation riche en fibres',
      'Réduisez la consommation de sel',
      'Limitez les sucres raffinés',
      'Faites des check-ups réguliers',
    ],
  },
];

export const sentimentResponses = {
  stress: {
    advice: [
      'Prenez des pauses régulières tout au long de la journée',
      'Pratiquez la méditation ou la respiration profonde',
      'Faites une promenade à l\'extérieur',
      'Parlez à quelqu\'un de confiance',
    ],
    articles: [
      'Gestion du stress et de l\'anxiété',
      'Techniques de respiration pour se calmer',
      'L\'importance du repos et de la détente',
    ],
  },
  happy: {
    advice: [
      'Maintenez cette énergie positive',
      'Partagez votre bonheur avec les autres',
      'Continuez vos bonnes habitudes',
      'Fixez-vous de nouveaux objectifs',
    ],
    articles: [
      'Renforcer sa confiance en soi',
      'Cultiver la gratitude au quotidien',
      'Maintenir son équilibre vie-travail',
    ],
  },
  tired: {
    advice: [
      'Augmentez votre temps de sommeil',
      'Prenez une sieste de 20-30 minutes',
      'Restez hydraté',
      'Pratiquez une activité physique légère',
    ],
    articles: [
      'Améliorer la qualité du sommeil',
      'Fatigue: causes et solutions',
      'Nutrition pour plus d\'énergie',
    ],
  },
  anxious: {
    advice: [
      'Pratiquez la pleine conscience',
      'Faites du yoga ou du stretching',
      'Écoutez de la musique relaxante',
      'Connectez-vous avec la nature',
    ],
    articles: [
      'Surmonter l\'anxiété naturellement',
      'Techniques de relaxation efficaces',
      'L\'importance de l\'exercice physique',
    ],
  },
  sad: {
    advice: [
      'Parlez à quelqu\'un de vos sentiments',
      'Faites des activités que vous aimez',
      'Sortez et voyez des amis',
      'Consultez un professionnel si cela persiste',
    ],
    articles: [
      'Gérer les émotions négatives',
      'La puissance de la positivité',
      'Construire une meilleure estime de soi',
    ],
  },
};
