import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { ease } from '../../motion/variants';

interface Props {
  show: boolean;
  name: string;
  onDone: () => void;
}

/** ~1.2s name reveal on first visit per session. Click, tap or any key skips it. */
export function IntroReveal({ show, name, onDone }: Props) {
  useEffect(() => {
    if (!show) return;
    const id = window.setTimeout(onDone, 1300);
    const skip = () => onDone();
    window.addEventListener('keydown', skip);
    window.addEventListener('pointerdown', skip);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
    };
  }, [show, onDone]);

  const letters = Array.from(name);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-bg"
          exit={{ opacity: 0, transition: { duration: 0.45, ease } }}
          aria-hidden="true"
        >
          <div className="overflow-hidden">
            <div className="flex font-display text-4xl font-bold tracking-tight sm:text-6xl">
              {letters.map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.55, ease, delay: 0.03 * i }}
                  className={i >= letters.length - 5 ? 'text-accent' : undefined}
                >
                  {ch === ' ' ? ' ' : ch}
                </motion.span>
              ))}
            </div>
          </div>
          <motion.div
            className="mt-5 h-[2px] w-40 origin-left bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.25 }}
          />
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            Press any key to skip
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
