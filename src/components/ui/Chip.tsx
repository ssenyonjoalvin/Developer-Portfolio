import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-line bg-raised px-3 py-1 font-mono text-[11px] text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
