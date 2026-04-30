# Bienvenue dans Wellness AI

Merci d'avoir téléchargé **Wellness AI** - votre assistant de santé personnalisé alimenté par l'IA !

## Démarrage Rapide

### 1. Installation des dépendances
```bash
cd wellness-ai
pnpm install
```

### 2. Lancer l'application
```bash
pnpm dev
```

L'application sera accessible à `http://localhost:3000`

## Structure du Projet

```
wellness-ai/
├── app/
│   ├── login/           # Page de connexion
│   ├── dashboard/       # Tableau de bord principal
│   ├── profile/         # Gestion du profil utilisateur
│   ├── sentiment/       # Feature "Comment vous sentez-vous?"
│   ├── api/             # Routes API pour l'IA
│   └── page.tsx         # Page d'accueil
├── components/          # Composants réutilisables
│   ├── HealthCard.tsx
│   ├── ProfileDisplay.tsx
│   ├── Navigation.tsx
│   └── ...
├── lib/                 # Utilitaires et types
│   ├── types.ts
│   ├── mockData.ts
│   └── storage.ts
└── public/              # Ressources statiques
```

## Fonctionnalités Principales

### 1. Dashboard
- Affichage du profil utilisateur (poids, taille, sommeil, genre, analyses sanguines)
- Articles générés par l'IA sur:
  - Nutrition et alimentation
  - Qualité du sommeil
  - Gestion du poids
  - Conseils santé généraux

### 2. Comment vous sentez-vous?
- Entrez un mot ou une phrase
- L'IA génère du contenu personnalisé:
  - Description empathique de votre état
  - Suggestions d'articles pertinents
  - Conseils adaptés à votre profil

### 3. Gestion du Profil
- Mettez à jour vos informations (poids, taille, sommeil, genre)
- Entrez vos données d'analyses sanguines
- Les données sont synchronisées avec les articles générés

### 4. Login
- Interface simple de login/inscription
- Les données utilisateur sont persistées en localStorage

## Structure des Données Mock

L'application utilise des données simulées pour la démonstration:

```typescript
{
  name: "Jean Dupont",
  age: 35,
  gender: "Homme",
  weight: 85, // kg
  height: 180, // cm
  sleepHours: 7.5,
  bloodWork: {
    glucose: "95 mg/dL",
    cholesterol: "180 mg/dL",
    hemoglobin: "14.5 g/dL"
  }
}
```

## API Routes

### POST /api/health-advice
Génère des articles de conseil santé basés sur le profil utilisateur.

```bash
curl -X POST http://localhost:3000/api/health-advice \
  -H "Content-Type: application/json" \
  -d '{
    "weight": 85,
    "height": 180,
    "sleepHours": 7.5,
    "gender": "Homme"
  }'
```

### POST /api/sentiment
Génère du contenu personnalisé basé sur l'état émotionnel.

```bash
curl -X POST http://localhost:3000/api/sentiment \
  -H "Content-Type: application/json" \
  -d '{
    "feeling": "Je me sens fatigué",
    "userProfile": {...}
  }'
```

## Personnalisation

### Modifier les données mock
Éditez `lib/mockData.ts` pour changer les données de démonstration.

### Changer le style
- `app/globals.css` - Styles globaux et variables CSS
- `tailwind.config.ts` - Configuration Tailwind CSS
- Tous les composants utilisent les classes Tailwind

### Intégrer une vraie IA
Les routes API utilisent actuellement des réponses simulées. Pour utiliser une vraie IA:

1. Installez le provider d'IA:
   ```bash
   pnpm add @ai-sdk/openai
   ```

2. Mettez à jour `app/api/health-advice/route.ts` ou `app/api/sentiment/route.ts`

## Dépendances Principales

- **Next.js 16** - Framework React
- **TypeScript** - Typage statique
- **Tailwind CSS v4** - Styling
- **shadcn/ui** - Composants UI
- **AI SDK v6** - Intégration IA (prêt pour l'IA réelle)

## Troubleshooting

### Le port 3000 est déjà utilisé
```bash
pnpm dev -- -p 3001
```

### Les données ne persiste pas
Vérifiez que localStorage est activé dans votre navigateur.

### L'IA ne génère pas de contenu
En mode démo, les réponses sont simulées. Les routes API retournent du contenu pré-généré.

## Support et Documentation

- `README.md` - Documentation complète
- `DEMARRAGE_RAPIDE.md` - Guide de démarrage rapide
- `GUIDE_UTILISATEUR.md` - Guide d'utilisation détaillé
- `INSTALLATION.md` - Instructions d'installation
- `TECHNOLOGIES.md` - Stack technologique
- `RESUME_FINAL.md` - Résumé des fonctionnalités

## Prochaines Étapes

1. Explorer le dashboard et tester les fonctionnalités
2. Modifier les données mock dans `lib/mockData.ts`
3. Personnaliser le style avec les variables CSS dans `app/globals.css`
4. Connecter une vraie API d'IA (OpenAI, Anthropic, etc.)
5. Ajouter une vraie base de données (Supabase, PostgreSQL, etc.)
6. Déployer sur Vercel

Bon développement!
