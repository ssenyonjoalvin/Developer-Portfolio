import type { Skill, SkillCategory } from '../types';

// Grouped exactly as verified. Never add a tool that has not been used in real work.
// `usedIn` powers the "Where I used it" tooltip.

export const skillCategories: SkillCategory[] = [
  'Backend',
  'AI',
  'Databases',
  'Frontend',
  'Mobile',
  'Tools',
];

export const skills: Skill[] = [
  // Backend
  {
    name: 'Java',
    category: 'Backend',
    icon: 'siOpenjdk',
    usedIn: 'Enterprise apps at Pahappa, AI Query Engine',
  },
  {
    name: 'Spring Boot',
    category: 'Backend',
    icon: 'siSpringboot',
    usedIn: 'Java applications at Pahappa',
  },
  {
    name: 'Spring Framework',
    category: 'Backend',
    icon: 'siSpring',
    usedIn: 'AI Query Engine (Spring, Java 8)',
  },
  {
    name: 'Java EE',
    category: 'Backend',
    usedIn: 'Enterprise apps at Pahappa, including javax to jakarta migrations',
  },
  { name: 'JSF', category: 'Backend', usedIn: 'Enterprise web views at Pahappa' },
  {
    name: 'Hibernate',
    category: 'Backend',
    icon: 'siHibernate',
    usedIn: 'Persistence layers of enterprise apps at Pahappa',
  },
  { name: 'JPA', category: 'Backend', usedIn: 'AI Query Engine (Criteria API execution)' },
  {
    name: 'REST APIs',
    category: 'Backend',
    usedIn: 'Platform REST APIs and the /ai-query/ask endpoint',
  },

  // AI
  { name: 'Spring AI', category: 'AI', icon: 'siSpring', usedIn: 'AI features at Pahappa' },
  {
    name: 'LLM integration',
    category: 'AI',
    usedIn: 'AI Query Engine: question to structured query plan',
  },
  { name: 'Embeddings', category: 'AI', usedIn: 'Retrieval for AI features at Pahappa' },
  { name: 'RAG', category: 'AI', usedIn: 'AI Query Engine and Pahappa AI features' },
  {
    name: 'Qdrant',
    category: 'AI',
    icon: 'siQdrant',
    usedIn: 'Vector store for the AI Query Engine',
  },

  // Databases
  {
    name: 'MySQL',
    category: 'Databases',
    icon: 'siMysql',
    usedIn: 'Enterprise apps at Pahappa and Tarto Cakes',
  },
  {
    name: 'SQL',
    category: 'Databases',
    usedIn: 'Queries against MySQL in enterprise apps',
  },
  {
    name: 'Database design',
    category: 'Databases',
    usedIn: 'Relational data modelling with MySQL',
  },

  // Frontend
  {
    name: 'React',
    category: 'Frontend',
    icon: 'siReact',
    usedIn: 'Tarto Cakes (Next.js) and this portfolio',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    icon: 'siJavascript',
    usedIn: 'Tarto Cakes (Next.js) and this portfolio',
  },
  {
    name: 'HTML',
    category: 'Frontend',
    icon: 'siHtml5',
    usedIn: 'Big Data Lab web platform and Tarto Cakes',
  },
  {
    name: 'CSS',
    category: 'Frontend',
    icon: 'siCss',
    usedIn: 'Big Data Lab web platform and Tarto Cakes',
  },
  {
    name: 'PrimeFaces',
    category: 'Frontend',
    icon: 'siPrimefaces',
    usedIn: 'Enterprise web views at Pahappa',
  },

  // Mobile
  { name: 'Android (Java)', category: 'Mobile', icon: 'siAndroid', usedIn: 'Android HR client at Pahappa' },
  { name: 'MVVM', category: 'Mobile', usedIn: 'Android app architecture' },
  { name: 'Retrofit', category: 'Mobile', usedIn: 'Android API client' },
  { name: 'Room', category: 'Mobile', usedIn: 'Android offline cache' },

  // Tools
  {
    name: 'Git & GitHub',
    category: 'Tools',
    icon: 'siGithub',
    usedIn: 'Daily version control and collaboration',
  },
  { name: 'Maven', category: 'Tools', icon: 'siApachemaven', usedIn: 'Java builds at Pahappa' },
  { name: 'Docker', category: 'Tools', icon: 'siDocker', usedIn: 'Pahappa development workflow' },
  { name: 'Podman', category: 'Tools', icon: 'siPodman', usedIn: 'Container workflows' },
  { name: 'Jenkins', category: 'Tools', icon: 'siJenkins', usedIn: 'Build pipelines at Pahappa' },
  {
    name: 'Tomcat',
    category: 'Tools',
    icon: 'siApachetomcat',
    usedIn: 'Application servers at Pahappa',
  },
  { name: 'IntelliJ IDEA', category: 'Tools', icon: 'siIntellijidea', usedIn: 'Java development' },
];

/** Logos for the marquee row (subset with icons). */
export const marqueeSkills = skills.filter((s) => s.icon && s.name !== 'Spring AI');
