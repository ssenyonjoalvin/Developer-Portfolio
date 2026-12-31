import type { PointerEvent, RefObject } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';
import { usePointerEffects } from './useMediaQuery';

/**
 * Magnetic hover: the element leans toward the cursor.
 * Pass the element's ref; spread the returned props onto that `motion.*` element.
 */
export function useMagnetic<T extends HTMLElement>(ref: RefObject<T | null>, strength = 0.25) {
  const enabled = usePointerEffects();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  const onPointerMove = (e: PointerEvent<T>) => {
    if (!enabled || !strength || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { style: { x, y }, onPointerMove, onPointerLeave };
}
