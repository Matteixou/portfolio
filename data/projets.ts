/* ───────────────────────────────────────────────────────────────────────
   Réalisations — elles passent à la télé du salon, une chaîne par projet.
   Captures dans public/projects/ (1600 × ~765, WebP), puis `npm run tele`
   pour les copies de l'écran de la télé.
   ─────────────────────────────────────────────────────────────────────── */

export interface Projet {
  slug: string;
  title: string;
  /** Type de client, affiché en sur-titre */
  client: string;
  description: string;
  /** Ce que le site apporte au client */
  highlights: string[];
  image: string;
  /** Adresse affichée sur l'écran */
  displayUrl: string;
  url: string;
  tags: string[];
  /** À confirmer : les dépôts datent de 2026 (voir TASKS.md) */
  year: string;
}

/** Copie de la capture à la taille de l'écran de la télé (fabriquée par `npm run tele`) */
export const captureTele = (p: Projet) => p.image.replace("/projects/", "/projects/tele/");

export const projets: Projet[] = [
  {
    slug: "alexis-saucede",
    title: "Alexis Saucede",
    client: "Coach sportif · Saint-Mandé",
    description:
      "Un coach sportif qui avait besoin d'une vitrine pro et crédible pour transformer ses visiteurs en clients de coaching.",
    highlights: [
      "Présentation claire des offres de coaching",
      "Avis Google intégrés pour rassurer les prospects",
      "Formulaire de contact direct pour générer des demandes",
    ],
    image: "/projects/alexissaucede.webp",
    displayUrl: "alexissaucede.com",
    url: "https://www.alexissaucede.com",
    tags: ["Site vitrine", "Optimisé conversion", "Responsive"],
    year: "2025",
  },
  {
    slug: "django-barber",
    title: "Django Barber",
    client: "Barbier · Villejuif",
    description:
      "Un salon de barbier qui voulait être visible en ligne et faciliter la prise de contact de ses clients.",
    highlights: [
      "Identité visuelle forte alignée sur la marque",
      "Galerie de réalisations pour montrer le savoir-faire",
      "Accès rapide à la prise de rendez-vous",
    ],
    image: "/projects/django-barber.webp",
    displayUrl: "django-barber.vercel.app",
    url: "https://django-barber.vercel.app",
    tags: ["Site vitrine", "Identité de marque", "Responsive"],
    year: "2025",
  },
  {
    slug: "krylos-lens",
    title: "Krylos Lens",
    client: "Outil interne · Krylos",
    description:
      "L'outil de prospection de l'agence : à partir du lien Google Maps d'un commerce, il prépare en moins d'une minute l'audit de son site, une maquette de refonte et le mail pour le contacter.",
    highlights: [
      "Score sur 100 (vitesse, référencement, RGPD, mobile) et les 3 priorités en langage simple",
      "Maquette de refonte aux couleurs du commerce, sur ordinateur et mobile",
      "Mail prêt à copier qui cite 2 vrais problèmes du site",
    ],
    image: "/projects/krylos-lens.webp",
    displayUrl: "krylos-lens.vercel.app",
    url: "https://krylos-lens.vercel.app",
    tags: ["Outil interne", "Audit automatisé", "Maquette par IA"],
    year: "2026",
  },
  {
    slug: "konforma",
    title: "Konforma",
    client: "Outil en ligne · Krylos",
    description:
      "Un audit de conformité pour les sites des petites entreprises : à partir de la seule adresse du site, il repère en 2 minutes environ ce qui peut coûter une amende et donne le code pour le corriger.",
    highlights: [
      "Score sur 100 : cookies, RGPD, mentions légales et accessibilité",
      "Chaque problème avec sa preuve (page, requête ou cookie) et le correctif prêt à copier",
      "24 règles testées : l'IA reformule les explications, elle ne décide jamais d'un résultat",
    ],
    image: "/projects/konforma.webp",
    displayUrl: "konforma.vercel.app",
    url: "https://konforma.vercel.app",
    tags: ["Application web", "RGPD et accessibilité", "Rapport PDF"],
    year: "2026",
  },
  {
    slug: "brigade-nocturne",
    title: "Brigade Nocturne",
    client: "Projet perso · Jeu d'enquête",
    description:
      "Un jeu d'enquêtes criminelles qui se joue dans le navigateur : une saison où chaque épisode est une affaire complète à résoudre, gratuitement et sans compte.",
    highlights: [
      "Lieux à fouiller, suspects à confronter, carnet et mur d'enquête",
      "Décors animés et ambiance sonore : pluie, éclairs, réverbères",
      "Se joue sur téléphone, tablette et ordinateur, et s'installe comme une application",
    ],
    image: "/projects/brigade-nocturne.webp",
    displayUrl: "brigade-nocturne.vercel.app",
    url: "https://brigade-nocturne.vercel.app",
    tags: ["Jeu web", "JavaScript", "Installable"],
    year: "2026",
  },
  {
    slug: "amever",
    title: "AMEver Mieux-être",
    client: "Phytothérapeute · Saint-Rémy (71)",
    description:
      "Une phytothérapeute près de Chalon-sur-Saône qui avait besoin d'un site doux, à son image, pour présenter ses soins et recevoir des demandes de rendez-vous.",
    highlights: [
      "Univers d'herbier dessiné, aux couleurs de sa marque",
      "Prestations, tarifs et questions fréquentes clairs, avec formulaire de contact",
      "Référencement local soigné : contenu lisible par les moteurs et données structurées",
    ],
    image: "/projects/amever.webp",
    displayUrl: "amever-mieux-etre.com",
    url: "https://www.amever-mieux-etre.com",
    tags: ["Site vitrine", "SEO local", "Animations"],
    year: "2026",
  },
  {
    slug: "anthofit",
    title: "Anthofit Coaching",
    client: "Coach sportif et nutrition",
    description:
      "Un coach sportif et nutritionnel qui voulait une vitrine haut de gamme pour présenter ses programmes et recevoir des demandes de coaching.",
    highlights: [
      "Site en quatre langues, chargées seulement quand on les choisit",
      "Programmes, tarifs, ebooks et podcast réunis sur une seule page",
      "Bilan initial et formulaire de contact qui arrivent directement chez le coach",
    ],
    image: "/projects/anthofit.webp",
    displayUrl: "anthofitcoaching.eu",
    url: "https://www.anthofitcoaching.eu",
    tags: ["Site vitrine", "Multilingue", "Responsive"],
    year: "2026",
  },
  {
    slug: "claude-catalogue",
    title: "Claude Catalogue",
    client: "Projet perso · Tableau de bord",
    description:
      "Le tableau de bord des agents automatiques, skills et sites Claude que j'utilise au quotidien, pour Krylos comme pour mes études, tenu à jour chaque nuit par un agent.",
    highlights: [
      "Agents, skills et sites classés par rubrique, avec filtres",
      "Graphiques : répartition, outils les plus utilisés, journée type des agents",
      "Mis à jour automatiquement chaque nuit, sans intervention",
    ],
    image: "/projects/claude-catalogue.webp",
    displayUrl: "claude-catalogue.vercel.app",
    url: "https://claude-catalogue.vercel.app",
    tags: ["Tableau de bord", "Agents IA", "Automatisation"],
    year: "2026",
  },
];
