import { NextRequest, NextResponse } from 'next/server';
import { sentimentResponses } from '@/lib/mockData';

interface SentimentRequest {
  userInput: string;
  userProfile?: {
    name: string;
    dailySleepHours: number;
    weight: number;
  };
}

export async function POST(request: NextRequest) {
  try {
    const body: SentimentRequest = await request.json();
    const { userInput, userProfile } = body;

    const sentiment = detectSentiment(userInput);
    const response = generateSentimentResponse(sentiment, userProfile?.name || 'User');

    return NextResponse.json({
      success: true,
      data: response,
    });
  } catch (error) {
    console.error('Sentiment API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to analyze sentiment' },
      { status: 500 }
    );
  }
}

function detectSentiment(input: string): keyof typeof sentimentResponses {
  const lowerInput = input.toLowerCase();

  // Stress keywords
  if (
    lowerInput.includes('stress') ||
    lowerInput.includes('anxieux') ||
    lowerInput.includes('pressé') ||
    lowerInput.includes('occupé')
  ) {
    return 'stress';
  }

  // Happy keywords
  if (
    lowerInput.includes('heureux') ||
    lowerInput.includes('content') ||
    lowerInput.includes('bien') ||
    lowerInput.includes('formidable')
  ) {
    return 'happy';
  }

  // Tired keywords
  if (
    lowerInput.includes('fatigué') ||
    lowerInput.includes('épuisé') ||
    lowerInput.includes('dormant') ||
    lowerInput.includes('pas assez dormi')
  ) {
    return 'tired';
  }

  // Anxious keywords
  if (
    lowerInput.includes('anxieux') ||
    lowerInput.includes('peur') ||
    lowerInput.includes('inquiet') ||
    lowerInput.includes('préoccupé')
  ) {
    return 'anxious';
  }

  // Sad keywords
  if (
    lowerInput.includes('triste') ||
    lowerInput.includes('déprimé') ||
    lowerInput.includes('malheureux') ||
    lowerInput.includes('bas moral')
  ) {
    return 'sad';
  }

  // Default to happy
  return 'happy';
}

function generateSentimentResponse(
  sentiment: keyof typeof sentimentResponses,
  userName: string
) {
  const baseResponse = sentimentResponses[sentiment];

  const emotionLabels = {
    stress: 'Stress',
    happy: 'Joie',
    tired: 'Fatigue',
    anxious: 'Anxiété',
    sad: 'Tristesse',
  };

  return {
    sentiment: sentiment,
    emotion: emotionLabels[sentiment],
    personalGreeting: `Bonjour ${userName}, je comprends que vous êtes en ${emotionLabels[sentiment].toLowerCase()}.`,
    advice: baseResponse.advice,
    articles: baseResponse.articles,
    recommendations: `Basé sur votre sentiment actuel, voici mes recommandations personnalisées pour améliorer votre bien-être.`,
    timestamp: new Date().toISOString(),
  };
}
