import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Cpu, Layers, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui';
import { HERO_TOPOLOGY } from '@/content/architecture';
import { useApp } from '@/context/AppContext';
import { EASE_OUT } from '@/lib/motion';
import type { TopologyNode } from '@/types/portfolio';

const ACCENT_DOT_MAP: Record<TopologyNode['accent'], string> = {
  abaplay: 'var(--case-abaplay)',
  luminipsi: 'var(--case-luminipsi)',
  systems: 'var(--case-systems)',
  emerald: 'var(--accent-primary)',
};

function buildCurvedPath(from: TopologyNode, to: TopologyNode): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const cx1 = from.x + dx * 0.45;
  const cy1 = from.y + dy * 0.08;
  const cx2 = from.x + dx * 0.55;
  const cy2 = to.y - dy * 0.08;
  return `M ${from.x} ${from.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${to.x} ${to.y}`;
}

export function HeroTopologyCanvas() {
  const { content, locale } = useApp();
  const topologyCopy = content.hero.topology;
  const reducedMotion = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.15 });
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [selectedId, setSelectedId] = useState<TopologyNode['id']>('abaplay');

  useEffect(() => {
    const onVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const shouldAnimatePackets = isInView && isTabVisible && !reducedMotion;

  const nodeMap = useMemo(() => {
    const map = new Map<TopologyNode['id'], TopologyNode>();
    for (const node of HERO_TOPOLOGY.nodes) {
      map.set(node.id, node);
    }
    return map;
  }, []);

  const activeNode = nodeMap.get(selectedId) ?? HERO_TOPOLOGY.nodes[0];

  const connectedSet = useMemo(() => {
    const set = new Set<TopologyNode['id']>([activeNode.id]);
    for (const id of activeNode.connections) {
      set.add(id);
    }
    return set;
  }, [activeNode]);

  return (
    <div
      ref={containerRef}
      className="relative min-w-0 max-w-full overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-elevated)]"
    >
      {/* Top Instrument Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Cpu className="h-4 w-4 shrink-0 text-[var(--accent-primary-fg)]" aria-hidden="true" />
          <span className="truncate font-mono text-[11px] font-semibold tracking-wider text-[var(--text-primary)]">
            {topologyCopy.index}
          </span>
          <span className="hidden font-mono text-[11px] text-[var(--text-muted)] 2xl:inline">
            · {topologyCopy.hint}
          </span>
        </div>
        <Badge variant="emerald" pulse className="shrink-0 whitespace-nowrap">
          {topologyCopy.liveBadge}
        </Badge>
      </div>

      {/* Interactive Blueprint Graph */}
      <div className="blueprint-grid relative border-b border-[var(--border-subtle)] px-3 py-3 sm:px-4">
        <div className="mb-1.5 flex items-center justify-between px-1">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {topologyCopy.subtitle}
          </span>
        </div>

        <div className="relative mx-auto aspect-[16/9] w-full max-w-[640px]">
          <svg
            viewBox={HERO_TOPOLOGY.viewBox}
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {HERO_TOPOLOGY.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;

              const isHighlighted = edge.from === activeNode.id || edge.to === activeNode.id;
              const d = buildCurvedPath(from, to);

              return (
                <g key={edge.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={isHighlighted ? 'var(--accent-primary)' : 'var(--border-strong)'}
                    strokeWidth={isHighlighted ? 2 : 1.25}
                    strokeDasharray={isHighlighted ? undefined : '4 4'}
                    opacity={isHighlighted ? 0.85 : 0.45}
                  />
                  {shouldAnimatePackets && (edge.animated || isHighlighted) && (
                    <circle
                      r={isHighlighted ? 3.5 : 2.5}
                      fill={isHighlighted ? 'var(--accent-primary-fg)' : 'var(--accent-amber)'}
                      opacity={isHighlighted ? 0.95 : 0.65}
                    >
                      <animateMotion
                        dur={`${2.6 + (idx % 3) * 0.7}s`}
                        repeatCount="indefinite"
                        path={d}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Accessible Node Buttons aligned over SVG coordinates */}
          {HERO_TOPOLOGY.nodes.map((node) => {
            const isSelected = node.id === activeNode.id;
            const isConnected = connectedSet.has(node.id);
            const leftPct = `${(node.x / 640) * 100}%`;
            const topPct = `${(node.y / 400) * 100}%`;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                aria-label={`${node.label} — ${node.subtitle[locale]}`}
                style={{ left: leftPct, top: topPct }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2.5 py-2 text-left transition-all focus-visible:z-20 sm:px-3 ${
                  isSelected
                    ? 'z-20 border-[var(--accent-primary)] bg-[var(--bg-surface)] shadow-[0_0_0_3px_var(--accent-primary-soft)]'
                    : isConnected
                      ? 'z-10 border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)]'
                      : 'z-10 border-[var(--border-default)] bg-[var(--bg-elevated)]/90 opacity-80 hover:border-[var(--border-strong)] hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: ACCENT_DOT_MAP[node.accent] }}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] font-semibold tracking-tight text-[var(--text-primary)] sm:text-xs">
                    {node.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Integrated Live Architecture Spec Drawer */}
      <div className="bg-[var(--bg-surface)] p-4" role="region" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="space-y-3"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: ACCENT_DOT_MAP[activeNode.accent] }}
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                    {activeNode.label}
                  </h2>
                </div>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {activeNode.subtitle[locale]}
                </p>
              </div>

              <Link
                to={activeNode.route}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[var(--border-default)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--accent-primary-fg)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-soft)]"
              >
                <span>{topologyCopy.inspectCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Verified Stats Pills */}
            <div className="grid gap-2 sm:grid-cols-2">
              {activeNode.stats[locale].map((stat) => (
                <div
                  key={stat}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 px-3 py-2 font-mono text-[11px] text-[var(--text-primary)] tabular-nums"
                >
                  {stat}
                </div>
              ))}
            </div>

            {/* Key Invariant */}
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary-fg)]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {topologyCopy.invariantLabel}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {activeNode.invariant[locale]}
              </p>
            </div>

            {/* Stack Tags */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                <Layers className="h-3 w-3" aria-hidden="true" />
                {topologyCopy.stackLabel}:
              </span>
              {activeNode.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
