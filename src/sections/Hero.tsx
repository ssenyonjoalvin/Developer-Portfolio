import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import type { PointerEvent, ReactNode } from 'react';
import heroLg from '../assets/images/alvin-hero-640.webp';
import heroSm from '../assets/images/alvin-hero-400.webp';
import { profile } from '../data/profile';
import { usePointerEffects } from '../hooks/useMediaQuery';
import { useSite } from '../lib/site-context';
import { useIntroDone } from '../motion/intro-context';
import { Typewriter } from '../motion/Typewriter';
import { fadeUp, stagger } from '../motion/variants';
import { Button } from '../components/ui/Button';
import { SocialIcon } from '../components/ui/SocialIcon';
import { TerminalCard } from '../components/ui/TerminalCard';

/** Floating element that bobs gently; static under reduced motion. */
function Bob({
  children,
  className,
  delay = 0,
  amp = 8,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  amp?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={reduced ? undefined : { y: [0, -amp, 0] }}
      transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const { hero, firstName, status, socials, name } = profile;
  const introDone = useIntroDone();
  const { goToSection } = useSite();
  const pointer = usePointerEffects();

  // Portrait parallax tilt that follows the mouse across the hero.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 120, damping: 20, mass: 0.6 };
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-7, 7]), spring);
  const rotateX = useSpring(useTransform(my, [-1, 1], [6, -6]), spring);
  const shiftX = useSpring(useTransform(mx, [-1, 1], [-10, 10]), spring);
  const shiftY = useSpring(useTransform(my, [-1, 1], [-8, 8]), spring);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (!pointer) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const github = socials.find((s) => s.key === 'github')!;
  const linkedin = socials.find((s) => s.key === 'linkedin')!;

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative overflow-hidden pb-16 pt-28 outline-none md:pb-24 md:pt-36"
    >
      <div className="container grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        {/* Copy */}
        <motion.div
          variants={stagger(0.09)}
          initial="hidden"
          animate={introDone ? 'show' : 'hidden'}
          className="order-2 lg:order-1"
        >
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            {status}
          </motion.p>

          <motion.h1
            id="home-title"
            variants={fadeUp}
            className="mt-6 text-5xl font-bold leading-[1.02] sm:text-6xl md:text-7xl"
          >
            {hero.greeting} <span className="text-accent-ink">{firstName}</span>
            <span className="sr-only">, {profile.title}</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-5 h-7 font-mono text-base text-ink sm:text-lg">
            <span className="text-muted">&gt; </span>
            <Typewriter words={hero.roles} start={introDone} />
          </motion.p>

          <motion.p variants={fadeUp} className="mt-4 text-sm font-medium text-muted">
            {hero.subLine}
          </motion.p>

          <motion.p variants={fadeUp} className="mt-5 max-w-xl leading-relaxed text-muted">
            {hero.paragraph}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                goToSection('projects');
              }}
            >
              View Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                goToSection('contact');
              }}
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact Me
            </Button>
            <div className="ml-1 flex items-center gap-2">
              {[github, linkedin].map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} on ${s.label}`}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-surface text-muted transition-colors hover:border-accent/60 hover:text-ink"
                >
                  <SocialIcon k={s.key} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 max-w-xl">
            <TerminalCard start={introDone} />
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <motion.div
          className="relative order-1 mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:order-2"
          // Scale only (no opacity fade): the portrait is the LCP element and must paint immediately.
          initial={{ scale: 0.94 }}
          animate={{ scale: introDone ? 1 : 0.94 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          style={{ perspective: 900 }}
        >
          <motion.div style={{ rotateX, rotateY }} className="relative aspect-square">
            {/* Pulsing amber ring */}
            <div
              className="absolute -inset-3 animate-pulse-ring rounded-full border-2 border-accent/70"
              aria-hidden="true"
            />
            <div
              className="absolute -inset-8 rounded-full bg-accent/10 blur-3xl"
              aria-hidden="true"
            />
            <motion.img
              style={{ x: shiftX, y: shiftY }}
              src={heroLg}
              srcSet={`${heroSm} 400w, ${heroLg} 640w`}
              sizes="(min-width: 640px) 400px, 340px"
              width={640}
              height={640}
              alt={`Portrait of ${name}, smiling, wearing a light blue shirt`}
              fetchPriority="high"
              decoding="async"
              className="relative h-full w-full scale-[1.04] rounded-full border border-line object-cover"
            />
          </motion.div>

          {/* Floating cards */}
          <Bob className="absolute -left-2 top-6 sm:-left-12" delay={0}>
            <div className="card px-4 py-3 shadow-lift">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {hero.floatingCards[0].title}
              </p>
              <p className="mt-1 text-sm font-semibold">{hero.floatingCards[0].lines[0]}</p>
            </div>
          </Bob>
          <Bob className="absolute -right-3 bottom-4 sm:-right-8" delay={1.2}>
            <div className="card px-4 py-3 shadow-lift">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {hero.floatingCards[1].title}
              </p>
              <ul className="mt-1 text-sm font-semibold leading-5">
                {hero.floatingCards[1].lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </Bob>

          {/* Bobbing tags */}
          {hero.floatingTags.map((tag, i) => {
            const spots = [
              'right-2 top-0',
              '-left-2 bottom-24 sm:-left-6',
              'right-[-1.25rem] top-1/2 hidden sm:block',
              'left-1/3 -bottom-4',
            ];
            return (
              <Bob key={tag} className={`absolute ${spots[i]}`} delay={0.5 + i * 0.7} amp={6}>
                <span className="inline-block rounded-full border border-accent/40 bg-bg/90 px-3 py-1 font-mono text-[11px] text-accent-ink backdrop-blur">
                  {tag}
                </span>
              </Bob>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
