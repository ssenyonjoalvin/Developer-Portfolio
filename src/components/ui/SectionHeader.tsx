import type { SectionCopy } from '../../types';
import { Reveal } from '../../motion/Reveal';
import { cn } from '../../lib/utils';

interface Props {
  copy: SectionCopy;
  id?: string;
  className?: string;
  aside?: string;
}

/** Eyebrow with amber dashes, title with accent word, optional intro on the right. */
export function SectionHeader({ copy, id, className, aside }: Props) {
  const intro = aside ?? copy.intro;
  return (
    <Reveal
      className={cn(
        'mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div>
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id={id} className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
          {copy.title} {copy.accent && <span className="text-accent-ink">{copy.accent}</span>}
        </h2>
      </div>
      {intro && (
        <p className="max-w-md text-sm leading-relaxed text-muted md:text-right">{intro}</p>
      )}
    </Reveal>
  );
}
