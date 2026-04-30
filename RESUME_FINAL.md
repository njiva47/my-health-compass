# 🏥 Wellness AI - Assistant de Santé Personnalisé

## 📋 Résumé du Projet

Votre application **Wellness AI** a été construite avec succès! Il s'agit d'une application web moderne Next.js 16 avec IA intégrée pour fournir des conseils de santé personnalisés.

---

## ✨ Fonctionnalités Implémentées

### 1. **Page de Login & Landing**
- Interface d'authentification simple avec données persistantes
- Simulation d'utilisateurs (vous pouvez vous connecter avec n'importe quel email)
- Page d'accueil élégante avec description de l'application
- Transition automatique vers le dashboard après login

### 2. **Dashboard Principal**
- **Affichage du Profil Utilisateur** : Poids, Taille, Genre, Âge
- **Indicateurs de Santé** : 
  - Calcul de l'IMC (Indice de Masse Corporelle)
  - État du sommeil (heures par nuit)
  - Analyse sanguine (glucose, cholestérol, protéines)
- **Conseils IA Personnalisés** :
  - Articles générés par l'IA basés sur les données de santé
  - Recommandations nutritionnelles
  - Conseils de sommeil
  - Gestion du poids
  - Conseils liés aux résultats sanguins

### 3. **Gestion du Profil**
- Formulaire complet de mise à jour des données personnelles
- Modification de tous les paramètres de santé
- Validation des données entrées
- Sauvegarde persistante en localStorage
- Historique des mises à jour

### 4. **Fonctionnalité "Comment vous sentez-vous?"**
- Interface pour exprimer son état émotionnel/physique
- Génération de contenu IA basé sur le sentiment
- Recommandations personnalisées en fonction du sentiment
- Suggestions d'articles et de conseils

### 5. **Navigation et Interface**
- Menu de navigation global avec liens vers toutes les pages
- Système de logout
- Design responsive et moderne
- Utilisation de shadcn/ui pour l'interface
- Thème cohérent avec Tailwind CSS

---

## 📁 Structure du Projet

```
v0-project/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── login/page.tsx           # Page de login
│   ├── dashboard/page.tsx       # Dashboard principal
│   ├── profile/page.tsx         # Gestion du profil
│   ├── sentiment/page.tsx       # Analyse des sentiments
│   ├── api/
│   │   ├── health-advice/       # API pour conseils de santé
│   │   └── sentiment/           # API pour analyse sentiments
│   ├── layout.tsx               # Layout principal
│   └── globals.css              # Styles globaux
│
├── components/
│   ├── Navigation.tsx           # Composant navigation
│   ├── HealthCard.tsx           # Carte d'information santé
│   ├── ProfileDisplay.tsx       # Affichage du profil
│   └── ui/                      # Composants shadcn/ui
│
├── lib/
│   ├── types.ts                 # Types TypeScript
│   ├── mockData.ts              # Données simulées
│   └── storage.ts               # Utilitaires de stockage
│
├── public/                      # Assets publics
├── package.json                 # Dépendances NPM
├── tsconfig.json               # Configuration TypeScript
└── tailwind.config.ts          # Configuration Tailwind
```

---

## 🚀 Comment Démarrer

### **Installation**
```bash
# Extraire l'archive
tar -xzf wellness-ai.tar.gz
cd v0-project

# Installer les dépendances
pnpm install
# ou: npm install, yarn install, bun install
```

### **Démarrer le serveur de développement**
```bash
pnpm dev
# ou: npm run dev, yarn dev, bun dev
```

L'application ouvrira automatiquement sur **http://localhost:3000**

---

## 🧪 Données Simulées par Défaut

### Utilisateur de Test
- **Email** : user@example.com (utilise n'importe quel email pour tester)
- **Poids** : 75 kg
- **Taille** : 180 cm
- **Genre** : Masculin
- **Sommeil** : 7 heures/nuit
- **Analyses sanguines** : 
  - Glucose : 95 mg/dL
  - Cholestérol : 190 mg/dL
  - Protéines : 6.5 g/dL

Vous pouvez modifier ces données dans la page Profile.

---

## 🔑 Flux Utilisateur

1. **Accueil** → Cliquez sur "Commencer" ou "S'identifier"
2. **Login** → Entrez n'importe quel email (simulation)
3. **Dashboard** → Consultez votre profil et les conseils IA
4. **Profile** → Modifiez vos données de santé
5. **Comment vous sentez-vous?** → Décrivez votre état et obtenez des conseils

---

## 🤖 Intégration IA

L'application utilise l'**AI SDK 6** pour générer du contenu intelligent:

- **Analyse des données** : L'IA analyzes vos informations de santé
- **Génération de conseils** : Articles personnalisés basés sur votre profil
- **Analyse sentiments** : Réponse aux descriptions d'état émotionnel/physique
- **Recommandations** : Suggestions nutritionnelles, sommeil, etc.

> **Note** : Actuellement avec des données simulées. Remplacez par vos clés API OpenAI/Groq dans `.env.local` pour une génération réelle.

---

## 🎨 Design & Technologies

### Technologies Utilisées
- **Next.js 16** - Framework React moderne
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling utilitaire
- **shadcn/ui** - Composants d'interface
- **AI SDK 6** - Intégration IA
- **React Hooks** - Gestion d'état

### Caractéristiques de Design
- Design responsive (mobile-first)
- Interface moderne et minimaliste
- Thème cohérent avec couleurs profesionnelles
- Navigation intuitive
- Formulaires validés

---

## 📝 Fichiers de Documentation

- **INSTALLATION.md** - Instructions d'installation détaillées
- **GUIDE_UTILISATEUR.md** - Guide complet d'utilisation
- **DEMARRAGE_RAPIDE.md** - Démarrage rapide
- **TECHNOLOGIES.md** - Détails techniques complets

---

## 🔧 Commandes Disponibles

```bash
# Démarrer le serveur de développement
pnpm dev

# Build pour production
pnpm build

# Démarrer le serveur de production
pnpm start

# Lint le code
pnpm lint

# Type checking
pnpm type-check
```

---

## 💾 Persistance des Données

L'application utilise **localStorage** pour persister les données:
- Profil utilisateur
- Historique de modifications
- État de session (utilisateur connecté)

Les données sont sauvegardées automatiquement lors des modifications.

---

## 🔐 Sécurité & Notes

- ⚠️ Cette version utilise une **authentification simulée** pour la démonstration
- ⚠️ Les données sont stockées en **localStorage** (non sécurisé pour production)
- ✅ Pour production, implémentez:
  - Authentification backend réelle
  - Base de données sécurisée
  - Clés API sécurisées pour l'IA

---

## 📞 Support & Améliorations Futures

### Améliorations Possibles
- [ ] Authentification backend (Supabase, Auth0, etc.)
- [ ] Base de données (PostgreSQL, MongoDB, etc.)
- [ ] Historique graphique de la santé
- [ ] Intégration avec wearables
- [ ] Notifications et rappels
- [ ] Export PDF des rapports
- [ ] Mode sombre
- [ ] Multi-langue

---

## ✅ Vérification

Tout est prêt à l'emploi! L'application:
- ✅ Compile sans erreurs
- ✅ Est déployable avec `npm run dev`
- ✅ Contient des données simulées réalistes
- ✅ Dispose d'une interface complète
- ✅ Inclut l'intégration IA
- ✅ Est responsive et moderne

---

**Créé avec ❤️ par v0 - Vercel AI Assistant**

**Date** : 30 Avril 2026
**Version** : 1.0.0
