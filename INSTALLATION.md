# Installation et Démarrage - Wellness AI

## 📋 Prérequis

- **Node.js** 18+ (testé avec pnpm)
- **pnpm** (gestionnaire de paquets recommandé)

## 🚀 Installation Rapide

### 1. Extraire le projet

```bash
tar -xzf wellness-ai.tar.gz
cd v0-project
```

Ou si vous avez le ZIP:

```bash
unzip v0-project.zip
cd v0-project
```

### 2. Installer les dépendances

```bash
pnpm install
```

### 3. Lancer l'application

```bash
pnpm dev
```

L'application démarrera sur [http://localhost:3000](http://localhost:3000)

## 🔐 Configuration des Variables d'Environnement

Créez un fichier `.env.local` à la racine du projet:

```bash
cp .env.example .env.local
```

Par défaut, l'application utilise des données simulées avec OpenAI. Si vous avez une clé OpenAI:

```env
OPENAI_API_KEY=sk-your-key-here
```

**Note**: L'application fonctionne parfaitement sans clé API - elle utilisera des réponses simulées.

## 🧭 Navigation dans l'Application

### Page d'accueil (`/`)
- Présentation de l'application
- Bouton de connexion
- Informations sur les fonctionnalités

### Connexion (`/login`)
- Formulaire de connexion avec données de test
- **Utilisateur de test**: `user@example.com`
- **Mot de passe**: `password123`

### Dashboard (`/dashboard`)
- Affichage du profil utilisateur (poids, taille, sommeil, analyses sanguines, etc.)
- Avis IA générés automatiquement
- Articles sur la nutrition, le sommeil, et le poids
- Informations personnalisées basées sur vos données

### Profil (`/profile`)
- Mise à jour des informations de santé
- Modification du poids, taille, heures de sommeil
- Mise à jour des analyses sanguines
- Sauvegarde locale des données

### Sentiment (`/sentiment`)
- "Comment vous sentez-vous ?" - fonctionnalité d'analyse émotionnelle
- Entrez une phrase ou un mot pour recevoir des conseils personnalisés
- Génération IA de réponses basées sur vos données de santé

## 📁 Structure du Projet

```
v0-project/
├── app/
│   ├── layout.tsx           # Layout principal
│   ├── page.tsx             # Page d'accueil
│   ├── login/               # Page de connexion
│   ├── dashboard/           # Tableau de bord
│   ├── profile/             # Gestion du profil
│   ├── sentiment/           # Analyse des sentiments
│   └── api/
│       ├── health-advice/   # API pour conseils de santé
│       └── sentiment/       # API pour analyse des sentiments
├── components/
│   ├── Navigation.tsx       # Barre de navigation
│   ├── ProfileDisplay.tsx   # Affichage du profil
│   └── HealthCard.tsx       # Cartes de santé
├── lib/
│   ├── types.ts            # Types TypeScript
│   ├── mockData.ts         # Données simulées
│   └── storage.ts          # Gestion du localStorage
├── public/                 # Ressources statiques
└── package.json            # Dépendances

```

## 🎯 Fonctionnalités Principales

### 1. **Gestion des Données de Santé**
   - Poids (kg)
   - Taille (cm)
   - Heures de sommeil quotidien
   - Résultats d'analyses sanguines (glucose, cholestérol, etc.)
   - Genre (M/F)

### 2. **Conseils IA Personnalisés**
   - Recommandations nutritionnelles
   - Conseils sur le sommeil
   - Analyse du poids
   - Suggestions d'amélioration de la santé générale

### 3. **Analyse des Sentiments**
   - Entrez vos sentiments/émotions
   - Recevez des conseils basés sur votre état émotionnel et vos données de santé
   - Propositions d'articles et de ressources

## 🧪 Test de l'Application

### Données de Test Incluses

L'application inclut des données de test simulées:

```typescript
{
  name: "Jean Dupont",
  email: "user@example.com",
  gender: "M",
  weight: 75, // kg
  height: 180, // cm
  sleepHours: 7.5,
  bloodWork: {
    glucose: 95,
    cholesterol: 180,
    triglycerides: 120,
    bloodPressure: "120/80"
  }
}
```

Vous pouvez modifier ces données directement dans le formulaire de profil.

## 💾 Persistance des Données

Les données sont stockées localement dans le `localStorage` du navigateur:
- Aucun serveur requis
- Les données persistent entre les sessions
- Clair le cache du navigateur pour réinitialiser

## 🔧 Commandes Disponibles

```bash
# Démarrer en développement
pnpm dev

# Build pour production
pnpm build

# Lancer la version produit
pnpm start

# Linter (si configuré)
pnpm lint
```

## 🚀 Déploiement sur Vercel

### Option 1: Déployer via Vercel CLI

```bash
pnpm i -g vercel
vercel
```

### Option 2: Déployer via GitHub

1. Poussez le code vers GitHub
2. Connectez le repo à Vercel
3. Vercel détectera automatiquement Next.js et déploiera

### Variables d'Environnement en Production

Définissez vos variables dans le dashboard Vercel:
- `OPENAI_API_KEY` (optionnel)

## 📝 Notes Importantes

- **Simulation des données**: Par défaut, l'IA génère des réponses simulées. Pour utiliser de vraies réponses, ajoutez votre clé OpenAI.
- **Authentification**: Actuellement basée sur localStorage (uniquement pour la démo). Pour la production, implémentez une authentification réelle avec Supabase ou Auth.js
- **Base de données**: Les données sont stockées localement. Pour la production, utilisez une base de données comme Supabase ou Neon.

## 🐛 Troubleshooting

### L'application ne démarre pas
```bash
# Nettoyez et réinstallez
rm -rf node_modules .next
pnpm install
pnpm dev
```

### Port 3000 déjà utilisé
```bash
# Utilisez un autre port
pnpm dev -- -p 3001
```

### Les données ne persistent pas
- Vérifiez que localStorage n'est pas désactivé dans vos paramètres de navigateur
- Assurez-vous que les cookies tiers ne sont pas bloqués

## 📚 Ressources Supplémentaires

- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation Vercel AI SDK](https://sdk.vercel.ai)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)

## 📧 Support

Pour toute question ou problème, consultez le fichier `GUIDE_UTILISATEUR.md` inclus dans le projet.

---

**Version**: 1.0.0  
**Créé avec**: Next.js 16, React 19, Tailwind CSS, AI SDK
