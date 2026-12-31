import type { Profile } from '../types';

// Single source of truth for identity, hero, about, research, contact and section copy.
// Edit text here; components never hard-code copy.

export const profile: Profile = {
  name: 'Ssenyonjo Alvin',
  firstName: 'Alvin',
  title: 'Java Backend Software Engineer',
  tagline: 'Building enterprise applications, scalable backend systems and AI-powered solutions.',
  location: 'Wakiso, Uganda',
  email: 'alvinssenyonjo9@gmail.com',
  status: 'Open to opportunities',
  cvPath: 'Ssenyonjo-Alvin-CV.pdf',
  socials: [
    { key: 'github', label: 'GitHub', href: 'https://github.com/ssenyonjoalvin' },
    { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ssenyonjo-alvin/' },
    { key: 'email', label: 'Email', href: 'mailto:alvinssenyonjo9@gmail.com' },
  ],

  hero: {
    greeting: "Hi, I'm",
    subLine:
      'Java Backend Software Engineer | Enterprise Systems | API Development | AI Integration',
    roles: [
      'Java Backend Engineer',
      'API Developer',
      'AI Integration Engineer',
      'Android Developer',
    ],
    paragraph:
      'I build practical, scalable software for real users. My work centres on enterprise Java: Spring Boot and Hibernate backends, MySQL data models and REST APIs, plus AI features built with Spring AI and Retrieval-Augmented Generation.',
    floatingCards: [
      { title: 'Core stack', lines: ['Java · Spring · Hibernate'] },
      { title: 'How I work', lines: ['Build', 'Learn', 'Improve', 'Repeat'] },
    ],
    floatingTags: ['Java', 'Spring', 'Hibernate', 'AI'],
  },

  about: {
    paragraphs: [
      'I am a Junior Software Developer at Pahappa Limited in Kampala, promoted from software developer intern in 2026. I build enterprise Java applications and the REST APIs behind them.',
      'Most of my recent work sits where backend engineering meets AI. I build features that let people ask questions of application data in plain language, using an LLM to plan the query while keeping execution typed, safe and auditable through the JPA Criteria API.',
      'I am completing a BSc in Software Engineering at Makerere University (2022 to 2026). I am looking for backend and AI-integration roles where I can ship reliable systems and keep learning from strong engineers.',
    ],
    facts: [
      { label: 'Name', value: 'Ssenyonjo Alvin', icon: 'user' },
      { label: 'Email', value: 'alvinssenyonjo9@gmail.com', icon: 'mail' },
      { label: 'Location', value: 'Wakiso, Uganda', icon: 'pin' },
      {
        label: 'Education',
        value: 'BSc Software Engineering',
        sub: 'Makerere University, 2022 to 2026',
        icon: 'grad',
      },
      { label: 'Focus', value: 'Java backend', sub: 'REST APIs · AI integration', icon: 'code' },
      {
        label: 'Status',
        value: 'Open to opportunities',
        sub: 'Local and international',
        icon: 'spark',
      },
    ],
    stats: [
      { value: 4, label: 'Featured projects' },
      { value: 3, label: 'AI / RAG technologies', hint: 'Spring AI · Embeddings · Qdrant' },
      { from: 2022, value: 2026, prefix: '2022–', label: 'Makerere University' },
    ],
  },

  research: {
    intro:
      'Beyond product work, I want to apply AI to practical problems across Africa, where good data and careful engineering can change decisions on the ground.',
    items: [
      {
        title: 'Climate and environment',
        text: 'Using data and AI to understand local climate risks and support better environmental planning.',
      },
      {
        title: 'Resource allocation',
        text: 'Decision-support tools that help institutions direct limited resources where they matter most.',
      },
      {
        title: 'Healthcare research',
        text: 'Machine learning for medical research. At the Makerere Big Data Analytics Lab I annotated blood-cell images for a model aimed at identifying cancer cells.',
      },
      {
        title: 'Data-driven decisions',
        text: 'Making organisational data easy to question in plain language, safely, as in the AI Query Engine.',
      },
    ],
  },

  contact: {
    heading: "Let's work together",
    text: 'I am open to backend, API and AI-integration roles, graduate programmes and collaborations, locally and internationally. The fastest way to reach me is email.',
  },

  nav: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'research', label: 'Research' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  sections: {
    about: { eyebrow: 'About me', title: 'Get to know', accent: 'me' },
    skills: {
      eyebrow: 'Skills',
      title: 'Technical',
      accent: 'skills',
      intro: 'Tools I have used in real work. Hover or focus a skill to see where I used it.',
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Experience &',
      accent: 'leadership',
      intro: 'Where I have built, researched and led.',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Featured',
      accent: 'projects',
      intro:
        'Professional work is described at architecture level only. Open a project for the full case study.',
    },
    research: { eyebrow: 'Research & interests', title: 'AI for real', accent: 'problems' },
    education: { eyebrow: 'Education', title: 'Academic', accent: 'background' },
    contact: { eyebrow: 'Contact', title: "Let's work", accent: 'together' },
  },
};

/** Open items the site owner still needs to confirm. Not rendered anywhere. */
export const TODO_USER = [
  'TODO(user): Confirm the promotion month at Pahappa (assumed June 2026; src/data/experience.ts).',
  'TODO(user): Confirm graduation date / wording for Makerere (currently "2022 to 2026", no "Graduated").',
  'TODO(user): Confirm with Pahappa that the AI Query Engine case study (architecture level) may be published.',
  'TODO(user): Supply the live URL for Tarto Cakes (src/data/projects.ts).',
  'TODO(user): List your actual contributions to the Munrobe Nature Resort website (src/data/projects.ts).',
  'TODO(user): Add dates for the Research Assistant role at the Big Data Analytics Lab (src/data/experience.ts).',
  'TODO(user): Add dates for the Class Representative role (src/data/experience.ts).',
  'TODO(user): Supply a custom domain and set SITE_URL so canonical, og:url and sitemap.xml are generated.',
  'TODO(user): Create a Formspree form and set VITE_FORMSPREE_ID (otherwise the form falls back to mailto:).',
  'TODO(user): Confirm the "Where I used it" tooltips in src/data/skills.ts.',
  'TODO(user): Review the "Challenges and decisions" text in each case study (src/data/projects.ts) and correct anything that does not match what you built.',
  'TODO(user): Update the downloadable CV (public/Ssenyonjo-Alvin-CV.pdf): Junior Software Developer, Jun 2026 to present; previously Software Developer Intern, Jun 2025 to Jun 2026 (this also removes the "Inten" typo).',
];
