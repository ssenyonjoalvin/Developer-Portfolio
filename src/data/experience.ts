import type { ExperienceItem } from '../types';

// Show dates only. Never state "X years of experience".

export const experience: ExperienceItem[] = [
  {
    id: 'pahappa',
    kind: 'work',
    role: 'Junior Software Developer',
    org: 'Pahappa Limited',
    location: 'Ntinda, Kampala',
    // TODO(user): confirm the promotion month (assumed June 2026).
    start: 'Jun 2026',
    end: 'Present',
    previous: [{ role: 'Software Developer Intern', start: 'Jun 2025', end: 'Jun 2026' }],
    summary:
      'Enterprise Java development, REST APIs, Android and AI features for an HR platform.',
    bullets: [
      'Develop and maintain enterprise applications in Java (Spring, JSF, Hibernate, JPA).',
      'Design and implement RESTful APIs and backend services against MySQL.',
      'Integrate AI capabilities using Spring AI, LLMs, embeddings and Retrieval-Augmented Generation.',
      'Build and maintain an Android HR client (Retrofit, Room, MVVM) that consumes the platform’s REST APIs.',
      'Debug, test and resolve production issues, including Java EE dependency migrations from javax to jakarta.',
      'Work with Git, Maven, Docker, Jenkins pipelines and application servers.',
    ],
    tags: ['Java', 'Spring', 'JSF', 'Hibernate', 'MySQL', 'Spring AI', 'Android'],
  },
  {
    id: 'big-data-lab',
    kind: 'research',
    role: 'Research Assistant',
    org: 'Makerere University Big Data Analytics Lab',
    location: 'Kampala',
    // TODO(user): add start and end dates for this role.
    summary:
      'Software and research support for the lab, including its web platform and an ML dataset.',
    bullets: [
      'Contributed to software development projects at the lab.',
      "Developed and maintained the lab's web platform.",
      'Annotated blood-cell images for a machine-learning project aimed at identifying cancer cells.',
    ],
    tags: ['Web development', 'Machine learning data', 'Research'],
  },
  {
    id: 'class-rep',
    kind: 'leadership',
    role: 'Class Representative',
    org: 'Makerere University',
    // TODO(user): add dates for this role.
    summary: 'Liaison between students and the university administration.',
    bullets: [
      "Communicated students' concerns to the university administration.",
      'Coordinated class activities and shared academic information.',
      'Supported effective communication within the class.',
    ],
    tags: ['Leadership', 'Communication'],
  },
];
