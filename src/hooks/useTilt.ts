import type { PointerEvent, RefObject } from 'react';
import { useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { usePointerEffects } from './useMediaQuery';

/**
 * 3D tilt with glare and a cursor-following spotlight border.
 * Returns props for the card and motion values for overlay layers.
 */
export function useTilt<T extends HTMLElement>(ref: RefObject<T | null>, maxDeg = 6) {
  const enabled = usePointerEffects();
  const px = useMotionValue(0.5); // 0..1 across the card
  const py = useMotionValue(0.5);
  const spring = { stiffness: 160, damping: 18, mass: 0.5 };
  const rotateX = useSpring(useTransform(py, [0, 1], [maxDeg, -maxDeg]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxDeg, maxDeg]), spring);
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgb(255 255 255 / 0.07), transparent 45%)`;
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${gx} ${gy}, rgb(var(--accent) / 0.55), transparent 70%)`;

  const onPointerMove = (e: PointerEvent<T>) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return {
    enabled,
    cardProps: {
      onPointerMove,
      onPointerLeave,
      style: enabled ? { rotateX, rotateY, transformPerspective: 900 } : undefined,
    },
    glare,
    spotlight,
  };
}
