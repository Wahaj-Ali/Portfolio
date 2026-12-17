export interface ProjectTranslation {
  title: string;
  description: string;
}

export interface ExperienceTranslation {
  role: string;
  duration: string;
  bullets: string[];
}

export interface SkillCategoryTranslation {
  title: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogImageAlt: string;
  };
  nav: {
    work: string;
    about: string;
    journey: string;
    contact: string;
    resume: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    close: string;
    tagline: string;
    language: string;
  };
  hero: {
    role: string;
    name: string;
    nameFirst: string;
    nameSecond: string;
    bio: string;
    statementLabel: string;
    statementBefore: string;
    statementHighlight: string;
    statementAfter: string;
    foldIndex: string;
    scrollHint: string;
    socialLabel: string;
    viewWork: string;
    getInTouch: string;
    downloadResume: string;
    availability: string;
    timezone: string;
    responseTime: string;
    stats: StatItem[];
    imageAlt: string;
  };
  heroPanel: {
    home: string;
    headlineTop: string;
    headlineBottom: string;
    workedWith: string;
    est: string;
    scrollDown: string;
    liveInDetails: string;
    availableTitle: string;
    availableSub: string;
    latestWork: string;
    feed: string;
    badge: string;
    sublineMain: string;
    sublineMuted: string;
    trustTitle: string[];
    trustBody: string;
  };
  projects: {
    label: string;
    title: string;
    titleTop: string;
    titleBottom: string;
    professional: string;
    side: string;
    freelance: string;
    live: string;
    code: string;
    demo: string;
    privateAccess: string;
    items: Record<string, ProjectTranslation>;
  };
  about: {
    label: string;
    title: string;
    lead: string;
    paragraph1: string;
    paragraph2: string;
    whatIDo: string;
    highlight: string;
    highlightP1: string;
    highlightP2: string;
    highlightP3: string;
    focusAreas: string[];
    approachTop: string;
    approachBottom: string;
    pillars: string[];
  };
  journey: {
    label: string;
    title: string;
    titleTop: string;
    titleBottom: string;
    subtitle: string;
    workTypes: {
      onsite: string;
      remote: string;
      hybrid: string;
    };
    items: Record<number, ExperienceTranslation>;
  };
  skills: {
    label: string;
    title: string;
    titleTop: string;
    titleBottom: string;
    subtitle: string;
    categories: Record<number, SkillCategoryTranslation>;
  };
  a11y: {
    skipToContent: string;
    backToTop: string;
  };
  footer: {
    rights: string;
  };
  contact: {
    label: string;
    title: string;
    titleTop: string;
    titleBottom: string;
    subtitle: string;
    email: string;
    availability: string;
    timezone: string;
    responseTime: string;
    bookCall: string;
    name: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    formSuccess: string;
    formError: string;
    errorName: string;
    errorEmail: string;
    errorEmailInvalid: string;
    errorMessage: string;
  };
  notFound: {
    message: string;
    backHome: string;
  };
  error: {
    server: string;
    client: string;
    backHome: string;
  };
}
