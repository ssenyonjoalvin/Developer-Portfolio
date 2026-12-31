import { motion } from 'framer-motion';
import { useRef, type MouseEvent, type ReactNode, type Ref } from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';
import { cn } from '../../lib/utils';

type Variant = 'primary' | 'ghost';

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors duration-200 select-none disabled:opacity-60';
const variants: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent/90 shadow-glow',
  ghost: 'border border-line bg-surface/60 text-ink hover:border-accent/60 hover:text-accent-ink',
};

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  /** Lean toward the cursor on hover (pointer devices only). */
  magnetic?: boolean;
  className?: string;
  /** When set, renders an <a>. */
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  'aria-label'?: string;
}

/** Primary / ghost button. Renders <a> when `href` is set, otherwise <button>. */
export function Button({
  children,
  variant = 'primary',
  magnetic = true,
  className,
  href,
  type = 'button',
  ...rest
}: ButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const mag = useMagnetic(ref, magnetic ? 0.25 : 0);
  const cls = cn(base, variants[variant], className);
  const motionProps = magnetic
    ? { style: mag.style, onPointerMove: mag.onPointerMove, onPointerLeave: mag.onPointerLeave }
    : {};

  if (href !== undefined) {
    const { download, target, rel, onClick } = rest;
    return (
      <motion.a
        ref={ref as Ref<HTMLAnchorElement>}
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={rest['aria-label']}
        className={cls}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button
      ref={ref as Ref<HTMLButtonElement>}
      type={type}
      disabled={rest.disabled}
      onClick={rest.onClick}
      aria-label={rest['aria-label']}
      className={cls}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
