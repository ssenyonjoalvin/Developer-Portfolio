import { useSyncExternalStore } from 'react';

export type Theme = 'dark' | 'light';
const KEY = 'theme';
const listeners = new Set<() => void>();

function read(): Theme {
  return document.documentElement.classList.contains('light') ? 'light' : 'dark';
}

/** Applies a theme with a short colour cross-fade and persists it. */
export function setTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add('theme-transition');
  root.classList.toggle('light', theme === 'light');
  root.classList.toggle('dark', theme === 'dark');
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* storage unavailable (private mode) */
  }
  window.setTimeout(() => root.classList.remove('theme-transition'), 450);
  listeners.forEach((l) => l());
}

export const toggleTheme = () => setTheme(read() === 'dark' ? 'light' : 'dark');

/** Theme lives on <html> (set before paint by an inline script in index.html). */
export function useTheme(): Theme {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => 'dark',
  );
}
