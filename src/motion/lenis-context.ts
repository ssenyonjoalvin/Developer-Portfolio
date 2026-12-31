import { createContext, useContext } from 'react';
import type Lenis from 'lenis';

/** Must match `scroll-padding-top` in index.css. Lenis reads that CSS itself, so it gets no extra offset. */
export const NAV_OFFSET = -80;

export const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

/** Smooth-scrolls to a section id (Lenis when active, native otherwise). */
export function scrollToTarget(lenis: Lenis | null, target: string | number, immediate = false) {
  if (typeof target === 'string') {
    const el = document.getElementById(target.replace(/^#/, ''));
    if (!el) return;
    if (lenis) {
      // Lazy sections may have grown the page since Lenis last measured it; re-measure first
      // so the target is not clamped to a stale scroll limit.
      lenis.resize();
      lenis.scrollTo(el, { immediate });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET;
      window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
    }
    // Move focus for keyboard and screen-reader users without a second scroll jump.
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
    return;
  }
  if (lenis) lenis.scrollTo(target, { immediate });
  else window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
}
