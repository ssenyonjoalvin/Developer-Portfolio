import { animate, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Info } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { profile } from '../data/profile';
import { featuredProjects, getProject } from '../data/projects';
import { useLenis } from '../motion/lenis-context';
import { Reveal } from '../motion/Reveal';
import { consumeCard } from '../motion/sharedElement';
import { FlowDiagram } from '../components/diagrams/FlowDiagram';
import { Chip } from '../components/ui/Chip';
import NotFound from './NotFound';

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal
      as="section"
      className="grid gap-4 border-t border-line py-10 md:grid-cols-[220px_1fr] md:gap-10 md:py-14"
    >
      <h2 className="eyebrow eyebrow-solo self-start">{title}</h2>
      <div className="leading-relaxed text-muted">{children}</div>
    </Reveal>
  );
}

export default function ProjectDetail() {
  const { slug = '' } = useParams();
  const project = getProject(slug);
  const header = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    if (project) document.title = `${project.title} · Case study · ${profile.name}`;
    return () => {
      document.title = `${profile.name} · ${profile.title}`;
    };
  }, [project]);

  // Shared-element FLIP: animate a surface "ghost" from the clicked card to this header.
  useLayoutEffect(() => {
    const from = consumeCard(slug);
    lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    if (!from || reduced || !header.current || !ghost.current) return;
    const to = header.current.getBoundingClientRect();
    const g = ghost.current;
    Object.assign(g.style, {
      left: `${to.left}px`,
      top: `${to.top}px`,
      width: `${to.width}px`,
      height: `${to.height}px`,
      display: 'block',
    });
    const content = header.current;
    content.style.opacity = '0';
    const controls = animate(
      g,
      {
        x: [from.left - to.left, 0],
        y: [from.top - to.top, 0],
        scaleX: [from.width / to.width, 1],
        scaleY: [from.height / to.height, 1],
      },
      { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    );
    controls.then(() => {
      animate(content, { opacity: [0, 1] }, { duration: 0.25 });
      animate(g, { opacity: [1, 0] }, { duration: 0.3 }).then(() => (g.style.display = 'none'));
    });
    return () => {
      // Never leave the header hidden if the effect is torn down mid-animation.
      controls.stop();
      content.style.opacity = '';
      g.style.display = 'none';
    };
  }, [slug, reduced, lenis]);

  if (!project || !project.caseStudy) return <NotFound />;
  const cs = project.caseStudy;
  const idx = featuredProjects.findIndex((p) => p.slug === slug);
  const next = featuredProjects[(idx + 1) % featuredProjects.length];

  return (
    <article className="pb-10 pt-24 md:pt-28">
      {/* FLIP ghost (transform-only animation) */}
      <div
        ref={ghost}
        aria-hidden="true"
        className="pointer-events-none fixed z-40 hidden origin-top-left rounded-card border border-line bg-surface"
      />

      <div className="container">
        <Link
          to={{ pathname: '/', hash: '#projects' }}
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
        </Link>

        <motion.header ref={header} className="card relative mt-6 overflow-hidden p-6 md:p-10">
          <div
            className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-wrap items-center gap-3">
            <Chip className="text-accent-ink">{project.category}</Chip>
            {project.badge && <span className="font-mono text-xs text-muted">{project.badge}</span>}
          </div>
          <h1 className="relative mt-4 text-4xl font-bold md:text-6xl">{project.title}</h1>
          <p className="relative mt-4 max-w-3xl text-lg leading-relaxed text-muted">
            {project.summary}
          </p>
          <div className="relative mt-6 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
          {project.links && project.links.length > 0 && (
            <div className="relative mt-6 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent"
                >
                  {l.label} <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </motion.header>

        {cs.note && (
          <p className="mt-4 flex items-start gap-2 text-xs text-muted">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {cs.note}
          </p>
        )}

        <div className="mt-10">
          <Block title="Problem">
            <p>{cs.problem}</p>
          </Block>
          <Block title="Role">
            <p>{cs.role}</p>
          </Block>
          <Reveal as="section" className="border-t border-line py-10 md:py-14">
            <div className="grid gap-4 md:grid-cols-[220px_1fr] md:gap-10">
              <h2 className="eyebrow eyebrow-solo self-start">Architecture</h2>
              <p className="leading-relaxed text-muted">{cs.architecture}</p>
            </div>
            <div className="mt-10">
              <FlowDiagram k={cs.diagram} />
            </div>
          </Reveal>
          {project.images && project.images.length > 0 && (
            <Block title="Screens">
              <div className="grid gap-6 sm:grid-cols-2">
                {project.images.map((img) => (
                  <figure key={img.small}>
                    <img
                      src={img.small}
                      srcSet={`${img.small} 480w, ${img.large} 960w`}
                      sizes="(min-width: 768px) 320px, (min-width: 640px) 45vw, 90vw"
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      decoding="async"
                      alt={img.alt}
                      className="h-auto w-full rounded-xl border border-line"
                    />
                    {img.caption && (
                      <figcaption className="mt-2 text-sm text-muted">{img.caption}</figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </Block>
          )}
          <Block title="Stack">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <li key={t}>
                  <Chip className="text-ink">{t}</Chip>
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Challenges & decisions">
            <ul className="grid gap-4 sm:grid-cols-2">
              {cs.decisions.map((d) => (
                <li key={d.title} className="card p-5">
                  <h3 className="font-display text-base font-semibold text-ink">{d.title}</h3>
                  <p className="mt-2 text-sm">{d.text}</p>
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Outcome">
            <p className="text-ink">{cs.outcome}</p>
          </Block>
        </div>

        {next && next.slug !== slug && (
          <Link
            to={`/projects/${next.slug}`}
            data-cursor="view"
            className="group card mt-6 flex items-center justify-between gap-4 p-6 transition-colors hover:border-accent/50 md:p-8"
          >
            <span>
              <span className="eyebrow">Next project</span>
              <span className="mt-2 block font-display text-2xl font-bold md:text-3xl">
                {next.title}
              </span>
            </span>
            <ArrowRight
              className="h-6 w-6 text-accent-ink transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </article>
  );
}
