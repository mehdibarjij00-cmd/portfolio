export const profile = {
  name: 'Elmehdi Barjij',
  title: 'Développeur IT & Administrateur Système',
  subtitle: 'Windows · Linux · Web',
  location: 'Orléans, France',
  linkedIn: 'https://www.linkedin.com/in/elmehdi-barjij-2b5674253',
  github: 'https://github.com/mehdibarjij00-cmd',
  email: 'elmehdibarjij@gmail.com',
  phone: '07 58 95 19 80',
  bio: "Étudiant en M1 à INSTA Paris, je cherche une alternance en administration système, en support informatique ou en développement web, au rythme d'une semaine d'école et trois semaines en entreprise. Je suis disponible dès maintenant, partout en France.",
}

export const skills = [
  { name: 'JavaScript', category: 'web', color: 'amber' },
  { name: 'React', category: 'web', color: 'cyan' },
  { name: 'Vue.js', category: 'web', color: 'lime' },
  { name: 'Node.js', category: 'web', color: 'coral' },
  { name: 'PHP', category: 'web', color: 'electric' },
  { name: 'Laravel', category: 'web', color: 'coral' },
  { name: 'Django', category: 'web', color: 'lime' },
  { name: 'API REST', category: 'web', color: 'cyan' },
  { name: 'HTML', category: 'web', color: 'coral' },
  { name: 'CSS/Tailwind', category: 'web', color: 'cyan' },
  { name: 'Bootstrap', category: 'web', color: 'electric' },
  { name: 'WordPress', category: 'web', color: 'electric' },
  { name: 'SQL', category: 'data', color: 'lime' },
  { name: 'PostgreSQL', category: 'data', color: 'electric' },
  { name: 'MySQL', category: 'data', color: 'cyan' },
  { name: 'Windows', category: 'infra', color: 'cyan' },
  { name: 'Linux (Debian)', category: 'infra', color: 'electric' },
  { name: 'Hyper-V', category: 'infra', color: 'amber' },
  { name: 'Virtualisation', category: 'infra', color: 'coral' },
  { name: 'Docker', category: 'infra', color: 'lime' },
  { name: 'Déploiement', category: 'infra', color: 'electric' },
  { name: 'Cybersécurité', category: 'infra', color: 'coral' },
  { name: 'Support utilisateur', category: 'tools', color: 'electric' },
  { name: 'Maintenance matérielle', category: 'tools', color: 'cyan' },
  { name: 'SAGE 100', category: 'tools', color: 'amber' },
  { name: 'Git', category: 'tools', color: 'coral' },
  { name: 'phpMyAdmin', category: 'tools', color: 'lime' },
]

export const experiences = [
  {
    period: 'DÉC 2025 — FÉV 2026',
    company: 'Medical Expert',
    role: 'Technicien maintenance & support IT',
    detail: 'Support informatique et assistance biomédicale (ORL, Cardio...)',
    tag: 'IT-BIO',
  },
  {
    period: 'SEP 2025 — NOV 2025',
    company: 'Canal Informatique',
    role: 'Administrateur système & technicien informatique',
    detail: 'Administration de systèmes Windows et Linux, maintenance et support utilisateur.',
    tag: 'SysAdmin',
  },
  {
    period: 'SEP 2024 — FÉV 2025',
    company: 'Autodistribution Maroc',
    role: 'Développeur IT',
    detail: "Développement d'une application web avec Node.js et Express.",
    tag: 'Dev',
  },
  {
    period: 'JAN 2024 — SEP 2024',
    company: 'Mekmotex (CACTUS)',
    role: 'Admin SAGE & Bases de données',
    detail: 'Service IT, administration SAGE 100 et gestion des bases de données.',
    tag: 'SysAdmin',
  },
  {
    period: 'MAI 2023 — AOÛ 2023',
    company: 'Claritas & Clarimed (CACTUS)',
    role: 'Admin SAGE & Bases de données',
    detail: 'Service IT, administration SAGE et bases de données.',
    tag: 'SysAdmin',
  },
  {
    period: 'FÉV 2023 — MAI 2023',
    company: 'Mievic & Bella Maison (CACTUS)',
    role: 'Service IT',
    detail: 'Support et maintenance IT en sous-traitance pour Mievic et Bella Maison.',
    tag: 'IT',
  },
  {
    period: 'FÉV 2023 — SEP 2025',
    company: 'CACTUS Informatique',
    role: 'IT, infrastructure & développement',
    detail: 'Service IT, infrastructure et développement, avec des missions chez les clients.',
    tag: 'CDI',
  },
  {
    period: 'OCT 2022 — FÉV 2023',
    company: 'CACTUS Informatique',
    role: 'Stage pro & pré-embauche',
    detail: 'Stage professionnel suivi d\'un stage pré-embauche en informatique.',
    tag: 'Stage',
  },
  {
    period: 'AVR 2022 — MAI 2022',
    company: 'CACTUS Informatique',
    role: 'Stage fin d\'études',
    detail: 'Premier stage en informatique : découverte de l\'infrastructure et du support.',
    tag: 'Stage',
  },
]

export const projects = [
  {
    name: 'ArenaLink',
    description: 'Plateforme de mini-jeux multijoueurs en temps réel : salles de jeu, mode spectateur, chat écrit et vocal.',
    note: 'Bouton « Essayer avec le compte démo » sur la page de connexion. Le site peut mettre une minute à démarrer.',
    url: 'https://arenalink-client.onrender.com',
    stack: ['Vue.js', 'Node.js', 'Socket.IO', 'PostgreSQL', 'Docker'],
    color: 'from-coral to-amber',
    emoji: '🏟️',
  },
  {
    name: 'Plan Comptable',
    description: 'Application de gestion comptable pour PME : écritures, clients, factures en PDF, import et export Excel.',
    note: 'Compte de test : demo / 123. Le site peut mettre une minute à démarrer.',
    url: 'https://git-plancomptable.onrender.com',
    stack: ['Python', 'Django', 'SQL'],
    color: 'from-cyan to-electric',
    emoji: '📊',
  },
  {
    name: 'Ce portfolio',
    description: 'Le site que vous consultez : une application React animée, dont le code est public sur GitHub.',
    url: 'https://github.com/mehdibarjij00-cmd/portfolio',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
    color: 'from-electric to-coral',
    emoji: '⚡',
  },
]

export const education = [
  {
    period: 'SEP 2026 — En cours',
    title: 'M1 — Conception et Développement de Solutions Informatiques',
    school: 'INSTA Paris',
    location: 'France',
  },
  {
    period: 'SEP 2022 — JUIL 2023',
    title: 'Licence Pro — Méthode Informatique Appliquée à la Gestion',
    school: 'Faculté Sciences & Technologies Settat (FST)',
    location: 'Maroc',
  },
  {
    period: 'SEP 2020 — JUIL 2022',
    title: 'Technicien Spécialisé — Développement Informatique',
    school: 'ISTA Sidi Moumen',
    location: 'Maroc',
  },
  {
    period: 'SEP 2019 — JUIL 2020',
    title: 'Baccalauréat Sciences Expérimentales SVT',
    school: 'Lycée Riyad Almanahil',
    location: 'Maroc',
  },
]

export const languages = [
  { name: 'Arabe', level: 'Maternelle', percent: 100 },
  { name: 'Français', level: 'Courant', percent: 95 },
  { name: 'Anglais', level: 'Courant', percent: 95 },
]
