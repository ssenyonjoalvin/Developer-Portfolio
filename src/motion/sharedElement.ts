// Shared-element transition between a project card and its case-study header.
// Framer's `layoutId` measures in page coordinates, so a route change that also resets
// scroll makes the element fly in from far below. Instead we record the card's viewport
// rect on click and run a FLIP (First, Last, Invert, Play) animation on the new header.

interface Snapshot {
  slug: string;
  rect: DOMRect;
  at: number;
}

let snapshot: Snapshot | null = null;

export function captureCard(slug: string, el: HTMLElement | null) {
  if (!el) return;
  snapshot = { slug, rect: el.getBoundingClientRect(), at: performance.now() };
}

/** Returns the stored rect once (consumed), only if it is fresh and for this slug. */
export function consumeCard(slug: string): DOMRect | null {
  const s = snapshot;
  snapshot = null;
  if (!s || s.slug !== slug || performance.now() - s.at > 1500) return null;
  return s.rect;
}
