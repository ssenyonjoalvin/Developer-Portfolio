import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import type { Project, ProjectCategory } from '../types';
import { useTilt } from '../hooks/useTilt';
import { cn } from '../lib/utils';
import { captureCard } from '../motion/sharedElement';
import { pipeline } from '../components/diagrams/definitions';
import { Chip } from '../components/ui/Chip';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';

type Filter = 'All' | ProjectCategory;

// Warm the lazily loaded case-study route before the click.
const prefetchCaseStudy = () => void import('../pages/ProjectDetail');
const filters: Filter[] = ['All', 'Professional', 'Independent', 'Concept'];

function FeaturedCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const tilt = useTilt(cardRef, 6);
  const steps = project.caseStudy ? pipeline(project.caseStudy.diagram) : [];
  const cover = project.images?.[0];

  return (
    <div className="h-full">
      <Link
        to={`/projects/${project.slug}`}
        data-cursor="view"
        onClick={(e) => captureCard(project.slug, e.currentTarget)}
        onPointerEnter={prefetchCaseStudy}
        onFocus={prefetchCaseStudy}
        className="group relative block h-full rounded-card"
      >
        <motion.div
          ref={cardRef}
          {...tilt.cardProps}
          className="relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface p-6 transition-shadow duration-300 group-hover:shadow-lift md:p-7"
        >
          {/* Spotlight border + glare (pointer devices only) */}
          {tilt.enabled && (
            <>
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-card opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: tilt.spotlight,
                  padding: 1,
                  WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: tilt.glare }}
              />
            </>
          )}

          <div className="flex items-center justify-between gap-3">
            <Chip className="text-accent-ink">{project.category}</Chip>
            {project.badge && (
              <span className="font-mono text-[11px] text-muted">{project.badge}</span>
            )}
          </div>

          {/* Cover: the first screenshot if there is one, else the mini pipeline
              (proprietary work never has screenshots). */}
          {cover ? (
            <img
              src={cover.small}
              srcSet={`${cover.small} 480w, ${cover.large} 960w`}
              sizes="(min-width: 768px) 45vw, 90vw"
              width={cover.width}
              height={cover.height}
              loading="lazy"
              decoding="async"
              alt={cover.alt}
              className="my-6 aspect-[16/10] w-full rounded-xl border border-line object-cover object-top"
            />
          ) : (
            <div
              className="my-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-dashed border-line bg-raised/50 p-3 font-mono text-[10.5px] text-muted"
              aria-hidden="true"
            >
              {steps.map((s, i) => (
                <span key={s} className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      'rounded-md px-2 py-1',
                      i === 0 || i === steps.length - 1
                        ? 'bg-accent/15 text-accent-ink'
                        : 'bg-surface',
                    )}
                  >
                    {s}
                  </span>
                  {i < steps.length - 1 && <span className="text-accent-ink">→</span>}
                </span>
              ))}
            </div>
          )}

          <h3 className="text-2xl font-bold">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>
          <ul className="mt-4 space-y-1.5 text-sm text-muted">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2.5">
                <span
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent-ink">
            Read case study
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </motion.div>
      </Link>
    </div>
  );
}

function CompactCard({ project }: { project: Project }) {
  return (
    <div className="card flex h-full flex-col p-6">
      <div className="flex items-center justify-between gap-3">
        <Chip
          className={
            project.category === 'Concept' ? 'border-accent/40 text-accent-ink' : undefined
          }
        >
          {project.badge ?? project.category}
        </Chip>
      </div>
      <h3 className="mt-4 text-lg font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
      {project.highlights.length > 0 && (
        <ul className="mt-3 space-y-1 text-sm text-muted">
          {project.highlights.map((h) => (
            <li key={h}>· {h}</li>
          ))}
        </ul>
      )}
      {project.stack.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      )}
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All');
  const reduced = useReducedMotion();
  const match = (p: Project) => !p.draft && (filter === 'All' || p.category === filter);
  const featured = projects.filter((p) => p.featured && match(p));
  const also = projects.filter((p) => !p.featured && match(p));

  return (
    <Section id="projects" className="bg-surface/40">
      <SectionHeader copy={profile.sections.projects} id="projects-title" />

      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        <LayoutGroup id="project-filters">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                'relative rounded-full border px-4 py-2 text-sm transition-colors',
                filter === f
                  ? 'border-transparent text-on-accent'
                  : 'border-line text-muted hover:text-ink',
              )}
            >
              {filter === f && (
                <motion.span
                  layoutId="project-filter-pill"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{f}</span>
            </button>
          ))}
        </LayoutGroup>
      </div>

      <motion.ul layout={!reduced} className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {featured.map((p) => (
            <motion.li
              key={p.slug}
              layout={!reduced}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <FeaturedCard project={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {also.length > 0 && (
        <div className="mt-14">
          <h3 className="eyebrow mb-6">Also</h3>
          <ul className="grid gap-6 md:grid-cols-2">
            {also.map((p) => (
              <li key={p.slug}>
                <CompactCard project={p} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {featured.length === 0 && also.length === 0 && (
        <p className="text-sm text-muted">No projects in this category yet.</p>
      )}
    </Section>
  );
}
