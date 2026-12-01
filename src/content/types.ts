export type Locale = 'en' | 'pt';

export interface CaseStudy {
  slug: string;
  name: string;
  tagline: string;
  context: string;
  challenge: string;
  role: string;
  solution: string;
  stack: string[];
  impact: string[];
  learnings: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface WorkPath {
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  primary: string;
  secondary: string;
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface Dictionary {
  locale: Locale;
  meta: Record<
    | 'home'
    | 'recruiters'
    | 'experience'
    | 'projects'
    | 'resume'
    | 'contact'
    | 'about'
    | 'leadership'
    | 'articles'
    | 'playbook'
    | 'play'
    | 'speaking',
    PageMeta
  >;
  nav: {
    home: string;
    recruiters: string;
    experience: string;
    projects: string;
    resume: string;
    contact: string;
    about: string;
    leadership: string;
    articles: string;
    playbook: string;
    play: string;
    speaking: string;
  };
  speaking: {
    title: string;
    intro: string;
    biosTitle: string;
    bios: { label: string; text: string }[];
    topicsTitle: string;
    topics: { title: string; body: string; link?: string }[];
    formatsTitle: string;
    formats: string[];
    factsTitle: string;
    facts: { label: string; value: string }[];
    cta: string;
    readRelated: string;
  };
  about: {
    title: string;
    intro: string;
    story: string[];
    positioningTitle: string;
    positioning: string;
    leadershipStyleTitle: string;
    leadershipStyle: string;
    valuesTitle: string;
    values: { title: string; body: string }[];
    visionTitle: string;
    vision: string;
    languagesTitle: string;
    languages: string;
  };
  leadership: {
    title: string;
    intro: string;
    sections: { title: string; body: string }[];
    closing: string;
  };
  articles: {
    title: string;
    intro: string;
    readArticle: string;
    backToArticles: string;
    radarRepoNote: string;
    radarRepoLink: string;
    publishedLabel: string;
    minuteRead: string;
    empty: string;
    essaysTitle: string;
    essaysIntro: string;
    essentialLabel: string;
    radarTitle: string;
    radarIntro: string;
    showAllEditions: string;
  };
  playbook: {
    title: string;
    intro: string;
    templatesTitle: string;
    downloadLabel: string;
    templates: { name: string; description: string; file: string }[];
    checklistsTitle: string;
    checklists: { title: string; items: string[] }[];
  };
  home: {
    availability: string;
    headline: string;
    subheadline: string;
    pitch: string;
    targetRolesLabel: string;
    targetRoles: string[];
    credentialsLabel: string;
    credentials: string[];
    metrics: { value: string; label: string }[];
    ctas: { resume: string; contact: string; schedule: string; linkedin: string; cases: string };
    technical: {
      title: string;
      intro: string;
      areas: { title: string; body: string }[];
    };
    recruiterCta: { title: string; body: string; button: string };
    paths: {
      title: string;
      intro: string;
      hiring: WorkPath;
      consulting: WorkPath;
    };
  };
  recruiters: {
    title: string;
    intro: string;
    summary: string;
    rolesTitle: string;
    roles: string[];
    workModelTitle: string;
    workModel: string;
    competenciesTitle: string;
    competencies: string[];
    resultsTitle: string;
    results: string[];
    leadershipTitle: string;
    leadership: string;
    downloadCta: string;
    contactCta: string;
    scheduleCta: string;
  };
  experience: {
    title: string;
    intro: string;
    items: ExperienceItem[];
    educationTitle: string;
    education: string;
    certificationsTitle: string;
    certifications: string;
    languagesTitle: string;
    languages: string;
  };
  projects: {
    title: string;
    intro: string;
    labels: {
      context: string;
      challenge: string;
      role: string;
      solution: string;
      stack: string;
      impact: string;
      learnings: string;
    };
    cases: CaseStudy[];
  };
  resume: {
    title: string;
    intro: string;
    downloadEn: string;
    downloadPt: string;
    highlightsTitle: string;
    highlights: string[];
  };
  contact: {
    title: string;
    intro: string;
    emailLabel: string;
    email: string;
    linkedinLabel: string;
    locationLabel: string;
    location: string;
    availabilityLabel: string;
    availability: string;
    note: string;
    form: {
      title: string;
      intro: string;
      name: string;
      email: string;
      company: string;
      topic: string;
      topics: { hiring: string; consulting: string; other: string };
      message: string;
      messageHintHiring: string;
      messageHintConsulting: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
    };
    schedule: { title: string; body: string; button: string };
  };
  newsletter: {
    title: string;
    body: string;
    emailLabel: string;
    placeholder: string;
    button: string;
    privacy: string;
    rssLabel: string;
  };
  testimonials: {
    title: string;
    intro: string;
    sourceLabel: string;
  };
  footer: {
    tagline: string;
    rights: string;
    source: string;
  };
}
