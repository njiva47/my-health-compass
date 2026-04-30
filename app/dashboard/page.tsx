'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserProfile, HealthAdvice } from '@/lib/types';
import { getStoredProfile, getAuthData } from '@/lib/storage';
import ProfileDisplay from '@/components/ProfileDisplay';
import HealthCard from '@/components/HealthCard';
import Navigation from '@/components/Navigation';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [advice, setAdvice] = useState<HealthAdvice[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    const auth = getAuthData();
    if (!auth?.isLoggedIn) {
      router.push('/login');
      return;
    }

    // Get user profile
    const storedProfile = getStoredProfile();
    if (storedProfile) {
      setProfile(storedProfile);
      loadHealthAdvice(storedProfile);
    } else {
      router.push('/login');
    }
  }, [router]);

  const loadHealthAdvice = async (userProfile: UserProfile) => {
    try {
      const response = await fetch('/api/health-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userProfile),
      });

      const data = await response.json();
      if (data.success) {
        setAdvice(data.data);
      }
    } catch (error) {
      console.error('Error loading health advice:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading || !profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <p className="text-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background pt-20">
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Profile Section */}
          <section className="mb-12">
            <ProfileDisplay profile={profile} />
          </section>

          {/* Health Advice Section */}
          <section className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Avis de Santé Personnalisés
                </h2>
                <p className="text-muted-foreground mt-1">
                  Basés sur vos données de santé
                </p>
              </div>
              <Link
                href="/profile"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-sm font-medium"
              >
                Mettre à jour
              </Link>
            </div>

            {advice.length > 0 ? (
              <div className="grid gap-4">
                {advice.map((item, idx) => (
                  <HealthCard key={idx} advice={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-card border border-border rounded-lg">
                <p className="text-muted-foreground">
                  Aucun conseil disponible. Veuillez mettre à jour votre profil.
                </p>
              </div>
            )}
          </section>

          {/* Quick Links */}
          <section className="mt-12 space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Actions rapides</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link
                href="/sentiment"
                className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-6 hover:shadow-lg transition"
              >
                <h4 className="font-semibold text-foreground mb-2">
                  💭 Comment vous sentez-vous ?
                </h4>
                <p className="text-sm text-muted-foreground">
                  Décrivez votre état émotionnel et recevez des conseils personnalisés
                </p>
              </Link>

              <Link
                href="/profile"
                className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-6 hover:shadow-lg transition"
              >
                <h4 className="font-semibold text-foreground mb-2">
                  ⚙️ Gérer mon profil
                </h4>
                <p className="text-sm text-muted-foreground">
                  Mettez à jour vos informations de santé
                </p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
