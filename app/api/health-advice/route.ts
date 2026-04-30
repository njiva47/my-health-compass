import { NextRequest, NextResponse } from 'next/server';
import { UserProfile, HealthAdvice } from '@/lib/types';
import { healthArticles } from '@/lib/mockData';

export async function POST(request: NextRequest) {
  try {
    const profile: UserProfile = await request.json();

    const advice: HealthAdvice[] = generateHealthAdvice(profile);

    return NextResponse.json({
      success: true,
      data: advice,
    });
  } catch (error) {
    console.error('Health advice API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate health advice' },
      { status: 500 }
    );
  }
}

function generateHealthAdvice(profile: UserProfile): HealthAdvice[] {
  const advice: HealthAdvice[] = [];

  // Sleep analysis
  if (profile.dailySleepHours < 7) {
    advice.push({
      category: 'sleep',
      title: 'Augmentez votre sommeil',
      content: `Vous dormez actuellement ${profile.dailySleepHours} heures par nuit. Les experts recommandent 7-9 heures pour une santé optimale.`,
      recommendations: [
        'Établissez une routine de coucher régulière',
        'Évitez les écrans 1 heure avant le sommeil',
        'Créez un environnement sombre et frais',
        'Limitez la caféine après 14h',
      ],
      priority: 'high',
    });
  }

  // Weight analysis
  const bmi = profile.weight / ((profile.height / 100) ** 2);
  let weightStatus = 'normal';
  let weightAdvice = '';

  if (bmi < 18.5) {
    weightStatus = 'underweight';
    weightAdvice = 'Vous êtes en légère insuffisance pondérale. Augmentez votre apport calorique avec des aliments nutritifs.';
  } else if (bmi < 25) {
    weightStatus = 'normal';
    weightAdvice = `Votre IMC de ${bmi.toFixed(1)} est optimal. Maintenez vos bonnes habitudes.`;
  } else if (bmi < 30) {
    weightStatus = 'overweight';
    weightAdvice = `Votre IMC de ${bmi.toFixed(1)} indique un léger surpoids. Augmentez l'activité physique et ajustez votre alimentation.`;
  } else {
    weightStatus = 'obese';
    weightAdvice = `Votre IMC de ${bmi.toFixed(1)} indique un surpoids. Consultez un professionnel de santé pour un plan personnalisé.`;
  }

  advice.push({
    category: 'nutrition',
    title: 'Gestion du poids et alimentation',
    content: weightAdvice,
    recommendations: [
      'Mangez des fruits et légumes variés',
      'Préférez les protéines maigres',
      'Limitez les sucres raffinés',
      'Restez hydraté: 2L d\'eau par jour',
    ],
    priority: weightStatus === 'normal' ? 'low' : 'high',
  });

  // Blood work analysis
  const bloodWork = profile.bloodWork;
  if (bloodWork.cholesterol > 200) {
    advice.push({
      category: 'general',
      title: 'Cholestérol élevé',
      content: `Votre taux de cholestérol (${bloodWork.cholesterol}) est un peu élevé. Réduisez les graisses saturées.`,
      recommendations: [
        'Augmentez les acides gras oméga-3',
        'Réduisez les aliments frits',
        'Faites de l\'exercice régulièrement',
        'Consultez votre médecin',
      ],
      priority: 'medium',
    });
  }

  if (bloodWork.glucose > 110) {
    advice.push({
      category: 'nutrition',
      title: 'Glycémie à surveiller',
      content: `Votre glucose (${bloodWork.glucose}) est légèrement élevé. Surveillez votre consommation de sucre.`,
      recommendations: [
        'Choisissez des glucides complexes',
        'Limitez les sucres simples',
        'Faites de l\'exercice après les repas',
        'Mangez des fibres',
      ],
      priority: 'medium',
    });
  }

  // Exercise recommendation
  advice.push({
    category: 'exercise',
    title: 'Activité physique recommandée',
    content: 'Pour une santé optimale, pratiquez 150 minutes d\'exercice modéré par semaine.',
    recommendations: [
      'Marche rapide: 30 min, 5 jours/semaine',
      'Renforcement musculaire: 2 jours/semaine',
      'Yoga ou stretching: 2-3 jours/semaine',
      'Trouvez une activité que vous aimez',
    ],
    priority: 'medium',
  });

  return advice;
}
