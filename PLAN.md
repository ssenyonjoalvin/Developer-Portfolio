# Portfolio build plan — Ssenyonjo Alvin

Story: a Ugandan software engineer who builds enterprise Java applications, designs backend
systems and REST APIs, and integrates AI (LLMs, RAG) to solve practical problems.

## Phases

| Phase | Work | Owner | Status |
|-------|------|-------|--------|
| 1 | Scaffold Vite + React 18 + TS + Tailwind + Framer Motion + Lenis + ESLint + Prettier, `src/types.ts`, tokens | Orchestrator (Architect role) | done |
| 2 | `src/data/*` content, design system (`src/components/ui/*`, `DESIGN.md`), photo crops + WebP + OG image | Orchestrator | done |
| 3 | Motion hooks/effects (`src/motion`, `src/hooks`, `src/components/effects`), case-study pages + SVG diagrams, then sections | Orchestrator | done |
| 4 | SEO (meta, OG, JSON-LD, sitemap, robots), a11y pass, Vercel config, CI workflow, README | Orchestrator | done |
| 5 | Independent QA review (read-only subagent) → fixes → re-check (see QA_REPORT.md) | QA subagent + Orchestrator | done |

Note: the agent table in the brief was collapsed into one orchestrating session for phases 1–4
(one codebase, consistent style, lower cost). QA runs as a separate, independent subagent.

## Guardrails (summary)

- Only verified facts from the brief; gaps become `TODO(user)` in `src/data/*`.
- Never on the public site: phone, date of birth, student/reg numbers, grades, O/A-level points, salary.
- Downloadable CV = the 2-page CV only (`AlvinSsenyonjoCV.pdf`), never the merged transcript bundle.
- Pahappa work described at architecture level only; no proprietary code, schemas, client names or internal URLs.
- No "Graduated", no "X years of experience". Dates only.
- SmartWaste Trace Uganda is always labelled "Concept / Proposed".
