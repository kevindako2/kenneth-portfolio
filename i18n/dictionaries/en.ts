const en = {
  meta: {
    title: "Anderson Fachina | Fullstack Tech Lead",
    description:
      "Anderson Fachina, Fullstack Tech Lead and IT project manager in Benin. Symfony, API Platform, React and Next.js: web and mobile platforms for public and private institutions.",
    imageAlt: "Anderson Fachina, Fullstack Tech Lead: platforms that hold up in production.",
  },
  nav: {
    label: "Main",
    top: "Home",
    about: "About",
    stack: "Stack",
    work: "Work",
    contact: "Contact",
    cta: "Let's talk",
    backToTop: "back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Navigation",
    menuDescription: "Jump to a section of the portfolio.",
    language: "Language",
  },
  placeholder: {
    step: "step",
  },
  hero: {
    greeting: "Hi, I'm",
    roles: ["Fullstack Tech Lead", "IT project manager", "Symfony & API Platform specialist", "React & Next.js developer"],
    tagline: "I turn complex institutional needs into platforms that hold up in production.",
    taglineHighlight: "platforms that hold up in production",
    ctaPrimary: "View my work",
    ctaSecondary: "Get in touch",
    available: "Based in Benin",
    scroll: "Scroll",
    stack: "Daily stack",
    stats: { years: "Years of experience", projects: "Platforms and projects" },
    terminal: { comment: "// who am I?", loves: ["clean architecture", "solid APIs", "leading a team"] },
  },
  about: {
    eyebrow: "About",
    title: "From scoping to go-live",
    intro:
      "I'm a Fullstack Tech Lead and IT project manager in Benin. I design web and mobile platforms for public and private institutions, and I lead the team that builds them.",
    // Words wrapped in *asterisks* are emphasized in cyan.
    statement:
      "I turn complex institutional *needs* into *solid* platforms: well architected, well *delivered*, and carried by a team that keeps *growing*.",
    journey: "Journey",
    milestones: [
      {
        year: 2021,
        title: "First internship: web design",
        description: "Web designer and graphic designer at GSmiles Agri in Lomé: website interfaces and communication visuals.",
      },
      {
        year: 2022,
        title: "Laravel, then Symfony",
        description: "Internships at Youpilab (Laravel) and MTC Services (Symfony): my first real management systems.",
      },
      {
        year: 2023,
        title: "Independent developer",
        description: "Management apps for CANAL +, the Ministry of Labour and a training centre, plus four showcase websites.",
      },
      {
        year: 2024,
        title: "Fullstack at EPT",
        description: "I join Espoir Plus Technologie: functional analysis, technical planning and web platforms for institutions.",
      },
      {
        year: 2026,
        title: "Tech Lead and project manager",
        description: "I lead the technical team, run a portfolio of projects and write my Master's thesis on blockchain.",
      },
    ],
    tabs: { story: "Story", values: "Values", beyond: "Beyond code" },
    values: [
      {
        title: "Clean architecture",
        description: "Providers, processors, DTOs and modules with clear boundaries: code a team can keep alive.",
      },
      {
        title: "Deliver and pass on",
        description: "Code reviews, internal training and clear reporting: a good project is handed over to the team and the client.",
      },
      {
        title: "Security and rigour",
        description: "JWT, OAuth2, Keycloak, roles and validation: access is locked down from the design phase.",
      },
    ],
    beyond: {
      text: "Away from the keyboard I draw, run and play: volleyball, sprinting, strategy games. And I keep an eye on digital news.",
      interests: ["Volleyball", "Drawing", "Sprinting", "Strategy games"],
    },
  },
  stack: {
    eyebrow: "Stack",
    title: "Tools I build with",
    intro: "The technologies behind my daily work, from the Symfony API to the React interface.",
    all: "All",
    tools: "tools",
    categoriesLabel: "categories",
    categories: {
      frontend: "Frontend",
      styling: "Styling & Design",
      data: "Data",
      tooling: "Tools & security",
      backend: "Backend",
      mobile: "Mobile & Web3",
    },
    levels: ["Learning", "Familiar", "Comfortable", "Advanced", "Expert"],
    // Prefix for level meters, punctuation included.
    proficiency: "Proficiency:",
    sphereHint: "Move your cursor to steer the sphere.",
  },
  work: {
    eyebrow: "Work",
    title: "Selected projects",
    intro: "A selection of platforms I designed, built and deployed for institutions in Benin and Guinea.",
    viewProject: "View project",
    live: "Visit site",
    code: "Source code",
    close: "Close",
    role: "Role",
    year: "Year",
    stack: "Stack",
    highlights: "Highlights",
    dragHint: "Drag to explore",
    previous: "Previous project",
    next: "Next project",
    items: {
      prics: {
        title: "PRICS / SIC@",
        category: "Institutional platform",
        summary: "A platform delivered to Handicap International and ANPE, deployed and taken over by its users.",
        description:
          "A platform built and deployed for the PRICS project (Handicap International and ANPE Benin). I handled development, go-live, the training of project members and the delivery of a user guide.",
        role: "Development and deployment",
        highlights: ["PRICS members trained by video call", "User guide delivered", "52 user accounts created"],
      },
      volontariat: {
        title: "ANPE Volunteering",
        category: "Web platform",
        summary: "ANPE's volunteering promotion platform: a public website and four user spaces.",
        description:
          "An innovative platform that promotes volunteering. A Laravel API secured with Sanctum sessions feeds a Next.js frontend: website content, missions, applications, contracts, attendance, pay and evaluations.",
        role: "Fullstack development and project follow-up",
        highlights: [
          "Separate Laravel API and Next.js frontend",
          "Four user spaces",
          "Missions, contracts, attendance, pay and evaluations",
        ],
      },
      educ: {
        title: "Educ-Guinée",
        category: "Mobile app",
        summary: "A school-management mobile app, designed parent-first.",
        description:
          "A mobile school-management app for the Educ-Guinée ecosystem. Everything happens in the parent space: grades, the upcoming schedule, homework and class statistics, served by global per-period APIs.",
        role: "API design and development",
        highlights: [
          "Parent space: grades, schedule, homework",
          "Global per-period APIs, including class statistics",
          "Student photo management",
        ],
      },
      apiex: {
        title: "APIEx CRM Events",
        category: "Events platform",
        summary: "An events platform plugged into APIEx's business ecosystem.",
        description:
          "An events platform for APIEx, interoperable with the company search of monentreprise.bj. Sign-in goes through Keycloak, monentreprise.bj accounts open the door and administration is restricted by role.",
        role: "Development and integration",
        highlights: ["Keycloak single sign-on", "Role-restricted administration", "Interoperability with monentreprise.bj"],
      },
      sites: {
        title: "Institutional websites",
        category: "Web platforms",
        summary: "Six platforms in production: Loterie Bénin, SGDS, ANAN, ANAT, CHIC and ARE.",
        description:
          "Functional analysis, development and go-live of web platforms for Loterie Bénin (loteriebenin.bj), SGDS SA (sgds.bj), the National Agency for Food and Nutrition (anan.bj), the National Land Planning Agency (anat.bj) and the CHIC hospital (chichopital.bj), on EPT's stack: Symfony, Laravel, React and Node.js depending on the project. Plus the redesign of the Electricity Regulatory Authority website (are.bj).",
        role: "Fullstack developer at EPT",
        highlights: ["Six platforms in production", "Analysis, development and go-live", "Public and private institutions"],
      },
      diplomes: {
        title: "Diplomas on blockchain",
        category: "Master's thesis",
        summary: "A diploma management and certification system nobody can forge.",
        description:
          "My Master's thesis (S.I.L., ESTAG): a platform to issue and verify diplomas. SHA-256 fingerprints and digital signatures are anchored by Solidity smart contracts on Ethereum, with QR code verification and GDPR compliance.",
        role: "Design and development",
        highlights: [
          "Solidity smart contracts on Ethereum",
          "Public QR code verification",
          "Four profiles: Admin, University, Student, Verifier",
        ],
      },
      portfolio: {
        title: "This portfolio",
        category: "Personal site",
        summary: "The site you are on: a playground for motion and detail.",
        description:
          "Designed and built from scratch on Next.js, with a black, white and cyan design system, EN/FR routing and every section prototyped in several variants before shipping.",
        role: "Design and development",
        highlights: ["Bilingual routing", "Motion design system", "Variant playground"],
      },
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something",
    titleAccent: "together",
    intro: "Have a project, a role or just an idea? My inbox is open.",
    emailLabel: "Email",
    copy: "Copy email",
    copied: "Copied!",
    response: "I usually reply within 24 hours.",
    socials: "Elsewhere",
    marquee: "Let's talk",
    backToTop: "Back to top",
    credit: "Designed and built by Anderson Fachina",
    form: {
      name: "Name",
      email: "Email",
      topic: "What's it about?",
      topics: ["New project", "Job opportunity", "Collaboration", "Just saying hi"],
      message: "Message",
      messagePlaceholder: "Tell me about your project, timeline and goals.",
      send: "Send message",
      sending: "Sending",
      sentTitle: "Message sent",
      sentBody: "Thanks! I'll get back to you soon.",
      simulated: "Development mode: no email service is configured, so this message was not delivered.",
      another: "Send another message",
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid email address.",
        message: "Tell me a bit more (10 characters minimum).",
        notConfigured: "The form isn't connected yet. Please email me directly.",
        failed: "Something went wrong. Please email me directly.",
      },
    },
    chat: {
      title: "Chat with me",
      greeting: "Hi, I'm Anderson.",
      askName: "What's your name?",
      askEmail: "Nice to meet you, {name}. Where can I reach you?",
      askMessage: "What would you like to talk about?",
      review: "Got it. Shall I send this?",
      typing: "Anderson is typing",
      placeholder: "Type your answer",
      next: "Reply",
      send: "Send",
      restart: "Start over",
    },
  },
  playground: {
    eyebrow: "Playground",
    switcherLabel: "Variants",
    current: "Live",
    open: "Open",
    index: {
      metaTitle: "Playground",
      title: "Design playground",
      intro:
        "Compare directions for each part of the portfolio, live. The home page drew a random combination for you on your first visit; every pick here replaces part of it.",
      sections: {
        headers: { name: "Headers", description: "Five navigation patterns over a scrollable page." },
        heroes: { name: "Heroes", description: "Five opening scenes, from spotlight to bento." },
        about: { name: "About", description: "Five ways to tell the story, mostly scroll-driven." },
        stack: { name: "Stack", description: "Five ways to show the toolbox, from bento to a 3D sphere." },
        work: { name: "Work", description: "Five ways to present projects, all opening a shared detail view." },
        contact: { name: "Contact", description: "Five ways to start a conversation, two with a working form." },
      },
    },
    headers: {
      metaTitle: "Header playground",
      title: "Pick a header",
      intro:
        "Five directions for the site header. Choose one, then scroll, hover and resize the window to feel how it behaves.",
      variants: {
        pill: {
          name: "Glass pill",
          description: "Full width at the top, condenses into a floating glass pill as you scroll.",
        },
        island: {
          name: "Dynamic island",
          description:
            "A compact black capsule showing the current section. Expands into the full navigation on hover or focus.",
        },
        corners: {
          name: "Corners",
          description:
            "No bar. Logo and links sit in the corners, letters roll on hover, and it hides while you scroll down.",
        },
        rail: {
          name: "Side rail",
          description: "A vertical index on the left with numbered sections and a reading progress track.",
        },
        dock: {
          name: "Dock",
          description: "A bottom dock whose icons magnify toward the cursor, with labelled tooltips.",
        },
      },
    },
    heroes: {
      metaTitle: "Hero playground",
      title: "Pick a hero",
      intro:
        "Five opening scenes. Switch with the bar at the bottom of the screen, move your cursor and scroll.",
      variants: {
        spotlight: {
          name: "Spotlight",
          description:
            "Letter-by-letter name reveal, rotating role, and a cyan spotlight that follows the cursor across the grid.",
        },
        terminal: {
          name: "Terminal",
          description: "A code editor types out who I am, syntax highlighted, beside the headline.",
        },
        kinetic: {
          name: "Kinetic type",
          description: "Giant name marquees that speed up and reverse with your scroll.",
        },
        orbit: {
          name: "Orbit",
          description: "The stack orbits the intro in slow rings, with counting stats below.",
        },
        bento: {
          name: "Bento",
          description: "A bento grid of tilting cards: intro, availability, stack and numbers.",
        },
      },
    },
    about: {
      metaTitle: "About playground",
      title: "Pick an about section",
      intro: "Five ways to tell the story. Scroll through each one: most are driven by your scroll position.",
      variants: {
        timeline: {
          name: "Timeline",
          description:
            "A vertical line that draws itself as you scroll, with milestones sliding in from alternating sides.",
        },
        reveal: {
          name: "Scroll reveal",
          description: "One pinned statement. Each word lights up as you scroll and key words turn cyan.",
        },
        horizontal: {
          name: "Horizontal journey",
          description: "Scrolling down moves the story sideways through chapter cards.",
        },
        split: {
          name: "Sticky year",
          description: "A pinned year counter rolls to each milestone as its chapter scrolls into focus.",
        },
        chapters: {
          name: "Chapters",
          description: "A tilting portrait card beside animated tabs: story, values and life beyond code.",
        },
      },
    },
    stack: {
      metaTitle: "Stack playground",
      title: "Pick a stack section",
      intro: "Five ways to show the toolbox. Hover, filter and move your cursor around each one.",
      variants: {
        bento: {
          name: "Bento",
          description: "One card per category in an alternating bento grid, with a light sweep on hover.",
        },
        filter: {
          name: "Filter grid",
          description: "Category pills filter a grid of tiles that reflow with layout animations.",
        },
        marquee: {
          name: "Marquee wall",
          description: "Three rows of logos drifting in opposite directions; hovering a row pauses it.",
        },
        sphere: {
          name: "Sphere",
          description: "A 3D globe of logos that rotates on its own and steers toward your cursor.",
        },
        list: {
          name: "Proficiency",
          description: "An editorial list grouped by category, with level bars that fill as they appear.",
        },
      },
    },
    work: {
      metaTitle: "Work playground",
      title: "Pick a work section",
      intro: "Five ways to present projects. Open a few: each one leads to the same detail view.",
      variants: {
        grid: {
          name: "Morphing grid",
          description: "A featured grid where the clicked card morphs into the detail view.",
        },
        stack: {
          name: "Card stack",
          description: "Full-width cards pin and pile up as you scroll, the previous one shrinking behind.",
        },
        list: {
          name: "Hover index",
          description: "An editorial list; a cover preview follows the cursor and slides between projects.",
        },
        carousel: {
          name: "Drag carousel",
          description: "A draggable track of large cards with arrows, snapping and a progress line.",
        },
        showcase: {
          name: "Showcase",
          description: "Auto-advancing spotlight with a progress timer per project; hover to pause.",
        },
      },
    },
    contact: {
      metaTitle: "Contact playground",
      title: "Pick a contact section",
      intro: "Five ways to start a conversation. Two of them include a working form.",
      variants: {
        cta: {
          name: "Big CTA",
          description: "An oversized headline, a magnetic email link with one-click copy, and social links.",
        },
        form: {
          name: "Form",
          description: "A split layout with a validated form, topic chips and an animated submit state.",
        },
        chat: {
          name: "Chat",
          description: "A conversational form: questions arrive one by one with a typing indicator.",
        },
        marquee: {
          name: "Marquee footer",
          description: "A giant scrolling call to action that doubles as the site footer.",
        },
        card: {
          name: "Spotlight card",
          description: "A centered card whose border lights up under the cursor, with contact rows.",
        },
      },
    },
  },
}

export type Dictionary = typeof en
export default en
