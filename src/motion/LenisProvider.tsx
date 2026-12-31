import Lenis from 'lenis';
import { useEffect, useState, type ReactNode } from 'react';
import { useReducedMotionPref } from '../hooks/useMediaQuery';
import { LenisContext } from './lenis-context';

/**
 * Inertial smooth scrolling. Disabled under prefers-reduced-motion.
 * Touch scrolling stays native (Lenis only smooths wheel input by default).
 * Lenis' autoRaf runs on requestAnimationFrame, which browsers pause in hidden tabs.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionPref();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;
    const instance = new Lenis({
      autoRaf: true,
      duration: 1.1,
      anchors: true, // offset comes from CSS scroll-padding-top
      prevent: (node) => node.closest('[data-lenis-prevent]') !== null,
    });
    // Syncing an external, imperatively created instance into React state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);
    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
