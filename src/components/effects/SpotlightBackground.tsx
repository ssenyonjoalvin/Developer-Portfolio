import { useEffect, useRef } from 'react';
import { usePointerEffects } from '../../hooks/useMediaQuery';

/**
 * Faint dot grid plus a soft amber spotlight that follows the mouse.
 * The spotlight is a fixed blurred circle moved with transform (no repaint of the gradient),
 * updated at most once per animation frame.
 */
export function SpotlightBackground() {
  const enabled = usePointerEffects();
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    const apply = () => {
      frame = 0;
      if (spot.current) spot.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      {enabled && (
        <div
          ref={spot}
          className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full opacity-[0.10] will-change-transform"
          style={{ background: 'radial-gradient(circle, rgb(var(--accent)) 0%, transparent 65%)' }}
        />
      )}
    </div>
  );
}
