# 🚀 Portfolio — Elmehdi Barjij

Site portfolio personnel construit avec **React + Vite + Tailwind CSS + Framer Motion**.

## ✨ Features

- 🎨 Design moderne & coloré (gradients vibrants)
- 🎬 Animations fluides on-scroll avec Framer Motion
- 🌊 Effets visuels : blobs animés, cursor follower, scroll progress
- 📱 100% responsive (mobile, tablette, desktop)
- ⚡ Optimisé Vite pour des perfs au top
- 🎯 Sections : Hero animé, À propos, Compétences, Timeline, Projets, Formation, Contact

## 🛠️ Installation

```bash
# Installer les dépendances
npm install

# Lancer en dev
npm run dev

# Build de production
npm run build

# Preview du build
npm run preview
```

## 📁 Structure

```
src/
├── App.jsx              # Application racine (cursor, scroll bar)
├── main.jsx             # Entry point React
├── index.css            # Styles globaux + utilities Tailwind
├── data.js              # Toutes les données du CV (centralisées)
├── components/
│   └── Nav.jsx          # Navigation flottante glass
└── sections/
    ├── Hero.jsx         # Section d'accueil avec photo animée
    ├── About.jsx        # À propos + marquee + langues
    ├── Skills.jsx       # Compétences par catégories
    ├── Experience.jsx   # Timeline des expériences pro
    ├── Projects.jsx     # Projets en vedette
    ├── Education.jsx    # Formation
    └── Contact.jsx      # CTA contact final
```

## 🎨 Personnalisation

**Modifier vos infos** : tout est centralisé dans `src/data.js`. Vous pouvez modifier le contenu sans toucher au code des composants.

**Modifier les couleurs** : voir `tailwind.config.js` (electric, coral, lime, cyan, amber).

**Ajouter votre photo** : dans `Hero.jsx`, remplacez le div `text-gradient EB` par une balise `<img src="/votre-photo.jpg" />`. Placez la photo dans `public/`.

**Ajouter votre CV** : placez `CV_Elmehdi.pdf` dans `public/`, le bouton de téléchargement le trouvera automatiquement.

## 🚀 Déploiement

Déployable en 1 clic sur **Vercel**, **Netlify** ou **GitHub Pages**.

```bash
# Vercel
npx vercel

# Netlify
npx netlify deploy --prod
```

---

Made with ⚡ in Orléans
