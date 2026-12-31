import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  CornerDownLeft,
  Download,
  Hash,
  Mail,
  Palette,
  Search,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { profile } from '../../data/profile';
import { publicUrl } from '../../lib/utils';
import { toggleTheme } from '../../hooks/useTheme';
import { BrandIcon } from '../ui/BrandIcon';

export interface PaletteActions {
  goToSection: (id: string) => void;
  copyEmail: () => void;
}

interface Command {
  id: string;
  label: string;
  group: 'Navigate' | 'Links' | 'Actions';
  icon: ReactNode;
  run: () => void;
}

interface Props extends PaletteActions {
  open: boolean;
  onClose: () => void;
}

const openExternal = (href: string) => window.open(href, '_blank', 'noopener,noreferrer');

/** Ctrl/Cmd + K palette: jump to sections, open profiles, email, CV, theme. Fully keyboard-driven. */
export default function CommandPalette({ open, ...rest }: Props) {
  return <AnimatePresence>{open && <PaletteDialog {...rest} />}</AnimatePresence>;
}

/** Mounted only while open, so query and selection reset on every open without effects. */
function PaletteDialog({ onClose, goToSection, copyEmail }: Omit<Props, 'open'>) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  const commands = useMemo<Command[]>(() => {
    const gh = profile.socials.find((s) => s.key === 'github')!;
    const li = profile.socials.find((s) => s.key === 'linkedin')!;
    return [
      {
        id: 'home',
        label: 'Home',
        group: 'Navigate',
        icon: <Hash className="h-4 w-4" />,
        run: () => goToSection('home'),
      },
      ...profile.nav.map<Command>((n) => ({
        id: n.id,
        label: n.label,
        group: 'Navigate',
        icon: <Hash className="h-4 w-4" />,
        run: () => goToSection(n.id),
      })),
      {
        id: 'github',
        label: 'Open GitHub',
        group: 'Links',
        icon: <BrandIcon name="siGithub" />,
        run: () => openExternal(gh.href),
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn',
        group: 'Links',
        icon: <BrandIcon name="linkedin" />,
        run: () => openExternal(li.href),
      },
      {
        id: 'email',
        label: 'Send an email',
        group: 'Links',
        icon: <Mail className="h-4 w-4" />,
        run: () => (window.location.href = `mailto:${profile.email}`),
      },
      {
        id: 'copy',
        label: 'Copy email address',
        group: 'Actions',
        icon: <Copy className="h-4 w-4" />,
        run: copyEmail,
      },
      {
        id: 'cv',
        label: 'Download CV',
        group: 'Actions',
        icon: <Download className="h-4 w-4" />,
        run: () => {
          const a = document.createElement('a');
          a.href = publicUrl(profile.cvPath);
          a.download = '';
          a.click();
        },
      },
      {
        id: 'theme',
        label: 'Toggle theme',
        group: 'Actions',
        icon: <Palette className="h-4 w-4" />,
        run: toggleTheme,
      },
    ];
  }, [goToSection, copyEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => c.label.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  // Remember what had focus, focus the search box, and restore focus on close.
  useEffect(() => {
    restoreFocus.current = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      restoreFocus.current?.focus?.();
    };
  }, []);

  const run = (cmd: Command | undefined) => {
    if (!cmd) return;
    onClose();
    // Let the dialog close (and focus restore) before navigating.
    window.setTimeout(cmd.run, 60);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (i + 1) % Math.max(filtered.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(filtered[active]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'Tab') {
      // Keep focus inside the dialog: the input is the only tab stop.
      e.preventDefault();
    }
  };

  let lastGroup = '';
  return (
    <motion.div
      className="fixed inset-0 z-[85] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      data-lenis-prevent
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-lg overflow-hidden rounded-card border border-line bg-surface shadow-lift"
        initial={{ y: -12, scale: 0.98, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: -8, scale: 0.98, opacity: 0 }}
        transition={{ duration: 0.18 }}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="h-4 w-4 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Type a command or search…"
            className="h-12 w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
            aria-autocomplete="list"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">
            ESC
          </kbd>
        </div>
        <ul
          id="palette-list"
          role="listbox"
          aria-label="Commands"
          className="max-h-80 overflow-y-auto p-2"
        >
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted">No results</li>
          )}
          {filtered.map((cmd, i) => {
            const header = cmd.group !== lastGroup ? cmd.group : null;
            lastGroup = cmd.group;
            return (
              <li key={cmd.id} role="presentation">
                {header && (
                  <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {header}
                  </p>
                )}
                <div
                  id={`cmd-${cmd.id}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(cmd)}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                    i === active ? 'bg-raised text-ink' : 'text-muted'
                  }`}
                >
                  <span className={i === active ? 'text-accent-ink' : ''}>{cmd.icon}</span>
                  <span className="flex-1">{cmd.label}</span>
                  {i === active &&
                    (cmd.group === 'Navigate' ? (
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    ))}
                </div>
              </li>
            );
          })}
        </ul>
      </motion.div>
    </motion.div>
  );
}
