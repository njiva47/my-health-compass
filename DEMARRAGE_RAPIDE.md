# 🚀 Démarrage Rapide - Wellness AI

## En 3 Étapes

### 1️⃣ Extraire et Installer

```bash
tar -xzf wellness-ai.tar.gz
cd v0-project
pnpm install
```

### 2️⃣ Lancer l'Application

```bash
pnpm dev
```

### 3️⃣ Ouvrir dans le Navigateur

```
http://localhost:3000
```

---

## 🔓 Identifiants de Test

**Email**: `user@example.com`  
**Mot de passe**: `password123`

---

## 📍 Où Aller

| Page | URL | Description |
|------|-----|-------------|
| Accueil | `/` | Présentation app |
| Connexion | `/login` | Se connecter |
| Dashboard | `/dashboard` | Voir conseils IA |
| Profil | `/profile` | Modifier infos santé |
| Sentiments | `/sentiment` | "Comment vous sentez?" |

---

## ⚙️ Configuration (Optionnel)

Pour utiliser vos propres clés API:

```bash
cp .env.example .env.local
# Éditez .env.local avec votre clé OpenAI
```

Sans configuration, l'app génère des réponses simulées.

---

## 🛠️ Commandes Utiles

```bash
pnpm dev       # Développement
pnpm build     # Build
pnpm start     # Production
pnpm lint      # Vérifier code
```

---

## 📚 Documentation Complète

- **INSTALLATION.md** - Guide détaillé d'installation
- **GUIDE_UTILISATEUR.md** - Guide complet de l'application
- **README.md** - Documentation technique
- **PROJET_RESUME.txt** - Résumé du projet

---

## ✅ Checklist

- [ ] Extracte le dossier
- [ ] Exécuté `pnpm install`
- [ ] Exécuté `pnpm dev`
- [ ] App ouvert sur localhost:3000
- [ ] Test connexion (user@example.com / password123)
- [ ] Exploré les différentes pages

---

## 🎯 Fonctionnalités à Tester

1. **Connexion** → Utilisez les identifiants de test
2. **Dashboard** → Voir les conseils IA
3. **Profil** → Modifier vos infos (poids, taille, sommeil)
4. **Sentiments** → Tapez "Je me sens fatigué" par exemple
5. **Navigation** → Cliquez entre les pages

---

## 💡 Astuce

Les données sont sauvegardées localement dans votre navigateur. Videz le cache pour recommencer.

---

## 🚀 Prêt pour Production?

Pour déployer sur Vercel:

```bash
pnpm i -g vercel
vercel
```

Ou connectez via GitHub!

---

**C'est prêt! Commencez par `pnpm dev` et explorez! 🎉**
