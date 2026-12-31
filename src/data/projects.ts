import type { Project } from '../types';
import tartoHomeSm from '../assets/images/projects/tarto-cakes-1-home-480.webp';
import tartoHomeLg from '../assets/images/projects/tarto-cakes-1-home-960.webp';
import tartoCakesSm from '../assets/images/projects/tarto-cakes-2-cakes-480.webp';
import tartoCakesLg from '../assets/images/projects/tarto-cakes-2-cakes-960.webp';
import tartoAboutSm from '../assets/images/projects/tarto-cakes-3-about-480.webp';
import tartoAboutLg from '../assets/images/projects/tarto-cakes-3-about-960.webp';

// Featured projects (in order) followed by the "Also" list.
// Pahappa projects are described at architecture level only: no proprietary code,
// schemas, client names or internal URLs.
// TODO(user): confirm with Pahappa that these architecture-level case studies may be published.

const EMPLOYER_NOTE =
  'Proprietary employer project. No code, schemas or screenshots are shown; the diagram is a simplified architecture view.';

export const projects: Project[] = [
  {
    slug: 'ai-query-engine',
    title: 'AI Query Engine',
    category: 'Professional',
    featured: true,
    badge: 'Pahappa Limited',
    summary:
      'A Java library that lets users query application data in natural language. An LLM turns the question into a structured query plan; the engine executes it through the JPA Criteria API, never running LLM-generated SQL.',
    stack: [
      'Java 8',
      'Spring',
      'Hibernate / JPA',
      'MySQL',
      'Qdrant',
      'Qwen-compatible LLM API',
      'RAG',
    ],
    highlights: [
      'Entities opt in with a custom @AiQueryable annotation',
      'LLM output is a query plan, never raw SQL or JPQL',
      'Exposed through a single /ai-query/ask endpoint',
    ],
    caseStudy: {
      problem:
        'People who use business applications often need quick answers from their data, such as counts, lists and filters, without waiting for a developer to write a report. Letting an LLM write SQL directly is unsafe: it can reach the wrong tables, bypass application rules and is hard to audit.',
      // TODO(user): confirm your exact scope on this project (designed, built, or contributed to).
      role: 'A Pahappa Limited project: a reusable library that plugs into existing Java applications.',
      architecture:
        'A question arrives at /ai-query/ask. Retrieval (RAG concepts, with Qdrant as the vector store) supplies the LLM with context about the entities that are allowed to be queried. The LLM, through a Qwen-compatible API, returns a structured query plan rather than code. The engine checks the plan against the @AiQueryable entities, builds a typed JPA CriteriaQuery, runs it through Hibernate against MySQL, and returns the result as an answer.',
      diagram: 'ai-query',
      decisions: [
        {
          title: 'Query plan, not SQL',
          text: 'The model only describes what it wants. The engine is the only component that builds queries, so every query is constructed by reviewed code and can be logged and audited.',
        },
        {
          title: 'Opt-in with @AiQueryable',
          text: 'Nothing is queryable by default. Developers mark the entities that may be exposed, which keeps the surface area explicit and reviewable.',
        },
        {
          title: 'Criteria API for execution',
          text: 'Queries are typed and parameterised through the JPA Criteria API, with no string concatenation and no injection surface from model output.',
        },
        {
          title: 'Fits the existing stack',
          text: 'Built for Java 8 and Spring with Hibernate, so it runs inside the applications that already exist instead of requiring a new service stack.',
        },
      ],
      outcome:
        'A reusable library that adds natural-language querying to a Java application while keeping database access controlled, typed and auditable.',
      note: EMPLOYER_NOTE,
    },
  },
  {
    slug: 'tarto-cakes',
    title: 'Tarto Cakes',
    category: 'Independent',
    featured: true,
    badge: 'Live',
    summary:
      'Production website for a real cake business: product and category management, price display, enquiries and quotation-based ordering.',
    stack: ['Next.js', 'Prisma', 'MySQL', 'Vercel'],
    highlights: [
      'Admin for products, categories and prices',
      'Enquiries and quotation-based ordering',
      'Deployed on Vercel',
    ],
    // TODO(user): add the live site URL, e.g. { label: 'Live site', href: 'https://...' }
    links: [],
    images: [
      {
        small: tartoHomeSm,
        large: tartoHomeLg,
        width: 960,
        height: 487,
        alt: 'Tarto Cakes home page: a "Great Taste in Every Bite" banner beside a chocolate drip cake, with View Our Cakes and Request a Quote buttons',
        caption: 'Home page with quotation call to action',
      },
      {
        small: tartoCakesSm,
        large: tartoCakesLg,
        width: 960,
        height: 449,
        alt: 'Cake catalogue filtered by category, showing cake cards with names, descriptions and prices in UGX',
        caption: 'Catalogue with category filters and prices',
      },
      {
        small: tartoAboutSm,
        large: tartoAboutLg,
        width: 960,
        height: 487,
        alt: 'About page with the bakery philosophy text beside a photo of four bakers in chef uniforms behind their cakes',
        caption: 'About page',
      },
    ],
    caseStudy: {
      problem:
        'A cake business needed a professional online presence where customers can browse products and prices and request custom orders, and where the owner can update the catalogue without a developer.',
      // TODO(user): confirm your scope (e.g. designed, built and deployed).
      role: 'Independent project for a real cake business.',
      architecture:
        'Visitors browse a Next.js site that reads products and categories through Prisma from MySQL. An admin area lets the owner manage products, categories and prices. Enquiries and quotation requests are captured for follow-up. The site is deployed on Vercel.',
      diagram: 'tarto',
      decisions: [
        {
          title: 'Quotations instead of a cart',
          text: 'Custom cakes rarely have a fixed price, so the site collects enquiries and quotation requests rather than forcing a checkout flow.',
        },
        {
          title: 'Owner-managed catalogue',
          text: 'Products, categories and prices are editable from the admin area, so the business can keep the site current on its own.',
        },
        {
          title: 'Typed data access with Prisma',
          text: 'One Prisma schema defines the data model and generates a typed client, which keeps the catalogue model consistent.',
        },
      ],
      outcome: 'Live in production for a real business.',
    },
  },

  // ---------- "Also" list (no case-study pages) ----------
  {
    slug: 'munrobe-nature-resort',
    title: 'Munrobe Nature Resort',
    category: 'Independent',
    featured: false,
    draft: true, // TODO(user): confirm your contributions, then remove `draft` to show this card.
    summary: 'Website and digital presence for Munrobe Nature Resort.',
    stack: [],
    // TODO(user): list only the contributions you actually made (e.g. "Built the website", "Set up Google Business profile").
    highlights: [],
  },
  {
    slug: 'smartwaste-trace-uganda',
    title: 'SmartWaste Trace Uganda',
    category: 'Concept',
    featured: false,
    badge: 'Concept / Proposed',
    summary:
      'Proposed system for digital household-waste tracking: USSD and SMS for households, an offline-capable collector app and a monitoring dashboard, with a planned pilot of about 50 plots. Not yet built.',
    stack: ['USSD / SMS', 'Offline mobile app', 'Dashboard'],
    highlights: [],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => featuredProjects.find((p) => p.slug === slug);
