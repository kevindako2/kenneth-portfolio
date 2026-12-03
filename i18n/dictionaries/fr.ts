import type { Dictionary } from "./en"

const fr: Dictionary = {
  meta: {
    title: "Anderson Fachina | Fullstack Tech Lead",
    description:
      "Anderson Fachina, Fullstack Tech Lead et chef de projet IT au Bénin. Symfony, API Platform, React et Next.js : des plateformes web et mobiles pour des institutions publiques et privées.",
    imageAlt: "Anderson Fachina, Fullstack Tech Lead : des plateformes qui tiennent en production.",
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
    roles: [
      "Fullstack Tech Lead",
      "Chef de projet IT",
      "Spécialiste Symfony & API Platform",
      "Développeur React & Next.js",
    ],
    tagline: "Je transforme des besoins institutionnels complexes en plateformes qui tiennent en production.",
    taglineHighlight: "plateformes qui tiennent en production",
    ctaPrimary: "Voir mes projets",
    ctaSecondary: "Me contacter",
    available: "Basé au Bénin",
    scroll: "Défiler",
    stack: "Stack quotidienne",
    stats: { years: "Années d’expérience", projects: "Plateformes et projets" },
    terminal: { comment: "// qui suis-je ?", loves: ["l’architecture propre", "les API solides", "mener une équipe"] },
  },
  about: {
    eyebrow: "À propos",
    title: "Du cadrage à la mise en ligne",
    intro:
      "Je suis Fullstack Tech Lead et chef de projet IT au Bénin. Je conçois des plateformes web et mobiles pour des institutions publiques et privées, et je mène l’équipe qui les construit.",
    statement:
      "Je transforme des *besoins* institutionnels complexes en plateformes *solides* : bien architecturées, bien *livrées*, et portées par une équipe qui *progresse*.",
    journey: "Parcours",
    milestones: [
      {
        year: 2021,
        title: "Premier stage : web design",
        description: "Web designer et graphiste chez GSmiles Agri à Lomé : interfaces de sites web et supports de communication.",
      },
      {
        year: 2022,
        title: "Laravel puis Symfony",
        description: "Stages chez Youpilab (Laravel) puis MTC Services (Symfony) : mes premiers vrais systèmes de gestion.",
      },
      {
        year: 2023,
        title: "Développeur indépendant",
        description: "Applications de gestion pour CANAL +, le Ministère du Travail et un centre de formation, et quatre sites vitrines.",
      },
      {
        year: 2024,
        title: "Fullstack chez EPT",
        description: "J’intègre Espoir Plus Technologie : analyse fonctionnelle, planification technique et plateformes web pour des institutions.",
      },
      {
        year: 2026,
        title: "Tech Lead et chef de projet",
        description: "Je dirige l’équipe technique, pilote un portefeuille de projets et prépare mon mémoire de Master sur la blockchain.",
      },
    ],
    tabs: { story: "Histoire", values: "Valeurs", beyond: "Hors code" },
    values: [
      {
        title: "Architecture propre",
        description: "Providers, processors, DTO et modules aux frontières claires : un code qu’une équipe peut faire vivre.",
      },
      {
        title: "Livrer et transmettre",
        description: "Revues de code, formations internes et reporting clair : un bon projet se transmet à l’équipe et au client.",
      },
      {
        title: "Sécurité et rigueur",
        description: "JWT, OAuth2, Keycloak, rôles et validation : l’accès se verrouille dès la conception.",
      },
    ],
    beyond: {
      text: "Loin du clavier, je dessine, je cours et je joue : volley-ball, course de vitesse, jeux de stratégie. Et je garde un œil sur l’actualité numérique.",
      interests: ["Volley-ball", "Dessin", "Course de vitesse", "Jeux de stratégie"],
    },
  },
  stack: {
    eyebrow: "Stack",
    title: "Mes outils au quotidien",
    intro: "Les technologies derrière mon travail, de l’API Symfony à l’interface React.",
    all: "Tout",
    tools: "outils",
    categoriesLabel: "catégories",
    categories: {
      frontend: "Frontend",
      styling: "Style & Design",
      data: "Données",
      tooling: "Outils & sécurité",
      backend: "Backend",
      mobile: "Mobile & Web3",
    },
    levels: ["En apprentissage", "Notions", "À l’aise", "Avancé", "Expert"],
    proficiency: "Maîtrise :",
    sphereHint: "Bougez le curseur pour piloter la sphère.",
  },
  work: {
    eyebrow: "Projets",
    title: "Projets sélectionnés",
    intro: "Une sélection de plateformes que j’ai conçues, développées et déployées pour des institutions au Bénin et en Guinée.",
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
      prics: {
        title: "PRICS / SIC@",
        category: "Plateforme institutionnelle",
        summary: "Une plateforme livrée à Handicap International et à l’ANPE, déployée et prise en main par ses utilisateurs.",
        description:
          "Une plateforme développée et déployée pour le projet PRICS (Handicap International et ANPE Bénin). J’ai assuré le développement, la mise en ligne, la formation des membres du projet et la remise d’un guide utilisateur.",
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
      sites: {
        title: "Sites institutionnels",
        category: "Plateformes web",
        summary: "Six plateformes en production : Loterie Bénin, SGDS, ANAN, ANAT, CHIC et ARE.",
        description:
          "Analyse fonctionnelle, développement et mise en ligne de plateformes web pour la Loterie Bénin (loteriebenin.bj), SGDS SA (sgds.bj), l’Agence Nationale de l’Alimentation et de la Nutrition (anan.bj), l’Agence Nationale de l’Aménagement des Territoires (anat.bj) et le centre hospitalier CHIC (chichopital.bj), sur la stack EPT : Symfony, Laravel, React et Node.js selon les projets. S’y ajoute la refonte du site de l’Autorité de Régulation de l’Électricité (are.bj).",
        role: "Développeur fullstack chez EPT",
        highlights: ["Six plateformes en production", "Analyse, développement et mise en ligne", "Institutions publiques et privées"],
      },
      diplomes: {
        title: "Diplômes sur blockchain",
        category: "Mémoire de Master",
        summary: "Un système de gestion et de certification des diplômes que personne ne peut falsifier.",
        description:
          "Mon mémoire de Master (S.I.L., ESTAG) : une plateforme de délivrance et de vérification de diplômes. Les empreintes SHA-256 et les signatures numériques sont ancrées par des smart contracts Solidity sur Ethereum, avec vérification par QR code et conformité RGPD.",
        role: "Conception et développement",
        highlights: [
          "Smart contracts Solidity sur Ethereum",
          "Vérification publique par QR code",
          "Quatre profils : Admin, Université, Étudiant, Vérificateur",
        ],
      },
      portfolio: {
        title: "Ce portfolio",
        category: "Site personnel",
        summary: "Le site sur lequel vous êtes : un terrain de jeu pour le motion et le détail.",
        description:
          "Conçu et développé de zéro avec Next.js, avec un design system noir, blanc et cyan, un routage FR/EN et chaque section prototypée en plusieurs variantes avant publication.",
        role: "Design et développement",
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
    response: "Je réponds en général sous 24 heures.",
    socials: "Ailleurs",
    marquee: "Discutons",
    backToTop: "Retour en haut",
    credit: "Conçu et développé par Anderson Fachina",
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
      greeting: "Bonjour, je suis Anderson.",
      askName: "Comment vous appelez-vous ?",
      askEmail: "Enchanté, {name}. Où puis-je vous joindre ?",
      askMessage: "De quoi aimeriez-vous parler ?",
      review: "C’est noté. J’envoie ?",
      typing: "Anderson est en train d’écrire",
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
