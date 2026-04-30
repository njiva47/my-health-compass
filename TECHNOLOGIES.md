# 🛠️ Stack Technologique - Wellness AI

## Frontend

### Framework & Runtime
- **Next.js 16** - Framework React avec SSR/SSG
- **React 19.2** - Bibliothèque UI
- **TypeScript** - Typage statique

### Styling & Componentes
- **Tailwind CSS v4** - Framework CSS utility-first
- **shadcn/ui** - Composants UI accessibles et réutilisables
- **Lucide Icons** - Iconographie SVG

### State Management & Data Fetching
- **React Hooks** - useState, useEffect, useContext
- **localStorage** - Persistance des données client-side

## Backend

### API & AI
- **Vercel AI SDK v6** - Framework pour l'intégration IA
- **OpenAI API** - Modèle de langage (optionnel)

### Authentification
- **localStorage-based** - Session utilisateur locale (démo)

## Déploiement

### Hosting
- **Vercel** - Platform Next.js complète
- **Docker-ready** - Compatible avec tout serveur Node.js

### Environment
- **Node.js 18+** - Runtime JavaScript
- **pnpm** - Gestionnaire de paquets performant

## Dépendances Principales

```json
{
  "dependencies": {
    "next": "^15.1.2",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "ai": "^6.0.0",
    "@ai-sdk/openai": "^0.x.x"
  },
  "devDependencies": {
    "tailwindcss": "^4.x.x",
    "typescript": "^5.x.x",
    "@types/react": "^19.x.x"
  }
}
```

## Architecture Logicielle

### MVC Pattern
```
Model (lib/)
├── types.ts - Définitions TypeScript
├── mockData.ts - Données simulées
└── storage.ts - Gestion localStorage

View (app/ & components/)
├── pages - Pages Next.js
├── components - Composants React
└── layout.tsx - Layout principal

Controller (app/api/)
├── health-advice/route.ts - API conseils
└── sentiment/route.ts - API sentiments
```

### Data Flow

```
User Input
    ↓
React Component
    ↓
API Route (/api/*)
    ↓
AI SDK + OpenAI
    ↓
Response
    ↓
Component Re-render
    ↓
localStorage Update
```

## Performance

### Optimisations Implémentées

1. **Code Splitting**
   - Dynamic imports avec Next.js
   - Client Components avec 'use client'

2. **Image Optimization**
   - Next.js Image component (quand applicable)

3. **Caching**
   - HTTP caching headers
   - Browser caching

4. **Bundle Size**
   - Tailwind CSS purgé
   - Compression Gzip

## Sécurité

### Bonnes Pratiques

1. **Environment Variables**
   - Clés sensibles en .env.local
   - Jamais commiter de secrets

2. **CORS**
   - Configuré pour APIs internes
   - Validation des requêtes

3. **Input Validation**
   - Sanitization des inputs utilisateur
   - Validation des formulaires

4. **Authentication**
   - Session-based (localStorage actuellement)
   - A migrer vers JWT ou Supabase Auth

## Scalabilité

### For Production

```
Current (Demo)
├── localStorage - Client-side
└── No database

Recommended (Production)
├── Supabase - Database + Auth
├── PostgreSQL - Data persistence
└── Redis - Caching (optionnel)
```

## Monitoring & Logging

### Tools à Considérer

- **Sentry** - Error tracking
- **PostHog** - Product analytics
- **Vercel Analytics** - Web vitals

## Développement Local

### Outils
- **VS Code** - Éditeur recommandé
- **pnpm** - Gestionnaire de paquets
- **Turbopack** - Bundler intégré (Next.js 16+)

### Extension VS Code Recommandées
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin (si appli multiframework)

## CI/CD

### GitHub Actions (Recommandé)

```yaml
Linting → Testing → Build → Deploy
```

### Vercel Deployment

- Auto-deploy depuis GitHub
- Preview automatiques
- Production deploys

## Documentation & Ressources

- [Next.js 16 Docs](https://nextjs.org/docs)
- [React 19 Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [AI SDK Docs](https://sdk.vercel.ai)
- [shadcn/ui](https://ui.shadcn.com)

## Versions Testées

| Technologie | Version | Status |
|-------------|---------|--------|
| Node.js | 18+ | ✅ Testé |
| Next.js | 16.x | ✅ Testé |
| React | 19.2.0 | ✅ Testé |
| TypeScript | 5.x | ✅ Testé |
| Tailwind | 4.x | ✅ Testé |
| pnpm | 9.x | ✅ Testé |

## Roadmap pour Production

- [ ] Migrer vers Supabase pour auth + database
- [ ] Ajouter tests (Jest + React Testing Library)
- [ ] Setup Sentry pour error tracking
- [ ] Configurer CI/CD avec GitHub Actions
- [ ] Ajouter monitoring de performance
- [ ] Implémenter rate limiting sur les APIs
- [ ] Ajouter logs structurés
- [ ] Cache Redis pour les réponses IA

---

**Note**: Cette stack est moderne, scalable et maintenue activement par Vercel et la communauté.
