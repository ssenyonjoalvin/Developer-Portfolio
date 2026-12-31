import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useRef } from 'react';
import { profile } from '../../data/profile';
import { useSite } from '../../lib/site-context';
import { SocialIcon } from './SocialIcon';

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { goToSection } = useSite();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], ['40%', '0%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line pt-14">
      <div className="container flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.tagline}</p>
        </div>
        <div className="flex items-center gap-3">
          {profile.socials.map((s) => (
            <a
              key={s.key}
              href={s.href}
              target={s.key === 'email' ? undefined : '_blank'}
              rel={s.key === 'email' ? undefined : 'noopener noreferrer'}
              aria-label={s.label}
              className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-muted transition-colors hover:border-accent/60 hover:text-ink"
            >
              <SocialIcon k={s.key} />
            </a>
          ))}
          <button
            type="button"
            onClick={() => goToSection('home')}
            className="ml-2 inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm text-muted transition-colors hover:border-accent/60 hover:text-ink"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>

      <motion.p
        aria-hidden="true"
        style={reduced ? undefined : { y, opacity }}
        className="pointer-events-none mt-10 select-none whitespace-nowrap text-center font-display text-[15vw] font-bold leading-[0.8] tracking-tighter text-ink/[0.06] md:text-[12vw]"
      >
        {profile.firstName.toUpperCase()}
        <span className="text-accent/40">.</span>
      </motion.p>

      <div className="container flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. {profile.location}.
        </p>
        <p className="font-mono">Built with React, TypeScript, Tailwind and Framer Motion.</p>
      </div>
    </footer>
  );
}
