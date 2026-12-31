import { useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface TypewriterProps {
  words: string[];
  className?: string;
  typeMs?: number;
  deleteMs?: number;
  holdMs?: number;
  start?: boolean;
}

/**
 * Cycles through `words` with a typing effect. Screen readers get the full list once
 * (visually hidden); the animated text is aria-hidden. Pauses while the tab is hidden.
 */
export function Typewriter({
  words,
  className,
  typeMs = 70,
  deleteMs = 35,
  holdMs = 1600,
  start = true,
}: TypewriterProps) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [tick, setTick] = useState(0); // forces a re-check while the tab is hidden

  useEffect(() => {
    if (reduced || !start) return;
    const word = words[index % words.length];
    let delay = deleting ? deleteMs : typeMs;
    if (!deleting && text === word) delay = holdMs;
    if (deleting && text === '') delay = 300;

    const id = window.setTimeout(() => {
      if (document.hidden) return setTick((n) => n + 1); // wait without progressing
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [text, deleting, index, tick, words, typeMs, deleteMs, holdMs, reduced, start]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">
        {reduced ? words[0] : text}
        <span className="ml-0.5 inline-block w-[2px] animate-blink bg-accent align-middle">
          &nbsp;
        </span>
      </span>
    </span>
  );
}
