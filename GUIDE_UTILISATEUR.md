# Guide Utilisateur - Wellness AI

## Bienvenue dans votre Assistant de Santé Personnalisé

### Démarrer l'Application

```bash
pnpm install
pnpm dev
```

L'application sera accessible à `http://localhost:3000`

---

## Fonctionnalités Principales

### 1. Page d'Accueil
- Présentation générale de l'application
- Boutons d'accès aux différentes sections
- Explications des fonctionnalités

### 2. Login & Authentification
- **URL**: `/login`
- Formulaire simple pour se connecter
- Les données de session sont stockées localement
- Créez un compte ou utilisez le compte de démonstration

### 3. Dashboard - Vos Analyses de Santé
- **URL**: `/dashboard`
- Affichage de vos données de santé actuelles:
  - Poids
  - Taille
  - Index de Masse Corporelle (IMC)
  - Heures de sommeil quotidien
  - Analyses sanguines (glucose, cholestérol, etc.)
  - Genre

- Génération automatique d'articles d'IA couvrant:
  - Alimentation recommandée
  - Horaires de sommeil optimaux
  - Gestion du poids
  - Conseils généraux de santé

**Comment ça marche**: L'IA analyse vos données et génère des conseils personnalisés basés sur votre profil de santé.

### 4. "Comment vous sentez-vous ?" - Analyse Sentimentale
- **URL**: `/sentiment`
- Décrivez votre état émotionnel ou physique
- L'IA génère:
  - Une analyse de votre sentiment
  - Des articles personnalisés
  - Des recommandations spécifiques basées sur votre ressenti

**Exemples d'entrée**:
- "Je suis fatigué et stressé"
- "J'ai mal à la tête"
- "Je me sens énergique"
- "J'ai besoin de détente"

### 5. Gestion du Profil
- **URL**: `/profile`
- Mettez à jour vos informations de santé
- Modifiez votre poids, taille, sommeil
- Entrez vos analyses sanguines
- Les changements sont sauvegardés localement

---

## Structure des Données

### Profil Utilisateur
```typescript
{
  id: string;
  email: string;
  name: string;
  gender: 'male' | 'female' | 'other';
  weight: number;        // en kg
  height: number;        // en cm
  age?: number;
  dailySleep: number;    // en heures
  bloodWork: {
    glucose: number;     // mg/dL
    cholesterol: number; // mg/dL
    bloodPressure: string; // "120/80"
    hemoglobin: number;  // g/dL
  };
}
```

### Articles d'IA
```typescript
{
  id: string;
  title: string;
  category: 'nutrition' | 'sleep' | 'weight' | 'general';
  content: string;      // Généré par l'IA
  recommendations: string[];
  timestamp: Date;
}
```

---

## Stockage des Données

### Mode Démonstration (Actuellement)
- Toutes les données sont stockées en **localStorage**
- Les données persistent lors de la fermeture du navigateur
- Parfait pour tester et explorer l'application

### Mode Production (À implémenter)
- Intégrez une base de données réelle (Supabase, Firebase, MongoDB)
- Utilisez une authentification sécurisée (Auth.js, Supabase Auth)
- Chiffrez les données sensibles

---

## Modèles d'IA Supportés

L'application utilise **Vercel AI SDK** avec les modèles suivants:

### Par défaut (via Vercel AI Gateway):
- OpenAI GPT-5 Mini
- Anthropic Claude
- Google Gemini

### Optionnel:
- **Groq** - Plus rapide et gratuit (requiert une clé API)

**Configuration**: Les appels IA sont faits depuis le serveur (`/api/health-advice` et `/api/sentiment`)

---

## Architecture Technique

### Frontend
- **Framework**: Next.js 16 (App Router)
- **UI**: shadcn/ui avec Tailwind CSS
- **État**: Context API + localStorage

### Backend
- **Routes API**: 
  - `POST /api/health-advice` - Générer des avis de santé
  - `POST /api/sentiment` - Analyser le sentiment et générer du contenu

### Intégrations
- **IA**: Vercel AI SDK
- **Stockage**: localStorage (démonstration)

---

## Développement Local

### Installation
```bash
pnpm install
```

### Démarrage du serveur de développement
```bash
pnpm dev
```

### Build pour production
```bash
pnpm build
pnpm start
```

### Linting
```bash
pnpm lint
```

---

## Troubleshooting

### Les appels IA ne fonctionnent pas?
1. Vérifiez votre connexion internet
2. Les modèles gratuits via Vercel AI Gateway nécessitent une clé API valide
3. Vérifiez les logs du serveur: `pnpm dev` affichera les erreurs

### Les données ne se sauvegardent pas?
1. Vérifiez que localStorage est activé dans votre navigateur
2. Vérifiez la console du navigateur (F12) pour les erreurs

### Comment implémenter une vraie base de données?
Consultez le `README.md` pour les étapes d'intégration avec Supabase ou une autre base de données.

---

## Prochaines Étapes / Améliorations Possibles

1. Intégrer une vraie base de données (Supabase, Firebase)
2. Ajouter une authentification sécurisée
3. Implémenter des graphiques et historique de santé
4. Ajouter des notifications
5. Créer une application mobile avec React Native
6. Intégrer avec des wearables (Apple Watch, Fitbit)
7. Ajouter des exercices recommandés et des vidéos

---

## Support & Documentation

- **Next.js**: https://nextjs.org
- **Vercel AI SDK**: https://sdk.vercel.ai
- **shadcn/ui**: https://ui.shadcn.com
- **Tailwind CSS**: https://tailwindcss.com

---

**Profitez de votre assistant de santé personnalisé!** 🏥
