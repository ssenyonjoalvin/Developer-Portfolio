import { BookOpen, GraduationCap } from 'lucide-react';
import { education } from '../data/education';
import { profile } from '../data/profile';
import { Reveal } from '../motion/Reveal';
import { Chip } from '../components/ui/Chip';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';

export function Education() {
  return (
    <Section id="education" className="bg-surface/40">
      <SectionHeader copy={profile.sections.education} id="education-title" />
      <div className="grid gap-6 lg:grid-cols-2">
        {education.map((e) => (
          <Reveal key={e.degree} className="card flex gap-4 p-6 md:p-7">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-ink">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold">{e.degree}</h3>
                <span className="font-mono text-xs text-muted">{e.period}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{e.school}</p>
              {e.detail && <p className="mt-3 text-sm font-semibold text-accent-ink">{e.detail}</p>}
            </div>
          </Reveal>
        ))}

        {education[0]?.coursework && (
          <Reveal delay={0.1} className="card p-6 md:p-7">
            <div className="flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-accent-ink" aria-hidden="true" />
              <h3 className="text-lg font-semibold">Relevant coursework</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {education[0].coursework.map((c) => (
                <li key={c}>
                  <Chip className="text-[11.5px] text-ink">{c}</Chip>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
