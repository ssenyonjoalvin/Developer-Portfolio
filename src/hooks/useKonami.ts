import { useEffect } from 'react';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];
const WORD = 'java';

/** Fires `onTrigger` after the Konami code or after typing "java" outside form fields. */
export function useKonami(onTrigger: () => void) {
  useEffect(() => {
    let seq: string[] = [];
    let typed = '';
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      seq = [...seq, key].slice(-KONAMI.length);
      typed = (typed + (key.length === 1 ? key : ' ')).slice(-WORD.length);
      if (seq.join() === KONAMI.join() || typed === WORD) {
        seq = [];
        typed = '';
        onTrigger();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onTrigger]);
}
