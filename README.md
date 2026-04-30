# Wellness AI - Assistant de Santé Personnalisé

Une application web moderne construite avec Next.js 16, offrant des conseils de santé personnalisés alimentés par l'IA en fonction des données médicales de l'utilisateur.

## Fonctionnalités

### 1. Authentification et Gestion du Profil
- **Système de Login Simple**: Authentification simplifiée avec démonstration disponible
- **Profil de Santé Complet**: Enregistrement et mise à jour des informations personnelles
- **Données de Base**:
  - Informations personnelles (nom, email, âge, genre)
  - Mesures physiques (poids, taille)
  - Sommeil quotidien
  - Résultats d'analyses sanguines (hémoglobine, glucose, cholestérol, tension artérielle)

### 2. Dashboard Principal
- **Affichage du Profil**: Vue d'ensemble de toutes les données de santé
- **Calcul Automatique de l'IMC**: Avec graphique de progression
- **Avis de Santé Personnalisés**: 
  - Recommandations sur le sommeil
  - Gestion du poids et alimentation
  - Conseils d'exercice
  - Analyse des résultats sanguins

### 3. Analyse Sentimentale - "Comment vous sentez-vous ?"
- **Détection d'Émotions**: Analyse du sentiment basée sur le texte libre
- **Conseils Adapté**: Recommandations spécifiques pour:
  - Stress
  - Fatigue
  - Joie
  - Anxiété
  - Tristesse
- **Articles Recommandés**: Contenu pertinent basé sur l'état émotionnel

### 4. Interface Utilisateur Moderne
- Design réactif et moderne avec Tailwind CSS
- Thème cohérent avec shadcn/ui
- Navigation fluide
- Animations élégantes

## Structure du Projet

```
app/
├── page.tsx                 # Page d'accueil et landing
├── login/
│   └── page.tsx            # Page de connexion
├── dashboard/
│   └── page.tsx            # Dashboard principal
├── profile/
│   └── page.tsx            # Gestion du profil utilisateur
├── sentiment/
│   └── page.tsx            # Page d'analyse sentimentale
├── api/
│   ├── health-advice/
│   │   └── route.ts        # API pour les conseils de santé
│   └── sentiment/
│       └── route.ts        # API pour l'analyse sentimentale
├── layout.tsx              # Layout racine
├── globals.css             # Styles globaux
components/
├── Navigation.tsx          # Barre de navigation
├── HealthCard.tsx          # Carte de conseil de santé
└── ProfileDisplay.tsx      # Affichage du profil
lib/
├── types.ts               # Types TypeScript
├── mockData.ts            # Données de simulation
└── storage.ts             # Gestion du stockage localStorage
```

## Démarrage Rapide

### Prérequis
- Node.js 18+
- pnpm (ou npm/yarn)

### Installation

```bash
# Clone le repository ou décompresse le ZIP
cd wellness-ai

# Installe les dépendances
pnpm install

# Lance le serveur de développement
pnpm dev
```

Le site sera accessible à `http://localhost:3000`

## Comptes de Démonstration

L'application inclut un compte de démonstration pour tester immédiatement:

- **Email**: jean.martin@example.com
- **Mot de passe**: n'importe quel mot de passe (la démo accepte tous les mots de passe)

Vous pouvez aussi cliquer sur le bouton "Connexion Démo" sur la page de login.

## Données de Démonstration

L'application utilise des données de démonstration simulées:

- **Utilisateur**: Jean Martin, 32 ans
- **Mesures**: 78 kg, 180 cm
- **Sommeil**: 6.5 heures/nuit
- **Analyses sanguines**: Valeurs normales et saines

Ces données peuvent être modifiées directement dans l'application via la page de profil.

## Stockage des Données

L'application utilise le localStorage du navigateur pour persister les données:
- Profil utilisateur
- État d'authentification

Les données ne quittent jamais le navigateur et ne sont pas envoyées à un serveur.

## Technologies Utilisées

- **Framework**: Next.js 16 avec App Router
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Storage**: localStorage (côté client)
- **Language**: TypeScript
- **Package Manager**: pnpm

## Utilisation

### 1. Première Visite

1. Allez à `http://localhost:3000`
2. Cliquez sur "Commencer maintenant" ou "Se connecter"
3. Utilisez le compte de démonstration ou créez vos propres identifiants

### 2. Configurer Votre Profil

1. Accédez à la page "Profil"
2. Mettez à jour vos informations de santé
3. Cliquez sur "Sauvegarder"

### 3. Consulter Vos Conseils

1. Le dashboard affiche automatiquement les conseils basés sur vos données
2. Chaque conseil inclut des recommandations spécifiques
3. Mettez à jour votre profil pour voir les conseils changer

### 4. Analyser Votre Sentiment

1. Allez sur la page "Sentiment"
2. Décrivez comment vous vous sentez (ou utilisez une suggestion rapide)
3. Recevez des conseils et articles personnalisés

## Fonctionnalités Futures Possibles

- Intégration avec une API d'IA réelle (OpenAI, Groq, etc.)
- Historique des données et graphiques de progression
- Export PDF des rapports de santé
- Notifications et rappels
- Intégration avec des wearables et trackers de santé
- Multi-utilisateurs avec authentification complète
- Backend avec base de données réelle

## Développement

```bash
# Mode développement avec hot reload
pnpm dev

# Build pour la production
pnpm build

# Lancer la version produite
pnpm start

# Linting
pnpm lint
```

## Notes Importantes

- **Demo Only**: Cette application est une démonstration avec données simulées
- **No Real Data**: Aucune donnée réelle n'est envoyée à un serveur externe
- **Browser Storage**: Les données persistent uniquement dans le localStorage du navigateur
- **Logout Clears Auth**: La déconnexion efface les données d'authentification mais pas les données de profil

## Licence

MIT

## Support

Pour les questions ou problèmes, consultez la documentation ou les fichiers de source dans le projet.

---

**Créé avec v0** - Une plateforme de génération d'applications web
