import { useSyncExternalStore } from 'react';

/** Subscribes to a CSS media query. SSR-safe default is `false`. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True when the user asked the OS to reduce motion. */
export const useReducedMotionPref = () => useMediaQuery('(prefers-reduced-motion: reduce)');

/** True on devices with a precise pointer that can hover (mouse / trackpad). */
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)');

/**
 * Rich pointer effects (custom cursor, tilt, magnetic buttons, spotlight) only run
 * on fine-pointer devices when the user has not asked for reduced motion.
 */
export function usePointerEffects(): boolean {
  const reduced = useReducedMotionPref();
  const fine = useFinePointer();
  return fine && !reduced;
}
