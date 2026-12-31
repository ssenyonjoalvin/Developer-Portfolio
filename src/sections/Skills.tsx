import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { useId, useState, type KeyboardEvent } from 'react';
import { profile } from '../data/profile';
import { marqueeSkills, skillCategories, skills } from '../data/skills';
import type { Skill, SkillCategory } from '../types';
import { cn } from '../lib/utils';
import { Reveal } from '../motion/Reveal';
import { BrandIcon } from '../components/ui/BrandIcon';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';

type Filter = 'All' | SkillCategory;
const filters: Filter[] = ['All', ...skillCategories];

function SkillChip({ skill }: { skill: Skill }) {
  const tipId = useId();
  return (
    <div
      tabIndex={0}
      aria-describedby={tipId}
      className="group relative flex h-full items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 outline-none transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow focus-visible:-translate-y-1 focus-visible:border-accent/50 focus-visible:shadow-glow"
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-raised text-muted transition-colors group-hover:text-accent-ink group-focus-visible:text-accent-ink">
        {skill.icon ? (
          <BrandIcon name={skill.icon} className="h-4 w-4" />
        ) : (
          <span className="font-mono text-[11px] font-semibold">{skill.name.slice(0, 2)}</span>
        )}
      </span>
      <span className="text-sm font-medium">{skill.name}</span>
      <span
        id={tipId}
        role="tooltip"
        className="skill-tip pointer-events-none absolute bottom-[calc(100%+8px)] left-0 z-20 w-full translate-y-1 sm:left-1/2 sm:w-max sm:max-w-[240px] sm:-translate-x-1/2 rounded-lg border border-line bg-raised px-3 py-2 text-xs text-ink opacity-0 shadow-lift transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-accent-ink">
          Where I used it
        </span>
        {skill.usedIn}
      </span>
    </div>
  );
}

export function Skills() {
  const [filter, setFilter] = useState<Filter>('All');
  const reduced = useReducedMotion();
  const visible = filter === 'All' ? skills : skills.filter((s) => s.category === filter);

  // Roving focus between tabs with arrow keys (WAI-ARIA tabs pattern).
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const i = filters.indexOf(filter);
    const next = filters[(i + (e.key === 'ArrowRight' ? 1 : -1) + filters.length) % filters.length];
    setFilter(next);
    document.getElementById(`skill-tab-${next}`)?.focus();
  };

  return (
    <Section id="skills" className="bg-surface/40">
      <SectionHeader copy={profile.sections.skills} id="skills-title" />

      <Reveal>
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-8 flex flex-wrap gap-2"
          onKeyDown={onTabKey}
        >
          <LayoutGroup id="skill-tabs">
            {filters.map((f) => (
              <button
                key={f}
                id={`skill-tab-${f}`}
                role="tab"
                type="button"
                aria-selected={filter === f}
                aria-controls="skills-panel"
                tabIndex={filter === f ? 0 : -1}
                onClick={() => setFilter(f)}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm transition-colors',
                  filter === f ? 'text-on-accent' : 'text-muted hover:text-ink',
                )}
              >
                {filter === f && (
                  <motion.span
                    layoutId="skill-tab-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </LayoutGroup>
        </div>
      </Reveal>

      <div id="skills-panel" role="tabpanel" aria-labelledby={`skill-tab-${filter}`}>
        <motion.ul
          layout={!reduced}
          className="skill-grid grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((s) => (
              <motion.li
                key={s.name}
                layout={!reduced}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25 }}
              >
                <SkillChip skill={s} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      {/* Decorative logo marquee: pauses on hover; static under reduced motion. */}
      <div
        aria-hidden="true"
        className="group relative mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        <div className="flex w-max animate-marquee gap-10 py-2 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...marqueeSkills, ...marqueeSkills].map((s, i) => (
            <span key={`${s.name}-${i}`} className="flex items-center gap-2 text-muted">
              <BrandIcon name={s.icon!} className="h-5 w-5" />
              <span className="font-mono text-xs">{s.name}</span>
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
