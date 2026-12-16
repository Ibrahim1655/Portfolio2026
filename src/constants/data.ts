export const HERO_DATA = {
  name: "Ibrahim Drame",
  role: "Développeur Web",
  subRole: "Futur développeur full-stack",
  description:
    "Passionné par le développement web et la création d'expériences digitales innovantes.",
  availability: {
    internship: {
      duration: "8 semaines",
      period: "Avril - Septembre 2026",
      label: "À la recherche d'un stage",
    },
    alternance: {
      start: "Septembre 2026",
      label: "À la recherche d'une alternance",
    },
  },
  socials: {
    email: "ibrahimdrame165@gmail.com",
    cv: "/img/CV_STAGE_MMI.pdf",
    github: "https://github.com/Ibrahim1655",
    linkedin: "https://www.linkedin.com/in/ibrahimdrame16/",
  },
};

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

export const SKILLS_DATA = [
  { name: "HTML", icon: `${DEVICON}/html5/html5-original.svg` },
  { name: "CSS", icon: `${DEVICON}/css3/css3-original.svg` },
  { name: "Tailwind", icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  { name: "Bootstrap", icon: `${DEVICON}/bootstrap/bootstrap-original.svg` },
  { name: "TypeScript", icon: `${DEVICON}/typescript/typescript-original.svg` },
  { name: "React", icon: `${DEVICON}/react/react-original.svg` },
  { name: "Angular", icon: `${DEVICON}/angularjs/angularjs-original.svg` },
  { name: "PHP", icon: `${DEVICON}/php/php-original.svg` },
  { name: "Symfony", icon: `${DEVICON}/symfony/symfony-original.svg` },
  { name: "SQL", icon: `${DEVICON}/mysql/mysql-original.svg` },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  context: string;
  difficulties: string;
  techs: string[];
  date: string;
  link: string;
  image: string;
  /** Images/screens à afficher sur la page détail du projet (en plus de l'image principale) */
  screens?: string[];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS_DATA.find((p) => p.id === slug);
}

export const PROJECTS_DATA: Project[] = [
  {
    id: "suivi-candidatures",
    title: "Suivi de candidatures",
    description:
      "Application Next.js pour suivre mes candidatures de stage et d'alternance dans un tableau en colonnes (À postuler, Postulé, Entretien, Offre, Refusé), avec recherche, filtres et statistiques.",
    context:
      "Projet personnel réalisé pendant ma recherche de stage et d'alternance 2027, dans la continuité des TP Next.js du BUT. L'application est construite avec l'App Router en JavaScript et stylée avec Tailwind CSS : les pages sont des composants serveur qui récupèrent les données via une API REST simulée (Route Handlers GET, POST, PATCH, DELETE sur un fichier JSON), et seules les parties interactives sont des composants client (tableau filtrable, formulaire d'ajout et de modification, boutons pour faire avancer une candidature). On y retrouve une fiche détaillée par candidature (route dynamique, fil d'Ariane, titre d'onglet dynamique), des états de chargement et d'erreur, une page « introuvable » et un accueil avec indicateurs (taux d'entretien, offres reçues). L'API simulée est pensée pour être remplacée par une API Spring Boot en gardant le même contrat JSON.",
    difficulties:
      "Aller plus loin que les TP en écrivant des données et pas seulement en les lisant : routes POST, PATCH et DELETE avec les bons codes de statut (201, 400, 404, 204) et une validation côté serveur. Bien répartir le travail entre composants serveur et composants client, puis rafraîchir les données après une modification avec router.refresh(). Réutiliser un même formulaire contrôlé pour la création et la modification, avec l'affichage des erreurs renvoyées par l'API. Combiner recherche et filtre sans dupliquer l'état React.",
    techs: ["Next.js", "React", "JavaScript", "Tailwind CSS", "API REST"],
    date: "Décembre 2026",
    link: "",
    image: "/img/suivi_candidatures_tableau.png",
    screens: [
      "/img/suivi_candidatures_accueil.png",
      "/img/suivi_candidatures_fiche.png",
    ],
  },
  {
    id: "oasis-garden-meaux",
    title: "Oasis Garden Meaux",
    description:
      "Site de réservation de créneaux piscine pour l'été, avec paiement en ligne via Stripe et confirmation par e-mail via Resend.",
    context:
      "Projet réalisé pour Oasis Garden Meaux, un espace piscine proposant des réservations de créneaux durant la saison estivale. Le site permet aux clients de consulter les disponibilités, choisir un créneau et régler en ligne. Le paiement est géré par Stripe (création de session de paiement, webhooks pour confirmer la réservation) et un e-mail de confirmation est automatiquement envoyé via Resend après chaque transaction réussie.",
    difficulties:
      "Mettre en place un flux de paiement fiable avec Stripe : création de session, gestion des webhooks pour ne confirmer la réservation qu'après paiement effectif, et gestion des cas d'échec ou d'annulation. Intégrer Resend pour l'envoi automatique d'e-mails transactionnels (confirmation, rappel). Gérer la disponibilité des créneaux en temps réel pour éviter les doubles réservations.",
    techs: ["Next.js", "TypeScript", "Stripe", "Resend", "Tailwind CSS"],
    date: "Été 2026",
    link: "https://www.oasisgardenmeaux.com/",
    image: "/img/oasis_garden.png",
  },
  {
    id: "stage-qzic",
    title: "Stage — LeadingFrog (Qzic.me)",
    description:
      "Stage de 8 semaines chez Leading Frog : alimentation et développement du back-office statistique de l'application mobile de quiz musical Qzic.me.",
    context:
      "Stage réalisé chez Leading Frog, startup éditrice de Qzic.me, une application mobile de quiz musical liée à des événements. Ma mission portait sur le back-office statistique : chaque page suit le même flux — récupération des données via des endpoints PHP, traitement et agrégation côté serveur, puis transmission au front via attributs data-* pour affichage avec Chart.js. L'objectif était de donner a l'équipe une vision claire des performances de leurs quiz (participation, scores, évolutions) au travers de graphiques et de tableaux de bord.",
    difficulties:
      "Comprendre et s'approprier une base de code existante en PHP sans documentation exhaustive. Concevoir des graphiques Chart.js lisibles et pertinents (choix des types de graphiques, échelles, couleurs, légendes). Gérer la transmission des données serveur vers le front via des attributs data-* de manière fiable et maintenable. S'intégrer dans un flux de développement professionnel avec contraintes de délais et de qualité.",
    techs: ["PHP", "Chart.js", "Bootstrap 5"],
    date: "Été 2026",
    link: "",
    image: "/img/qzic_backoffice_1.png",
    screens: ["/img/qzic_backoffice_2.png"],
  },
  {
    id: "dataviz-logement-social",
    title: "DataViz Logement Social",
    description:
      "SAÉ 401 (BUT MMI) : tableau de bord pour analyser le logement social en France (INSEE, RPLS) sur 100 départements et trois années (2021–2023). Application non hébergée : aperçu via les captures d'écran ci-dessous.",
    context:
      "Projet universitaire (SAÉ 401, BUT MMI) : un tableau de bord destiné aux décideurs publics pour analyser et visualiser les données du logement social en France, issues de l'INSEE et du RPLS, couvrant les 100 départements sur la période 2021–2023. L'objectif était de permettre à des profils non techniques de tirer des constats concrets sur l'état du logement social par région et par département, grâce à des visualisations claires et comparables (indicateurs clés, démographie, logement, évolutions). Côté front : React 19, Vite, Tailwind CSS 4, Chart.js, TanStack Query, React Router et Axios. Côté back : Symfony exposant une API REST pour les données.",
    difficulties:
      "Structurer et agréger des jeux de données territoriaux volumineux tout en gardant des temps de réponse acceptables, avec mise en cache et requêtes côté client (TanStack Query). Concevoir des graphiques Chart.js lisibles (échelles, légendes, couleurs) pour des non-spécialistes. Gérer le filtrage par année de référence et la navigation (accueil, régions, départements, comparateur) avec React Router. Coordonner le contrat API entre Symfony et le front (Axios, gestion des erreurs). Assurer une interface cohérente en dark mode et un export visuel (PNG) pour certaines vues.",
    techs: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Chart.js",
      "TanStack Query",
      "React Router",
      "Axios",
      "Symfony",
      "API REST",
    ],
    date: "Mars 2026",
    link: "",
    image: "/img/dataviz_logement_tableau.png",
    screens: [
      "/img/dataviz_logement_regions.png",
      "/img/dataviz_logement_departement.png",
      "/img/dataviz_logement_evolution.png",
    ],
  },
  {
    id: "webdocumentaire",
    title: "Webdocumentaire - Les portiers de demain",
    description:
      "Réalisation d'un webdocumentaire sur un stage de perfectionnement de gardien de but, mêlant texte, photo, audio, vidéo et habillage graphique.",
    context:
      "Projet réalisé par groupes de 3 ou 4 dans le cadre d'un cours de journalisme multimédia. La consigne était d'élaborer un webdocumentaire sur un événement, un spectacle, un lieu, une personne, une association ou un métier de notre choix. Nous avons choisi de documenter un stage de perfectionnement de gardien de but, en suivant des gardiens venus de toute la France pour repousser leurs limites. Le projet nécessitait de réaliser des interviews, capturer des moments forts en vidéo et en photo, créer une narration immersive et développer une interface web permettant de naviguer à travers cette histoire. L'objectif était de montrer une compréhension et une maîtrise des codes journalistiques et documentaires tout en créant une expérience utilisateur engageante.",
    difficulties:
      "Intégrer harmonieusement différents médias (texte, photo, audio, vidéo) dans une expérience narrative cohérente et fluide, en créant une progression logique de l'histoire. Respecter les codes journalistiques et documentaires (objectivité, structure narrative, éthique) tout en créant une interface web moderne et immersive. Gérer le montage vidéo et audio pour créer des séquences impactantes. Optimiser les performances du site avec de nombreux médias lourds (vidéos, images haute résolution) tout en maintenant une expérience de navigation fluide. Créer une navigation intuitive permettant aux utilisateurs de suivre le récit de manière non-linéaire tout en conservant la cohérence narrative.",
    techs: ["Tailwind CSS", "JavaScript", "HTML", "CSS", "Webdocumentaire"],
    date: "Novembre 2025",
    link: "https://portierdedemain.netlify.app/",
    image: "/img/webdoc.png",
  },
];

export const ABOUT_DATA = {
  tagline: "Un développeur passionné par le web et la tech.",
  paragraph:
    "Futur développeur full-stack en formation MMI, je conçois et développe des applications web complètes. J'apprends React, Angular, PHP, TypeScript et Tailwind, et je reste curieux d'explorer de nouvelles technologies.",
  cta: "En savoir plus",
};

export const CONTACT_DATA = {
  title: "Contact",
  description:
    "Vous avez un projet en tête ? N'hésitez pas à me contacter pour discuter de vos idées.",
  form: {
    nameLabel: "Nom",
    emailLabel: "Email",
    subjectLabel: "Sujet",
    messageLabel: "Message",
    buttonText: "Envoyer le message",
  },
};
