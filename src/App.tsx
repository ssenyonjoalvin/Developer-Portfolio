import { useReducedMotion } from 'framer-motion';
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { CustomCursor } from './components/effects/CustomCursor';
import { IntroReveal } from './components/effects/IntroReveal';
import { ScrollProgress } from './components/effects/ScrollProgress';
import { SpotlightBackground } from './components/effects/SpotlightBackground';
import { useToast } from './components/effects/toast-context';
import { Footer } from './components/ui/Footer';
import { Nav } from './components/ui/Nav';
import { profile } from './data/profile';
import { useKonami } from './hooks/useKonami';
import { SiteContext, type SiteActions } from './lib/site-context';
import { IntroContext } from './motion/intro-context';
import { scrollToTarget, useLenis } from './motion/lenis-context';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

// Loaded on first use only, to keep them off the critical path.
const CommandPalette = lazy(() => import('./components/effects/CommandPalette'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));

const INTRO_KEY = 'intro-seen';

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const lenis = useLenis();
  const toast = useToast();
  const reduced = useReducedMotion();

  // Intro plays once per session, only on the home page, never under reduced motion.
  const [introDone, setIntroDone] = useState(() => {
    try {
      return reduced || location.pathname !== '/' || sessionStorage.getItem(INTRO_KEY) === '1';
    } catch {
      return true;
    }
  });
  const finishIntro = useCallback(() => {
    setIntroDone(true);
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* ignore */
    }
  }, []);

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false);
  const openPalette = useCallback(() => {
    setPaletteLoaded(true);
    setPaletteOpen(true);
  }, []);

  const goToSection = useCallback(
    (id: string) => {
      if (location.pathname === '/') scrollToTarget(lenis, id === 'home' ? 0 : id);
      else navigate({ pathname: '/', hash: id === 'home' ? '' : `#${id}` });
    },
    [location.pathname, lenis, navigate],
  );

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast('Copied');
    } catch {
      toast(profile.email);
    }
  }, [toast]);

  const actions = useMemo<SiteActions>(
    () => ({ goToSection, copyEmail, openPalette }),
    [goToSection, copyEmail, openPalette],
  );

  // Ctrl/Cmd + K toggles the command palette.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteLoaded(true);
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Home: honour #hash after navigation (e.g. from a case-study page). Other routes manage their own scroll.
  useEffect(() => {
    if (location.pathname !== '/') return;
    if (!location.hash) {
      if (location.key !== 'default') scrollToTarget(lenis, 0, true);
      return;
    }
    // Sections below the hero load lazily, so wait (up to ~3s) for the target to exist.
    const id = location.hash.slice(1);
    let tries = 0;
    let t = 0;
    const attempt = () => {
      if (document.getElementById(id)) scrollToTarget(lenis, id, true);
      else if (tries++ < 60) t = window.setTimeout(attempt, 50);
    };
    t = window.setTimeout(attempt, 50);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash, location.key, lenis]);

  // Lock scrolling while the intro is visible.
  useEffect(() => {
    if (introDone) return;
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = '';
    };
  }, [introDone, lenis]);

  // Easter egg: Konami code or typing "java" fires an amber particle burst.
  const egg = useCallback(() => {
    import('./components/effects/particles').then((m) => m.burst());
  }, []);
  useKonami(egg);

  return (
    <SiteContext.Provider value={actions}>
      <IntroContext.Provider value={introDone}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <IntroReveal show={!introDone} name={profile.name} onDone={finishIntro} />
        <ScrollProgress />
        <SpotlightBackground />
        <CustomCursor />
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        {paletteLoaded && (
          <Suspense fallback={null}>
            <CommandPalette
              open={paletteOpen}
              onClose={() => setPaletteOpen(false)}
              goToSection={goToSection}
              copyEmail={copyEmail}
            />
          </Suspense>
        )}
      </IntroContext.Provider>
    </SiteContext.Provider>
  );
}
