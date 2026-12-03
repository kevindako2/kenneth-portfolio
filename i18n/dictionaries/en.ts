const en = {
  meta: {
    title: "Kenneth DAKO | Full-stack developer & UI/UX",
    description:
      "Kenneth DAKO is a full-stack developer and UI/UX designer in Cotonou, Benin. Explore his web projects, from Figma prototypes to deployed Next.js applications.",
    imageAlt: "Kenneth DAKO | Full-stack developer & UI/UX",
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
    roles: ["Full-stack developer", "UI/UX designer", "React & Next.js developer", "Student at EPITECH Benin"],
    tagline: "I build websites and applications in Cotonou, from the first Figma prototype to launch.",
    taglineHighlight: "websites and applications",
    ctaPrimary: "View my work",
    ctaSecondary: "Get in touch",
    available: "Cotonou, Benin · Freelance",
    scroll: "Scroll",
    stack: "Daily stack",
    stats: { years: "Years at EPITECH", projects: "Featured projects" },
    terminal: { comment: "// who am I?", loves: ["UI design", "APIs", "cybersecurity"] },
  },
  about: {
    eyebrow: "About",
    title: "From prototype to launch",
    intro:
      "I’m a third-year student at EPITECH Benin and a freelance developer working in Cotonou and remotely. At ESPOIR TECH, I worked with the team on JavaScript interfaces and REST APIs.",
    // Words wrapped in *asterisks* are emphasized in cyan.
    statement:
      "I design *interfaces* in Figma, build *applications* with React and Next.js, and pay close attention to code *security*.",
    journey: "Journey",
    milestones: [
      {
        year: 2024,
        title: "From school to EPITECH",
        description: "After my science baccalaureate at Collège Catholique Père Aupiais, I started a Bachelor’s in Information Technology at EPITECH Benin.",
      },
      {
        year: 2025,
        title: "Internship at ESPOIR TECH",
        description: "From July to October I built JavaScript interfaces and REST APIs with Node.js alongside the team in Cotonou.",
      },
      {
        year: 2026,
        title: "Freelance work for CPPA",
        description: "In July I started designing and building the website for Cycle Préparatoire Père Aupiais, from early mockups to application pages.",
      },
    ],
    tabs: { story: "Story", values: "Values", beyond: "Languages" },
    values: [
      {
        title: "Responsive design",
        description: "I prototype in Figma and adapt interfaces to mobile and desktop screens.",
      },
      {
        title: "Modular code",
        description: "I break features into modules and use Git to collaborate with other developers.",
      },
      {
        title: "Security",
        description: "I’m interested in cybersecurity and in building reliable web applications.",
      },
    ],
    beyond: {
      text: "French is my native language. I also speak English and scored 850 on the TOEIC.",
      interests: ["French", "English B2", "TOEIC 850"],
    },
  },
  stack: {
    eyebrow: "Stack",
    title: "Tools I build with",
    intro: "The tools I use to prototype, build and deploy my projects.",
    all: "All",
    tools: "tools",
    categoriesLabel: "categories",
    categories: {
      frontend: "Frontend",
      styling: "Styling & Design",
      data: "Data",
      tooling: "Tools & security",
      backend: "Backend",
      mobile: "Mobile",
    },
    levels: ["Unrated", "Familiar", "Comfortable", "Advanced", "Expert"],
    // Prefix for level meters, punctuation included.
    proficiency: "Proficiency:",
    sphereHint: "Move your cursor to steer the sphere.",
  },
  work: {
    eyebrow: "Work",
    title: "Selected projects",
    intro: "Explore websites, applications and platforms, including Azan Event and the Cycle Préparatoire Père Aupiais website.",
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
      heraus: {
        title: "HERAUS",
        category: "Agency website",
        summary: "The website for HERAUS, a communications agency in Cotonou.",
        description: "Businesses and institutions can meet the team, explore its brand strategy and digital marketing services, and get in touch with the agency.",
        role: "Website contributor",
        highlights: ["Service directory", "Agency blog", "Careers section"],
      },
      cppa: {
        title: "Cycle Préparatoire Père Aupiais",
        category: "School website",
        summary: "The CPPA school website in Cotonou.",
        description: "I designed and launched a responsive site that brings school news, study programmes and application pages together.",
        role: "Freelance design and development",
        highlights: ["School news and announcements", "Application pages", "Embedded Google Maps"],
      },
      azan: {
        title: "Azan Event",
        category: "Online ticketing",
        summary: "Ticketing for events in Cotonou and across West Africa.",
        description: "Organisers publish events and attendees purchase tickets online, identify verified organisers and browse reviews of past events.",
        role: "Full-stack development",
        highlights: ["Integrated payments", "Verified organisers", "Event reviews"],
      },
      dashboard: {
        title: "Dashboard",
        category: "Web application",
        summary: "A customisable workspace built from widgets.",
        description: "Users can move and resize widgets, connect external services and build workflows in a visual editor.",
        role: "Web development",
        highlights: ["Customisable widgets", "Third-party integrations", "Visual workflow editor"],
      },
      prics: {
        title: "PRICS / SIC@",
        category: "Institutional platform",
        summary: "A platform delivered to Handicap International and ANPE, deployed and taken over by its users.",
        description:
          "A platform deployed for the PRICS project with Handicap International and ANPE Benin, including training and a user guide.",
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
      portfolio: {
        title: "This portfolio",
        category: "Personal site",
        summary: "The site you are on: a playground for motion and detail.",
        description:
          "A bilingual Next.js portfolio. Each section offers several animated variants using a black, white and cyan palette.",
        role: "Portfolio customisation",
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
    response: "Available for freelance work in Cotonou or remotely.",
    socials: "Elsewhere",
    marquee: "Let's talk",
    backToTop: "Back to top",
    credit: "Portfolio · Kenneth DAKO",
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
      greeting: "Hi, I'm Kenneth.",
      askName: "What's your name?",
      askEmail: "Nice to meet you, {name}. Where can I reach you?",
      askMessage: "What would you like to talk about?",
      review: "Got it. Shall I send this?",
      typing: "Kenneth is typing",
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
