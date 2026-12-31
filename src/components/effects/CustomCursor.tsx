import { useEffect, useRef, useState } from 'react';
import { usePointerEffects } from '../../hooks/useMediaQuery';

/**
 * Desktop-only cursor: a dot that tracks exactly and a ring that trails it.
 * The ring grows over links/buttons and shows "View" over elements with data-cursor="view".
 * Not rendered on touch devices or under reduced motion; the native cursor is restored then.
 */
export function CustomCursor() {
  const enabled = usePointerEffects();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'default' | 'link' | 'view'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    let mx = -100;
    let my = -100;
    let rx = mx;
    let ry = my;
    let frame = 0;

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = Math.abs(mx - rx) + Math.abs(my - ry) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);
      if (!frame) frame = requestAnimationFrame(loop);
      const t = e.target as Element | null;
      if (t?.closest('[data-cursor="view"]')) setMode('view');
      else if (t?.closest('a, button, [role="button"], input, textarea, label, summary'))
        setMode('link');
      else setMode('default');
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  // Ring is a fixed 72px circle; size changes are done with scale (transform only).
  const scale = mode === 'view' ? 1 : mode === 'link' ? 0.6 : 0.42;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-200 ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div ref={dot} className="absolute left-0 top-0 will-change-transform">
        <div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-accent" />
      </div>
      <div ref={ring} className="absolute left-0 top-0 will-change-transform">
        <div
          className={`-ml-9 -mt-9 flex h-[72px] w-[72px] items-center justify-center rounded-full border font-mono text-[10px] uppercase tracking-widest text-on-accent transition-[transform,background-color,border-color] duration-300 ease-out ${
            mode === 'view' ? 'border-accent bg-accent' : 'border-accent/70 bg-transparent'
          }`}
          style={{ transform: `scale(${scale})` }}
        >
          {mode === 'view' && 'View'}
        </div>
      </div>
    </div>
  );
}
