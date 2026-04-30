'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getAuthData } from '@/lib/storage';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // If user is already logged in, redirect to dashboard
    const auth = getAuthData();
    if (auth?.isLoggedIn) {
      router.push('/dashboard');
    }
  }, [router]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/5">
      {/* Navigation */}
      <nav className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg text-foreground">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground text-sm font-bold">
              WB
            </div>
            <span>Wellness AI</span>
          </div>
          <Link
            href="/login"
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
          >
            Se connecter
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
                Votre Assistant de Santé Personnalisé
              </h1>
              <p className="text-xl text-muted-foreground text-balance">
                Analysez vos données de santé avec l&apos;IA et recevez des conseils
                personnalisés pour un bien-être optimal
              </p>
            </div>

            <div className="flex gap-4 flex-col sm:flex-row">
              <Link
                href="/login"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-center"
              >
                Commencer maintenant
              </Link>
              <button
                onClick={() => {
                  document.getElementById('features')?.scrollIntoView({
                    behavior: 'smooth',
                  });
                }}
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition font-semibold"
              >
                En savoir plus
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div>
                <p className="text-3xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Privé et sécurisé</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">7/7</p>
                <p className="text-sm text-muted-foreground">Support disponible</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">IA</p>
                <p className="text-sm text-muted-foreground">Conseils intelligents</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border border-primary/20 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">💚</div>
              <p className="text-foreground font-semibold text-lg">
                Votre santé en un coup d&apos;oeil
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-foreground text-center mb-12">
          Fonctionnalités principales
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon="📊"
            title="Profil Santé Complet"
            description="Enregistrez votre poids, taille, sommeil et analyses sanguines pour une vue d'ensemble de votre santé"
          />
          <FeatureCard
            icon="🤖"
            title="Conseils Personnalisés"
            description="Recevez des recommandations IA adaptées à vos données de santé spécifiques"
          />
          <FeatureCard
            icon="💭"
            title="Analyse Sentimentale"
            description="Décrivez comment vous vous sentez et obtenez du soutien et des conseils immédiats"
          />
          <FeatureCard
            icon="📈"
            title="Suivi Continu"
            description="Mettez à jour vos informations et suivez votre progression au fil du temps"
          />
          <FeatureCard
            icon="🎯"
            title="Articles Recommandés"
            description="Explorez des articles de santé sélectionnés en fonction de vos besoins"
          />
          <FeatureCard
            icon="🔐"
            title="Données Sécurisées"
            description="Vos données de santé sont stockées de manière privée et sécurisée"
          />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 bg-card rounded-2xl border border-border p-8 md:p-12 my-20">
        <h2 className="text-4xl font-bold text-foreground text-center mb-12">
          Comment ça marche
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <StepCard number={1} title="S&apos;inscrire" description="Créez votre compte en quelques secondes" />
          <StepCard number={2} title="Entrer les données" description="Remplissez votre profil de santé" />
          <StepCard number={3} title="Recevoir les conseils" description="Obtenez des recommandations IA" />
          <StepCard number={4} title="Suivre et améliorer" description="Tracez votre progrès" />
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center space-y-8">
        <h2 className="text-4xl font-bold text-foreground">
          Prêt à commencer votre voyage vers une meilleure santé ?
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Rejoignez des milliers d&apos;utilisateurs qui améliorent leur bien-être grâce à
          nos conseils personnalisés alimentés par l&apos;IA
        </p>
        <Link
          href="/login"
          className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-lg"
        >
          Accédez à votre tableau de bord
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-20">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center text-muted-foreground">
          <p>© 2024 Wellness AI. Votre santé est notre priorité.</p>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-3 hover:shadow-lg hover:border-primary/50 transition">
      <div className="text-4xl">{icon}</div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
}

function StepCard({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center space-y-4">
      <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mx-auto">
        {number}
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
}
