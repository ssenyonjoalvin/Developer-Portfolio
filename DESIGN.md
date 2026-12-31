# Design system

Layout follows the reference (sticky nav with Download CV, hero with photo and floating cards,
"Get to know me" facts card, skill chips, project cards, education, closing call to action).
The visual theme is black and grey with one accent.

## Tokens

Defined as RGB triplets in `src/styles/index.css` and exposed as Tailwind colours in `tailwind.config.js`.

| Token | Dark (default) | Light | Use |
|-------|----------------|-------|-----|
| `bg` | `#0B0B0C` | `#FAFAF9` | Page background |
| `surface` | `#141416` | `#FFFFFF` | Cards |
| `raised` | `#1C1C1F` | `#F4F4F5` | Inputs, chips, nested surfaces |
| `line` | `#2A2A2E` | `#DEDEE2` | 1px borders |
| `ink` | `#EDEDED` | `#141416` | Body text |
| `muted` | `#9A9AA0` | `#52525B` | Secondary text |
| `accent` | `#F5B301` | `#F5B301` | Fills: primary buttons, eyebrow dashes, active nav |
| `accent-ink` | `#F5B301` | `#8A5A00` | Accent used as text (darker in light theme for AA contrast) |
| `on-accent` | `#0B0B0C` | `#0B0B0C` | Text on amber fills |
| `success` / `danger` | green / red | darker variants | Status dot, form feedback |

## Type

- Headings: Space Grotesk (variable), tight tracking.
- Body: Inter (variable).
- Code, eyebrow labels, chips: JetBrains Mono.
- All fonts are self-hosted via `@fontsource-variable` (no third-party requests).

## Rules

- One accent only. Use it sparingly: current nav item, primary buttons, eyebrow dashes, key hover states.
- Cards: `rounded-card` (14px), 1px `line` border, `surface` background, soft lift on hover.
- Section header: amber-dashed eyebrow, title with the last word(s) in `accent-ink`, optional intro on the right.
- No gradients-everywhere, no stock illustrations, no emoji in UI text.
- Focus: 2px amber outline with 3px offset on every interactive element.

## Motion

- Animate only `transform` and `opacity` (exception: the experience accordion animates height).
- Entrances: fade and rise 24px, 0.6s, ease `[0.22, 1, 0.36, 1]`, once only.
- Pointer effects (cursor, tilt ≤ 6°, magnetic buttons, spotlight) only on `(hover: hover) and (pointer: fine)`.
- `prefers-reduced-motion: reduce` disables Lenis, the intro, typewriter, bobbing, tilt, marquee and
  scroll-linked effects; content renders in its final state.
- Mouse handlers are throttled with `requestAnimationFrame`.

## Reusable pieces

- Hooks: `useMagnetic(ref)`, `useTilt(ref)`, `usePointerEffects()`, `useActiveSection()`, `useTheme()`, `useKonami()`.
- Motion wrappers: `Reveal`, `CountUp`, `Typewriter`, `LenisProvider`.
- UI: `Button` (primary / ghost, magnetic), `Chip`, `Section`, `SectionHeader`, `BrandIcon`, `TerminalCard`.
