import type { Dictionary } from "./en"

const fr: Dictionary = {
  meta: {
    title: "Kenneth DAKO | Développeur full-stack & UI/UX",
    description:
      "Kenneth DAKO, développeur full-stack et designer UI/UX à Cotonou. Découvrez ses projets web, de la maquette Figma au déploiement avec Next.js.",
    imageAlt: "Kenneth DAKO | Développeur full-stack & UI/UX",
  },
  nav: {
    label: "Principale",
    top: "Accueil",
    about: "À propos",
    stack: "Stack",
    work: "Projets",
    contact: "Contact",
    cta: "Discutons",
    backToTop: "retour en haut",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    menuTitle: "Navigation",
    menuDescription: "Accédez à une section du portfolio.",
    language: "Langue",
  },
  placeholder: {
    step: "étape",
  },
  hero: {
    greeting: "Bonjour, je suis",
    roles: ["Développeur full-stack", "Designer UI/UX", "Développeur React & Next.js", "Étudiant à EPITECH Bénin"],
    tagline: "Je conçois des sites et applications web à Cotonou, de la maquette Figma à la mise en ligne.",
    taglineHighlight: "sites et applications web",
    ctaPrimary: "Voir mes projets",
    ctaSecondary: "Me contacter",
    available: "Cotonou, Bénin · Freelance",
    scroll: "Défiler",
    stack: "Stack quotidienne",
    stats: { years: "Années à EPITECH", projects: "Projets présentés" },
    terminal: { comment: "// qui suis-je ?", loves: ["les interfaces", "les API", "la cybersécurité"] },
  },
  about: {
    eyebrow: "À propos",
    title: "De la maquette à la mise en ligne",
    intro:
      "Étudiant en troisième année à EPITECH Bénin, je travaille aussi en freelance à Cotonou et à distance. Chez ESPOIR TECH, j’ai développé en équipe des interfaces JavaScript et des API REST.",
    statement:
      "Je dessine les *interfaces* sur Figma, développe les *applications* avec React et Next.js et veille à la *sécurité* du code.",
    journey: "Parcours",
    milestones: [
      {
        year: 2024,
        title: "Du bac D à EPITECH",
        description: "Après mon bac D au Collège Catholique Père Aupiais, je commence un Bachelor en technologie de l’information à EPITECH Bénin.",
      },
      {
        year: 2025,
        title: "Stage chez ESPOIR TECH",
        description: "De juillet à octobre, je développe des interfaces JavaScript et des API REST avec Node.js au sein de l’équipe de Cotonou.",
      },
      {
        year: 2026,
        title: "Site du CPPA en freelance",
        description: "À partir de juillet, je conçois et développe le site du Cycle Préparatoire Père Aupiais, des premières maquettes aux pages de candidature.",
      },
    ],
    tabs: { story: "Histoire", values: "Valeurs", beyond: "Langues" },
    values: [
      {
        title: "Design responsive",
        description: "Je prototype sur Figma et adapte les interfaces aux écrans mobiles et de bureau.",
      },
      {
        title: "Code modulaire",
        description: "Je découpe les fonctionnalités et utilise Git pour travailler avec les autres développeurs.",
      },
      {
        title: "Sécurité",
        description: "Je m’intéresse à la cybersécurité et à la fiabilité des applications web.",
      },
    ],
    beyond: {
      text: "Le français est ma langue maternelle. Je parle aussi anglais et j’ai obtenu 850 points au TOEIC.",
      interests: ["Français", "Anglais B2", "TOEIC 850"],
    },
  },
  stack: {
    eyebrow: "Stack",
    title: "Mes outils au quotidien",
    intro: "Les outils que j’utilise pour prototyper, développer et déployer mes projets.",
    all: "Tout",
    tools: "outils",
    categoriesLabel: "catégories",
    categories: {
      frontend: "Frontend",
      styling: "Style & Design",
      data: "Données",
      tooling: "Outils & sécurité",
      backend: "Backend",
      mobile: "Mobile",
    },
    levels: ["À préciser", "Notions", "À l’aise", "Avancé", "Expert"],
    proficiency: "Maîtrise :",
    sphereHint: "Bougez le curseur pour piloter la sphère.",
  },
  work: {
    eyebrow: "Projets",
    title: "Projets sélectionnés",
    intro: "Des sites, applications et plateformes à explorer, dont Azan Event et le site du Cycle Préparatoire Père Aupiais.",
    viewProject: "Voir le projet",
    live: "Voir le site",
    code: "Code source",
    close: "Fermer",
    role: "Rôle",
    year: "Année",
    stack: "Stack",
    highlights: "Points forts",
    dragHint: "Glissez pour explorer",
    previous: "Projet précédent",
    next: "Projet suivant",
    items: {
      heraus: {
        title: "HERAUS",
        category: "Site d’agence",
        summary: "Le site de HERAUS, agence de communication à Cotonou.",
        description: "Les entreprises et institutions peuvent y découvrir l’équipe, explorer ses services en stratégie de marque et en marketing digital, puis contacter l’agence.",
        role: "Contribution au site",
        highlights: ["Présentation des services", "Blog de l’agence", "Espace carrières"],
      },
      cppa: {
        title: "Cycle Préparatoire Père Aupiais",
        category: "Site scolaire",
        summary: "Le site du CPPA à Cotonou.",
        description: "De la maquette à la mise en ligne, j’ai réuni les actualités de l’école, les programmes et les candidatures sur un site responsive.",
        role: "Design et développement freelance",
        highlights: ["Actualités et annonces", "Pages de candidature", "Carte Google Maps"],
      },
      azan: {
        title: "Azan Event",
        category: "Billetterie en ligne",
        summary: "Une billetterie pour les événements à Cotonou et en Afrique de l’Ouest.",
        description: "Les organisateurs publient leurs événements. Le public peut acheter ses billets en ligne, identifier les organisateurs vérifiés et consulter les avis.",
        role: "Développement full-stack",
        highlights: ["Paiement intégré", "Organisateurs vérifiés", "Avis sur les événements"],
      },
      dashboard: {
        title: "Dashboard",
        category: "Application web",
        summary: "Un tableau de bord à composer avec ses propres widgets.",
        description: "Les widgets se déplacent et se redimensionnent. Des intégrations de services tiers et un éditeur visuel permettent de construire des workflows.",
        role: "Développement web",
        highlights: ["Widgets personnalisables", "Services tiers", "Éditeur visuel de workflows"],
      },
      prics: {
        title: "PRICS / SIC@",
        category: "Plateforme institutionnelle",
        summary: "Une plateforme livrée à Handicap International et à l’ANPE, déployée et prise en main par ses utilisateurs.",
        description:
          "Plateforme développée et déployée pour le projet PRICS de Handicap International et de l’ANPE Bénin, avec formation et guide utilisateur.",
        role: "Développement et déploiement",
        highlights: ["Membres PRICS formés en visioconférence", "Guide utilisateur remis", "52 comptes utilisateurs créés"],
      },
      volontariat: {
        title: "ANPE Volontariat",
        category: "Plateforme web",
        summary: "La plateforme de promotion du volontariat de l’ANPE : un site public et quatre espaces utilisateurs.",
        description:
          "Une plateforme innovante de promotion du volontariat. Une API Laravel sécurisée par sessions Sanctum alimente un frontend Next.js : contenu du site, missions, candidatures, contrats, présence, paie et évaluations.",
        role: "Développement fullstack et suivi de projet",
        highlights: [
          "API Laravel et frontend Next.js séparés",
          "Quatre espaces utilisateurs",
          "Missions, contrats, présence, paie et évaluations",
        ],
      },
      educ: {
        title: "Educ-Guinée",
        category: "Application mobile",
        summary: "Une application mobile de gestion de scolarité, pensée d’abord pour les parents.",
        description:
          "Une application mobile de gestion de scolarité pour l’écosystème Educ-Guinée. Tout se joue dans l’espace parent : notes, programme des jours à venir, travaux à faire et statistiques de classe, servis par des API globales par période.",
        role: "Conception des API et développement",
        highlights: [
          "Espace parent : notes, programme, travaux à faire",
          "API globales par période, dont les statistiques de classe",
          "Gestion de la photo de l’élève",
        ],
      },
      apiex: {
        title: "APIEx CRM Events",
        category: "Plateforme d’événements",
        summary: "Une plateforme d’événements branchée sur l’écosystème d’entreprise de l’APIEx.",
        description:
          "Une plateforme d’événements pour l’APIEx, interopérable avec la recherche d’entreprise de monentreprise.bj. La connexion passe par Keycloak, les comptes monentreprise.bj ouvrent l’accès et l’administration est réservée par rôle.",
        role: "Développement et intégration",
        highlights: ["SSO Keycloak", "Administration réservée par rôle", "Interopérabilité avec monentreprise.bj"],
      },
      portfolio: {
        title: "Ce portfolio",
        category: "Site personnel",
        summary: "Le site sur lequel vous êtes : un terrain de jeu pour le motion et le détail.",
        description:
          "Portfolio bilingue construit avec Next.js. Chaque section propose plusieurs variantes animées sur une palette noire, blanche et cyan.",
        role: "Personnalisation du portfolio",
        highlights: ["Routage bilingue", "Design system orienté motion", "Playground de variantes"],
      },
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Construisons quelque chose",
    titleAccent: "ensemble",
    intro: "Un projet, un poste ou simplement une idée ? Ma boîte mail est ouverte.",
    emailLabel: "Email",
    copy: "Copier l’email",
    copied: "Copié !",
    response: "Disponible en freelance, à Cotonou ou à distance.",
    socials: "Ailleurs",
    marquee: "Discutons",
    backToTop: "Retour en haut",
    credit: "Portfolio · Kenneth DAKO",
    form: {
      name: "Nom",
      email: "Email",
      topic: "De quoi s’agit-il ?",
      topics: ["Nouveau projet", "Offre d’emploi", "Collaboration", "Juste bonjour"],
      message: "Message",
      messagePlaceholder: "Parlez-moi de votre projet, du calendrier et des objectifs.",
      send: "Envoyer le message",
      sending: "Envoi",
      sentTitle: "Message envoyé",
      sentBody: "Merci ! Je reviens vers vous très vite.",
      simulated: "Mode développement : aucun service d’email n’est configuré, ce message n’a pas été envoyé.",
      another: "Envoyer un autre message",
      errors: {
        name: "Merci d’indiquer votre nom.",
        email: "Merci d’indiquer une adresse email valide.",
        message: "Dites-m’en un peu plus (10 caractères minimum).",
        notConfigured: "Le formulaire n’est pas encore connecté. Écrivez-moi directement par email.",
        failed: "Une erreur est survenue. Écrivez-moi directement par email.",
      },
    },
    chat: {
      title: "Discutons",
      greeting: "Bonjour, je suis Kenneth.",
      askName: "Comment vous appelez-vous ?",
      askEmail: "Enchanté, {name}. Où puis-je vous joindre ?",
      askMessage: "De quoi aimeriez-vous parler ?",
      review: "C’est noté. J’envoie ?",
      typing: "Kenneth est en train d’écrire",
      placeholder: "Votre réponse",
      next: "Répondre",
      send: "Envoyer",
      restart: "Recommencer",
    },
  },
  playground: {
    eyebrow: "Playground",
    switcherLabel: "Variantes",
    current: "Actif",
    open: "Ouvrir",
    index: {
      metaTitle: "Playground",
      title: "Playground design",
      intro:
        "Comparez en direct les directions de chaque partie du portfolio. La page d’accueil a tiré une combinaison au hasard lors de votre première visite ; chaque choix ici en remplace une partie.",
      sections: {
        headers: {
          name: "Headers",
          description: "Cinq modèles de navigation sur une page défilante.",
        },
        heroes: { name: "Heroes", description: "Cinq scènes d’ouverture, du spotlight au bento." },
        about: { name: "À propos", description: "Cinq façons de raconter l’histoire, surtout au défilement." },
        stack: { name: "Stack", description: "Cinq façons de montrer la boîte à outils, du bento à une sphère 3D." },
        work: { name: "Projets", description: "Cinq façons de présenter les projets, avec une vue détaillée commune." },
        contact: { name: "Contact", description: "Cinq façons d’engager la conversation, dont deux avec formulaire." },
      },
    },
    headers: {
      metaTitle: "Playground des headers",
      title: "Choisissez un header",
      intro:
        "Cinq directions pour le header du site. Choisissez-en un, puis faites défiler, survolez et redimensionnez la fenêtre pour sentir son comportement.",
      variants: {
        pill: {
          name: "Pilule en verre",
          description:
            "Pleine largeur en haut de page, se condense en pilule flottante en verre au défilement.",
        },
        island: {
          name: "Île dynamique",
          description:
            "Une capsule noire compacte qui affiche la section en cours. S’étend en navigation complète au survol ou au focus.",
        },
        corners: {
          name: "Coins",
          description:
            "Pas de barre. Logo et liens dans les coins, les lettres roulent au survol, et il se masque quand vous descendez.",
        },
        rail: {
          name: "Rail latéral",
          description:
            "Un index vertical à gauche avec les sections numérotées et une piste de progression de lecture.",
        },
        dock: {
          name: "Dock",
          description:
            "Un dock en bas de l’écran dont les icônes grossissent vers le curseur, avec des infobulles.",
        },
      },
    },
    heroes: {
      metaTitle: "Playground des heroes",
      title: "Choisissez un hero",
      intro:
        "Cinq scènes d’ouverture. Changez avec la barre en bas de l’écran, bougez le curseur et faites défiler.",
      variants: {
        spotlight: {
          name: "Spotlight",
          description:
            "Le nom se révèle lettre par lettre, le rôle tourne, et un projecteur cyan suit le curseur sur la grille.",
        },
        terminal: {
          name: "Terminal",
          description: "Un éditeur de code tape qui je suis, avec coloration syntaxique, à côté du titre.",
        },
        kinetic: {
          name: "Typo cinétique",
          description: "Des bandeaux géants de mon nom qui accélèrent et s’inversent avec le défilement.",
        },
        orbit: {
          name: "Orbite",
          description: "La stack gravite autour de l’intro en anneaux lents, avec des chiffres animés.",
        },
        bento: {
          name: "Bento",
          description: "Une grille bento de cartes inclinables : intro, disponibilité, stack et chiffres.",
        },
      },
    },
    about: {
      metaTitle: "Playground à propos",
      title: "Choisissez une section à propos",
      intro:
        "Cinq façons de raconter l’histoire. Faites défiler chacune : la plupart suivent votre position de défilement.",
      variants: {
        timeline: {
          name: "Frise",
          description:
            "Une ligne verticale qui se dessine au défilement, les étapes glissant d’un côté puis de l’autre.",
        },
        reveal: {
          name: "Révélation",
          description: "Une phrase épinglée. Chaque mot s’allume au défilement et les mots clés passent en cyan.",
        },
        horizontal: {
          name: "Parcours horizontal",
          description: "Défiler vers le bas fait avancer l’histoire latéralement, de chapitre en chapitre.",
        },
        split: {
          name: "Année épinglée",
          description:
            "Un compteur d’année épinglé roule jusqu’à chaque étape quand son chapitre passe au centre.",
        },
        chapters: {
          name: "Chapitres",
          description: "Une carte portrait inclinable à côté d’onglets animés : histoire, valeurs et vie hors code.",
        },
      },
    },
    stack: {
      metaTitle: "Playground stack",
      title: "Choisissez une section stack",
      intro: "Cinq façons de montrer la boîte à outils. Survolez, filtrez et bougez le curseur sur chacune.",
      variants: {
        bento: {
          name: "Bento",
          description: "Une carte par catégorie dans une grille bento alternée, avec un reflet au survol.",
        },
        filter: {
          name: "Grille filtrable",
          description: "Des pastilles de catégorie filtrent une grille de tuiles qui se réorganise en douceur.",
        },
        marquee: {
          name: "Mur défilant",
          description: "Trois rangées de logos qui défilent en sens opposés ; le survol met une rangée en pause.",
        },
        sphere: {
          name: "Sphère",
          description: "Un globe 3D de logos qui tourne seul et s’oriente vers votre curseur.",
        },
        list: {
          name: "Maîtrise",
          description: "Une liste éditoriale par catégorie, avec des barres de niveau qui se remplissent à l’apparition.",
        },
      },
    },
    work: {
      metaTitle: "Playground projets",
      title: "Choisissez une section projets",
      intro: "Cinq façons de présenter les projets. Ouvrez-en quelques-uns : tous mènent à la même vue détaillée.",
      variants: {
        grid: {
          name: "Grille morphing",
          description: "Une grille mise en avant où la carte cliquée se transforme en vue détaillée.",
        },
        stack: {
          name: "Pile de cartes",
          description: "Des cartes pleine largeur s’épinglent et s’empilent au défilement, la précédente rétrécissant derrière.",
        },
        list: {
          name: "Index au survol",
          description: "Une liste éditoriale ; un aperçu suit le curseur et glisse d’un projet à l’autre.",
        },
        carousel: {
          name: "Carrousel",
          description: "Une piste de grandes cartes à faire glisser, avec flèches, aimantation et progression.",
        },
        showcase: {
          name: "Vitrine",
          description: "Une mise en avant qui avance seule avec un minuteur par projet ; survolez pour mettre en pause.",
        },
      },
    },
    contact: {
      metaTitle: "Playground contact",
      title: "Choisissez une section contact",
      intro: "Cinq façons d’engager la conversation. Deux d’entre elles incluent un formulaire fonctionnel.",
      variants: {
        cta: {
          name: "Grand appel",
          description: "Un titre surdimensionné, un lien email magnétique copiable en un clic et les réseaux.",
        },
        form: {
          name: "Formulaire",
          description: "Une mise en page en deux colonnes avec formulaire validé, sujets en pastilles et envoi animé.",
        },
        chat: {
          name: "Chat",
          description: "Un formulaire conversationnel : les questions arrivent une à une avec un indicateur de saisie.",
        },
        marquee: {
          name: "Pied de page défilant",
          description: "Un appel à l’action géant qui défile et sert aussi de pied de page.",
        },
        card: {
          name: "Carte lumineuse",
          description: "Une carte centrée dont la bordure s’illumine sous le curseur, avec les moyens de contact.",
        },
      },
    },
  },
}

export default fr
