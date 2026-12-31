import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { terminalLines, terminalTitle, type Tone } from '../../data/terminal';
import { cn } from '../../lib/utils';

const toneClass: Record<Tone, string> = {
  kw: 'text-[#C792EA]',
  ann: 'text-accent-ink',
  str: 'text-[#9ECE6A]',
  cm: 'text-muted',
  fn: 'text-[#7AA2F7]',
  ok: 'text-success',
  txt: 'text-ink',
};

// Character offset where each token starts (each line also counts one newline).
const offsets: number[][] = [];
let cursor = 0;
for (const line of terminalLines) {
  offsets.push(line.map(([t]) => (cursor += t.length) - t.length));
  cursor += 1;
}
const total = cursor;

/**
 * Types out a short Java snippet. Every character is always rendered (untyped ones are
 * transparent), so the card never changes size and causes no layout shift.
 */
export function TerminalCard({ start, className }: { start: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced || !start || !inView) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setCount((c) => {
        if (c >= total) {
          window.clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 24);
    return () => window.clearInterval(id);
  }, [start, inView, reduced]);

  const shown = reduced ? total : count;

  return (
    <div ref={ref} className={cn('dark card overflow-hidden text-ink shadow-lift', className)}>
      <div className="flex items-center gap-2 border-b border-line bg-raised/60 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-2 font-mono text-[11px] text-muted">{terminalTitle}</span>
      </div>
      <p className="sr-only">
        Example: a Java entity annotated with @AiQueryable, and a plain-language question sent to
        /ai-query/ask, which is validated into a query plan and run as a Criteria query.
      </p>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[11.5px] leading-6 sm:text-xs">
        <code aria-hidden="true">
          {terminalLines.map((line, li) => {
            const out = line.map(([text, tone], ti) => {
              const visible = Math.max(0, Math.min(text.length, shown - offsets[li][ti]));
              return (
                <span key={ti} className={toneClass[tone]}>
                  {text.slice(0, visible)}
                  <span className="opacity-0">{text.slice(visible)}</span>
                </span>
              );
            });
            return (
              <span key={li} className="block min-h-6 whitespace-pre">
                {out}
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
