import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface Props {
  id: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}

export function Section({ id, children, className, labelledBy }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy ?? `${id}-title`}
      className={cn('relative py-20 outline-none md:py-28', className)}
    >
      <div className="container">{children}</div>
    </section>
  );
}
