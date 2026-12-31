import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently in the middle band of the viewport.
 * Sections below the hero are lazy-loaded, so a MutationObserver attaches to them as they mount.
 */
export function useActiveSection(ids: string[], enabled = true): string {
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!enabled) return;
    const observed = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    const attach = () => {
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.add(el);
          io.observe(el);
        }
      }
      return observed.size === ids.length;
    };
    let mo: MutationObserver | null = null;
    if (!attach()) {
      mo = new MutationObserver(() => {
        if (attach()) mo?.disconnect();
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
    return () => {
      io.disconnect();
      mo?.disconnect();
    };
  }, [ids, enabled]);

  return enabled ? active : '';
}
