import { motion, useReducedMotion } from 'framer-motion';
import { Code2, GraduationCap, Mail, MapPin, Sparkles, User } from 'lucide-react';
import aboutLg from '../assets/images/alvin-about-720.webp';
import aboutSm from '../assets/images/alvin-about-400.webp';
import { profile } from '../data/profile';
import type { AboutIcon } from '../types';
import { CountUp } from '../motion/CountUp';
import { Reveal } from '../motion/Reveal';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';

const icons: Record<AboutIcon, typeof User> = {
  user: User,
  mail: Mail,
  pin: MapPin,
  grad: GraduationCap,
  code: Code2,
  spark: Sparkles,
};

export function About() {
  const { about, sections, name } = profile;
  const reduced = useReducedMotion();

  return (
    <Section id="about">
      <SectionHeader copy={sections.about} id="about-title" />

      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        {/* Photo with clip-path reveal */}
        <div className="relative mx-auto w-full max-w-sm self-start lg:max-w-none">
          <motion.div
            className="relative overflow-hidden rounded-card border border-line"
            initial={reduced ? false : { clipPath: 'inset(100% 0% 0% 0% round 14px)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 14px)' }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
          >
            <img
              src={aboutLg}
              srcSet={`${aboutSm} 400w, ${aboutLg} 720w`}
              sizes="(min-width: 1024px) 420px, 90vw"
              width={720}
              height={900}
              loading="lazy"
              decoding="async"
              alt={`${name} standing outdoors, smiling`}
              className="aspect-[4/5] h-full w-full object-cover"
            />
          </motion.div>
          <div
            className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-card border border-accent/40"
            aria-hidden="true"
          />
        </div>

        <div>
          <Reveal className="space-y-4 leading-relaxed text-muted">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="card mt-8 grid gap-x-6 gap-y-5 p-6 sm:grid-cols-2">
            {about.facts.map((f) => {
              const Icon = icons[f.icon];
              return (
                <div key={f.label} className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-ink">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted">{f.label}</p>
                    <p className="break-words text-sm font-medium">{f.value}</p>
                    {f.sub && <p className="text-xs text-muted">{f.sub}</p>}
                  </div>
                </div>
              );
            })}
          </Reveal>

          <Reveal delay={0.15} className="mt-6 grid grid-cols-3 gap-3">
            {about.stats.map((s) => (
              <div key={s.label} className="card p-4 text-center sm:p-5">
                <p className="font-display text-2xl font-bold text-accent-ink sm:text-3xl">
                  {s.prefix}
                  <CountUp to={s.value} from={s.from ?? 0} />
                  {s.suffix}
                </p>
                <p className="mt-1 text-xs text-muted">{s.label}</p>
                {s.hint && (
                  <p className="mt-1 hidden font-mono text-[10px] text-muted/80 sm:block">
                    {s.hint}
                  </p>
                )}
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
