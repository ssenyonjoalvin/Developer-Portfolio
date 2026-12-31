// Shared content types. All site copy lives in src/data/* and is typed against these.

export type SocialKey = 'github' | 'linkedin' | 'email';

export interface SocialLink {
  key: SocialKey;
  label: string;
  href: string;
}

export interface NavItem {
  id: string; // section id on the home page
  label: string;
}

export interface SectionCopy {
  eyebrow: string;
  title: string;
  /** Word(s) at the end of the title shown in the accent colour. */
  accent?: string;
  intro?: string;
}

export interface Stat {
  value: number;
  /** Optional starting value for the count-up (e.g. 2022 -> 2026). */
  from?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  hint?: string;
}

export interface Profile {
  name: string;
  firstName: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  status: string;
  cvPath: string; // relative to BASE_URL
  socials: SocialLink[];
  hero: {
    greeting: string; // "Hi, I'm"
    subLine: string;
    roles: string[]; // typewriter
    paragraph: string;
    floatingCards: { title: string; lines: string[] }[];
    floatingTags: string[];
  };
  about: {
    paragraphs: string[];
    facts: { label: string; value: string; sub?: string; icon: AboutIcon }[];
    stats: Stat[];
  };
  research: {
    intro: string;
    items: { title: string; text: string }[];
  };
  contact: {
    heading: string;
    text: string;
  };
  nav: NavItem[];
  sections: Record<SectionId, SectionCopy>;
}

export type AboutIcon = 'user' | 'mail' | 'pin' | 'grad' | 'code' | 'spark';

export type SectionId =
  'about' | 'skills' | 'experience' | 'projects' | 'research' | 'education' | 'contact';

export type SkillCategory = 'Backend' | 'AI' | 'Databases' | 'Frontend' | 'Mobile' | 'Tools';

export interface Skill {
  name: string;
  category: SkillCategory;
  /** simple-icons export name, e.g. "siSpring". Optional. */
  icon?: string;
  usedIn: string;
}

export interface ExperienceItem {
  id: string;
  kind: 'work' | 'research' | 'leadership';
  role: string;
  org: string;
  location?: string;
  start?: string;
  end?: string;
  summary: string;
  bullets: string[];
  tags?: string[];
  /** Earlier roles at the same organisation (e.g. before a promotion), newest first. */
  previous?: { role: string; start: string; end: string }[];
}

export type ProjectCategory = 'Professional' | 'Independent' | 'Concept';

export type DiagramKey = 'ai-query' | 'tarto';

/** A screenshot made by `npm run images`: one small and one large WebP of the same picture. */
export interface ProjectImage {
  /** 480px-wide WebP. */
  small: string;
  /** 960px-wide WebP. */
  large: string;
  /** Pixel size of the large file, so the browser reserves space and the layout doesn't jump. */
  width: number;
  height: number;
  /** Describe what the screen shows, e.g. "Product grid with cake names and prices". */
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  /** Not shown on the site until the owner confirms the details. */
  draft?: boolean;
  /** Short label shown on the card, e.g. "Pahappa Limited" or "Live". */
  badge?: string;
  summary: string;
  stack: string[];
  highlights: string[];
  links?: { label: string; href: string }[];
  /** Screenshots. The first one is the card cover. Never for proprietary employer work. */
  images?: ProjectImage[];
  caseStudy?: {
    problem: string;
    role: string;
    architecture: string;
    diagram: DiagramKey;
    decisions: { title: string; text: string }[];
    outcome: string;
    note?: string;
  };
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  detail?: string;
  coursework?: string[];
}
