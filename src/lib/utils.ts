/** Joins class names, skipping falsy values. */
export const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(' ');

/** Resolves a file in /public against the configured base path (Vercel "/" or GitHub Pages "/repo/"). */
export const publicUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
