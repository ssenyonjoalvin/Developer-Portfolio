import { AnimatePresence, motion } from 'framer-motion';
import { Command, Download, Menu, X } from 'lucide-react';
import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useSite } from '../../lib/site-context';
import { cn, publicUrl } from '../../lib/utils';
import { ThemeToggle } from '../effects/ThemeToggle';
import { Button } from './Button';

export function Nav() {
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const ids = useMemo(() => ['home', ...profile.nav.map((n) => n.id)], []);
  const active = useActiveSection(ids, onHome);
  const { goToSection, openPalette } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    goToSection(id);
  };

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300',
        scrolled || open
          ? 'border-b border-line bg-bg/80 backdrop-blur-md'
          : 'border-b border-transparent',
      )}
    >
      <nav aria-label="Primary" className="container flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={(e) => {
            if (onHome) go('home')(e);
          }}
          className="font-display text-lg font-bold tracking-tight"
          aria-label={`${profile.name}, home`}
        >
          {profile.firstName.toUpperCase()}
          <span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {profile.nav.map((item) => (
            <li key={item.id}>
              <a
                href={`${import.meta.env.BASE_URL}#${item.id}`}
                onClick={go(item.id)}
                aria-current={active === item.id ? 'location' : undefined}
                className={cn(
                  'relative rounded-lg px-3 py-2 text-sm transition-colors',
                  active === item.id ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="hidden h-10 items-center gap-2 rounded-xl border border-line bg-surface px-3 font-mono text-[11px] text-muted transition-colors hover:text-ink sm:flex"
            aria-label="Open command palette"
            aria-keyshortcuts="Control+K Meta+K"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            {isMac ? '⌘K' : 'Ctrl K'}
          </button>
          <ThemeToggle />
          <Button
            href={publicUrl(profile.cvPath)}
            download
            className="hidden px-4 py-2.5 md:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </Button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-line bg-bg/95 backdrop-blur-md lg:hidden"
          >
            <ul className="container flex flex-col py-3">
              {profile.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`${import.meta.env.BASE_URL}#${item.id}`}
                    onClick={go(item.id)}
                    className={cn(
                      'block rounded-lg px-3 py-3 text-base',
                      active === item.id ? 'text-accent-ink' : 'text-ink',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 px-3 pb-2">
                <Button
                  href={publicUrl(profile.cvPath)}
                  download
                  magnetic={false}
                  className="w-full"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download CV
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
