'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getStoredProfile, getAuthData } from '@/lib/storage';
import Navigation from '@/components/Navigation';
import { UserProfile } from '@/lib/types';

interface SentimentResponse {
  sentiment: string;
  emotion: string;
  personalGreeting: string;
  advice: string[];
  articles: string[];
  recommendations: string;
}

export default function SentimentPage() {
  const router = useRouter();
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<SentimentResponse | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const auth = getAuthData();
    if (!auth?.isLoggedIn) {
      router.push('/login');
      return;
    }

    const storedProfile = getStoredProfile();
    if (storedProfile) {
      setProfile(storedProfile);
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || !profile) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const res = await fetch('/api/sentiment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userInput: userInput.trim(),
          userProfile: {
            name: profile.name,
            dailySleepHours: profile.dailySleepHours,
            weight: profile.weight,
          },
        }),
      });

      const data = await res.json();
      if (data.success) {
        setResponse(data.data);
        setUserInput('');
      }
    } catch (error) {
      console.error('Error analyzing sentiment:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background pt-24">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">
                Comment vous sentez-vous ?
              </h1>
              <p className="text-muted-foreground">
                Partagez vos sentiments et recevez des conseils personnalisés pour votre bien-être
              </p>
            </div>

            {/* Input Section */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                <label htmlFor="sentiment-input" className="block text-sm font-medium text-foreground">
                  Décrivez votre état émotionnel ou physique
                </label>
                <textarea
                  id="sentiment-input"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="Ex: Je me sens stressé par le travail... ou Je suis très fatigué aujourd'hui... ou Je me sens heureux mais je dors peu..."
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  rows={4}
                />
                <button
                  type="submit"
                  disabled={isLoading || !userInput.trim()}
                  className="w-full bg-primary text-primary-foreground font-medium py-2 rounded-lg hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Analyse en cours...' : 'Analyser mon sentiment'}
                </button>
              </div>

              {/* Quick Suggestions */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">SUGGESTIONS RAPIDES:</p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  {['Stressé', 'Fatigué', 'Heureux', 'Anxieux', 'Triste'].map((emotion) => (
                    <button
                      key={emotion}
                      type="button"
                      onClick={() => setUserInput(emotion)}
                      className="px-3 py-2 text-xs bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition"
                    >
                      {emotion}
                    </button>
                  ))}
                </div>
              </div>
            </form>

            {/* Response Section */}
            {response && (
              <div className="space-y-6 animate-in fade-in duration-500">
                {/* Greeting and Emotion */}
                <div className={`rounded-lg p-6 border text-white ${getEmotionColor(response.sentiment)}`}>
                  <p className="text-lg font-semibold mb-2">{response.personalGreeting}</p>
                  <p className="text-sm opacity-90">{response.recommendations}</p>
                </div>

                {/* Advice Section */}
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-foreground">Conseils pour vous</h2>
                  <div className="grid gap-3">
                    {response.advice.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 bg-card border border-border rounded-lg p-4 hover:shadow-md transition"
                      >
                        <span className="text-primary font-bold mt-1">✓</span>
                        <p className="text-foreground">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Articles Section */}
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-foreground">Articles recommandés</h2>
                  <div className="grid gap-3">
                    {response.articles.map((article, idx) => (
                      <div
                        key={idx}
                        className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-4 hover:shadow-md transition"
                      >
                        <h3 className="font-semibold text-foreground mb-1">{article}</h3>
                        <p className="text-sm text-muted-foreground">
                          Article personnalisé basé sur vos sentiments actuels
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timestamp */}
                <p className="text-xs text-muted-foreground">
                  Analyse effectuée à {new Date().toLocaleTimeString('fr-FR')}
                </p>
              </div>
            )}

            {/* Empty State */}
            {!response && !isLoading && (
              <div className="text-center py-12 bg-card border border-border rounded-lg">
                <p className="text-muted-foreground text-lg">
                  Décrivez votre sentiment pour recevoir des conseils personnalisés
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

function getEmotionColor(sentiment: string): string {
  const colors: Record<string, string> = {
    stress: 'bg-gradient-to-r from-orange-500 to-red-500 border-orange-600',
    happy: 'bg-gradient-to-r from-green-500 to-emerald-500 border-green-600',
    tired: 'bg-gradient-to-r from-indigo-500 to-purple-500 border-indigo-600',
    anxious: 'bg-gradient-to-r from-yellow-500 to-orange-500 border-yellow-600',
    sad: 'bg-gradient-to-r from-blue-500 to-cyan-500 border-blue-600',
  };
  return colors[sentiment] || 'bg-gradient-to-r from-gray-500 to-slate-500 border-gray-600';
}
