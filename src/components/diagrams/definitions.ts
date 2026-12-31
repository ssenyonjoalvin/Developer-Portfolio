import type { DiagramKey } from '../../types';

export interface DiagramNode {
  id: string;
  label: string;
  sub?: string;
  col: number; // grid position in the horizontal (desktop) layout
  row: number;
  step: number; // order in which it lights up while scrolling
  accent?: boolean;
}

export interface DiagramDef {
  title: string;
  summary: string; // used as the SVG's accessible description
  nodes: DiagramNode[];
  edges: [string, string][];
  /** Ordered, human-readable data flow shown next to the diagram. */
  steps: string[];
}

export const diagrams: Record<DiagramKey, DiagramDef> = {
  'ai-query': {
    title: 'AI Query Engine data flow',
    summary:
      'A question flows to an LLM, which returns a structured query plan. The plan is turned into a JPA Criteria query, executed against MySQL, and returned as an answer.',
    nodes: [
      { id: 'q', label: 'Question', sub: 'POST /ai-query/ask', col: 0, row: 0, step: 0 },
      { id: 'llm', label: 'LLM + RAG', sub: 'context via Qdrant', col: 1, row: 0, step: 1 },
      {
        id: 'plan',
        label: 'Query plan',
        sub: 'validated, no SQL',
        col: 2,
        row: 0,
        step: 2,
        accent: true,
      },
      { id: 'criteria', label: 'Criteria API', sub: 'typed JPA query', col: 3, row: 0, step: 3 },
      { id: 'db', label: 'MySQL', sub: 'via Hibernate', col: 4, row: 0, step: 4 },
      { id: 'a', label: 'Answer', sub: 'returned to user', col: 5, row: 0, step: 5 },
    ],
    edges: [
      ['q', 'llm'],
      ['llm', 'plan'],
      ['plan', 'criteria'],
      ['criteria', 'db'],
      ['db', 'a'],
    ],
    steps: [
      'The user asks a question in plain language at /ai-query/ask.',
      'Retrieval supplies context about @AiQueryable entities; the LLM drafts a plan.',
      'The engine validates the structured query plan. No SQL or JPQL comes from the model.',
      'The plan is translated into a typed JPA CriteriaQuery.',
      'Hibernate executes the query against MySQL.',
      'Results are returned to the user as an answer.',
    ],
  },
  tarto: {
    title: 'Tarto Cakes architecture',
    summary:
      'Visitors and the owner use a Next.js site deployed on Vercel. Pages and the admin area read and write through Prisma to MySQL; enquiries are captured for quotations.',
    nodes: [
      { id: 'visitor', label: 'Visitor', sub: 'browse and enquire', col: 0, row: 0, step: 0 },
      { id: 'owner', label: 'Owner', sub: 'admin area', col: 0, row: 1, step: 0 },
      { id: 'next', label: 'Next.js', sub: 'on Vercel', col: 1, row: 0.5, step: 1, accent: true },
      { id: 'prisma', label: 'Prisma', sub: 'typed client', col: 2, row: 0.5, step: 2 },
      { id: 'mysql', label: 'MySQL', sub: 'products, enquiries', col: 3, row: 0.5, step: 3 },
    ],
    edges: [
      ['visitor', 'next'],
      ['owner', 'next'],
      ['next', 'prisma'],
      ['prisma', 'mysql'],
    ],
    steps: [
      'Visitors browse products; the owner manages the catalogue.',
      'Next.js serves pages and the admin area from Vercel.',
      'Prisma provides typed reads and writes.',
      'Products, categories, prices and enquiries live in MySQL.',
    ],
  },
};

/** Short labels for the mini pipeline shown on project cards. */
export const pipeline = (key: DiagramKey) =>
  diagrams[key].nodes
    .filter((n, i, all) => all.findIndex((m) => m.step === n.step) === i)
    .map((n) => n.label);
