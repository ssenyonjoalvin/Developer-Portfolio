import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import type { DiagramKey } from '../../types';
import { diagrams, type DiagramNode } from './definitions';

const NODE_W = 150;
const NODE_H = 62;
const GAP_X = 46;
const GAP_Y = 30;
const PAD = 8;

interface Layout {
  width: number;
  height: number;
  pos: (n: DiagramNode) => { x: number; y: number };
  vertical: boolean;
}

function layout(nodes: DiagramNode[], vertical: boolean): Layout {
  const maxCol = Math.max(...nodes.map((n) => n.col));
  const maxRow = Math.max(...nodes.map((n) => n.row));
  // Vertical layout is the horizontal one transposed: columns become rows.
  const cols = vertical ? maxRow + 1 : maxCol + 1;
  const rows = vertical ? maxCol + 1 : maxRow + 1;
  const stepX = NODE_W + GAP_X;
  const stepY = NODE_H + GAP_Y;
  return {
    vertical,
    width: PAD * 2 + cols * NODE_W + (cols - 1) * GAP_X,
    height: PAD * 2 + rows * NODE_H + (rows - 1) * GAP_Y,
    pos: (n) =>
      vertical
        ? { x: PAD + n.row * stepX, y: PAD + n.col * stepY }
        : { x: PAD + n.col * stepX, y: PAD + n.row * stepY },
  };
}

function edgePath(a: { x: number; y: number }, b: { x: number; y: number }, vertical: boolean) {
  if (vertical) {
    const x1 = a.x + NODE_W / 2;
    const y1 = a.y + NODE_H;
    const x2 = b.x + NODE_W / 2;
    const y2 = b.y - 6;
    const my = (y1 + y2) / 2;
    return `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
  }
  const x1 = a.x + NODE_W;
  const y1 = a.y + NODE_H / 2;
  const x2 = b.x - 6;
  const y2 = b.y + NODE_H / 2;
  const mx = (x1 + x2) / 2;
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
}

function Svg({
  k,
  lit,
  vertical,
  className,
}: {
  k: DiagramKey;
  lit: number;
  vertical: boolean;
  className: string;
}) {
  const def = diagrams[k];
  const L = layout(def.nodes, vertical);
  const byId = Object.fromEntries(def.nodes.map((n) => [n.id, n]));
  const markerId = `arrow-${k}-${vertical ? 'v' : 'h'}`;

  return (
    <svg
      viewBox={`0 0 ${L.width} ${L.height}`}
      className={className}
      role="img"
      aria-label={`${def.title}. ${def.summary}`}
      style={vertical ? { maxWidth: L.width } : undefined}
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" className="fill-accent" />
        </marker>
      </defs>

      {def.edges.map(([from, to]) => {
        const a = byId[from];
        const b = byId[to];
        const d = edgePath(L.pos(a), L.pos(b), vertical);
        const on = b.step <= lit;
        return (
          <g key={`${from}-${to}`}>
            <path
              d={d}
              fill="none"
              className="stroke-line"
              strokeWidth={1.5}
              strokeDasharray="4 5"
            />
            <motion.path
              d={d}
              fill="none"
              className="stroke-accent"
              strokeWidth={2}
              markerEnd={on ? `url(#${markerId})` : undefined}
              initial={false}
              animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </g>
        );
      })}

      {def.nodes.map((n) => {
        const { x, y } = L.pos(n);
        const on = n.step <= lit;
        return (
          <g key={n.id} transform={`translate(${x}, ${y})`}>
            <motion.rect
              width={NODE_W}
              height={NODE_H}
              rx={12}
              className={n.accent && on ? 'fill-accent/10' : 'fill-raised'}
              initial={false}
              animate={{ strokeOpacity: on ? 1 : 0.35 }}
              stroke={on ? 'rgb(var(--accent))' : 'rgb(var(--line))'}
              strokeWidth={on ? 1.5 : 1}
            />
            <text
              x={NODE_W / 2}
              y={27}
              textAnchor="middle"
              className={`font-display text-[14px] font-semibold ${on ? 'fill-ink' : 'fill-muted'}`}
            >
              {n.label}
            </text>
            {n.sub && (
              <text
                x={NODE_W / 2}
                y={46}
                textAnchor="middle"
                className="fill-muted font-mono text-[10px]"
              >
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Architecture diagram whose data flow lights up step by step as the user scrolls past it.
 * Horizontal on md+ screens, vertical on mobile. Fully lit under reduced motion.
 */
export function FlowDiagram({ k }: { k: DiagramKey }) {
  const def = diagrams[k];
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const maxStep = Math.max(...def.nodes.map((n) => n.step));
  const [lit, setLit] = useState(-1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setLit(p <= 0 ? -1 : Math.min(maxStep, Math.floor(p * (maxStep + 1))));
  });

  const shown = reduced ? maxStep : lit;

  return (
    <div ref={ref} className="space-y-8">
      <div className="card overflow-x-auto p-4 md:p-6">
        <Svg k={k} lit={shown} vertical={false} className="hidden h-auto w-full md:block" />
        <Svg k={k} lit={shown} vertical className="mx-auto block h-auto w-full md:hidden" />
      </div>
      <ol className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
        {def.steps.map((s, i) => (
          <li
            key={i}
            className={`flex gap-3 transition-colors duration-300 ${i <= shown ? 'text-ink' : 'text-muted/70'}`}
          >
            <span
              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border font-mono text-[10px] transition-colors duration-300 ${
                i <= shown ? 'border-accent bg-accent text-on-accent' : 'border-line'
              }`}
            >
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}
