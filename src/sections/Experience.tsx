import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Briefcase, ChevronDown, FlaskConical, Users } from 'lucide-react';
import { useRef, useState } from 'react';
import { experience } from '../data/experience';
import { profile } from '../data/profile';
import type { ExperienceItem } from '../types';
import { cn } from '../lib/utils';
import { Chip } from '../components/ui/Chip';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';

const kindMeta = {
  work: { label: 'Work', Icon: Briefcase },
  research: { label: 'Research', Icon: FlaskConical },
  leadership: { label: 'Leadership', Icon: Users },
} as const;

function TimelineItem({
  item,
  open,
  onToggle,
}: {
  item: ExperienceItem;
  open: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: '0px 0px -40% 0px' });
  const reduced = useReducedMotion();
  const { label, Icon } = kindMeta[item.kind];
  const lit = inView || reduced;
  const panelId = `exp-panel-${item.id}`;
  const dates = item.start ? `${item.start} – ${item.end ?? 'Present'}` : null;

  return (
    <li ref={ref} className="relative pl-12 md:pl-16">
      {/* Node */}
      <span
        className={cn(
          'absolute left-[7px] top-6 grid h-[26px] w-[26px] place-items-center rounded-full border-2 transition-colors duration-500 md:left-[11px]',
          lit ? 'border-accent bg-accent text-on-accent' : 'border-line bg-bg text-muted',
        )}
        aria-hidden="true"
      >
        <Icon className="h-3 w-3" />
      </span>

      <div className={cn('card transition-colors duration-300', open && 'border-accent/40')}>
        <h3 className="m-0">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={open ? panelId : undefined}
            className="flex w-full items-start justify-between gap-4 rounded-card p-5 text-left md:p-6"
          >
            <span>
              <span className="mb-2 flex flex-wrap items-center gap-2">
                <Chip className="text-accent-ink">{label}</Chip>
                {dates && <span className="font-mono text-xs text-muted">{dates}</span>}
              </span>
              <span className="block font-display text-lg font-semibold md:text-xl">
                {item.role}
              </span>
              <span className="mt-0.5 block text-sm text-muted">
                {item.org}
                {item.location && ` · ${item.location}`}
              </span>
              {item.previous?.map((p) => (
                <span
                  key={p.role}
                  className="mt-1.5 block font-mono text-xs font-normal text-muted"
                >
                  Previously: {p.role} · {p.start} – {p.end}
                </span>
              ))}
              <span className="mt-3 block font-sans text-sm font-normal leading-relaxed text-muted">
                {item.summary}
              </span>
            </span>
            <ChevronDown
              className={cn(
                'mt-1 h-5 w-5 shrink-0 text-muted transition-transform duration-300',
                open && 'rotate-180',
              )}
              aria-hidden="true"
            />
          </button>
        </h3>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-line px-5 pb-6 pt-4 md:px-6">
                <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      {b}
                    </li>
                  ))}
                </ul>
                {item.tags && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}

export function Experience() {
  const listRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(experience[0]?.id ?? null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const reduced = useReducedMotion();

  return (
    <Section id="experience">
      <SectionHeader copy={profile.sections.experience} id="experience-title" />
      <div ref={listRef} className="relative">
        {/* Track + line that draws as you scroll */}
        <span
          className="absolute bottom-2 left-[19px] top-2 w-[2px] rounded-full bg-line md:left-[23px]"
          aria-hidden="true"
        />
        <motion.span
          className="absolute bottom-2 left-[19px] top-2 w-[2px] origin-top rounded-full bg-accent md:left-[23px]"
          style={{ scaleY: reduced ? 1 : scaleY }}
          aria-hidden="true"
        />
        <ol className="relative space-y-6">
          {experience.map((item) => (
            <TimelineItem
              key={item.id}
              item={item}
              open={openId === item.id}
              onToggle={() => setOpenId((cur) => (cur === item.id ? null : item.id))}
            />
          ))}
        </ol>
      </div>
    </Section>
  );
}
