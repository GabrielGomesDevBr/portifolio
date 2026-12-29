import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  GitBranch,
  Scale,
  Wrench,
} from 'lucide-react';
import { Badge, Reveal, SectionHeading } from '@/components/ui';
import { ARCHITECTURE_DOMAINS } from '@/content/architecture';
import { useApp } from '@/context/AppContext';
import { EASE_OUT, SPRING_SNAPPY } from '@/lib/motion';
import type { ArchDomainNode, ArchitectureDomainId } from '@/types/portfolio';

const DOMAIN_ACCENT_COLOR: Record<string, string> = {
  abaplay: 'var(--case-abaplay)',
  luminipsi: 'var(--case-luminipsi)',
  systems: 'var(--case-systems)',
  emerald: 'var(--accent-primary)',
};

export function ArchitectureExplorerSection() {
  const { content, locale } = useApp();
  const section = content.homeSections.architecture;
  const reducedMotion = useReducedMotion();

  const [domainId, setDomainId] = useState<ArchitectureDomainId>('abaplay');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeDomain = useMemo(
    () => ARCHITECTURE_DOMAINS.find((d) => d.id === domainId) ?? ARCHITECTURE_DOMAINS[0],
    [domainId],
  );

  const [selectedNodeId, setSelectedNodeId] = useState<string>(activeDomain.nodes[0].id);

  const activeNode: ArchDomainNode = useMemo(() => {
    return activeDomain.nodes.find((n) => n.id === selectedNodeId) ?? activeDomain.nodes[0];
  }, [activeDomain, selectedNodeId]);

  const nodeLookup = useMemo(() => {
    const map = new Map<string, ArchDomainNode>();
    for (const node of activeDomain.nodes) {
      map.set(node.id, node);
    }
    return map;
  }, [activeDomain.nodes]);

  const handleSwitchDomain = (nextId: ArchitectureDomainId) => {
    setDomainId(nextId);
    setDrawerOpen(false);
    const nextDomain = ARCHITECTURE_DOMAINS.find((d) => d.id === nextId);
    if (nextDomain && nextDomain.nodes.length > 0) {
      setSelectedNodeId(nextDomain.nodes[0].id);
    }
  };

  const handleSelectNode = (id: string) => {
    setSelectedNodeId(id);
    setDrawerOpen(false);
  };

  return (
    <section
      id="architecture"
      className="section-arch border-b border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div className="container-arch">
        <Reveal>
          <SectionHeading
            index={section.index}
            eyebrow={section.eyebrow}
            title={section.title}
            description={section.description}
          />
        </Reveal>

        {/* Sleek Spring Domain Pill Tabs */}
        <Reveal delay={0.05}>
          <div
            role="tablist"
            aria-label={section.eyebrow}
            className="mt-8 inline-flex max-w-full flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 shadow-[var(--shadow-card)] sm:rounded-full"
          >
            {ARCHITECTURE_DOMAINS.map((domain) => {
              const isSelected = domain.id === activeDomain.id;
              return (
                <button
                  key={domain.id}
                  id={`arch-tab-${domain.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`arch-panel-${domain.id}`}
                  onClick={() => handleSwitchDomain(domain.id)}
                  className={`relative min-h-[42px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:rounded-full sm:text-sm ${
                    isSelected
                      ? 'text-[var(--bg-base)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="arch-domain-tab"
                      transition={reducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl bg-[var(--text-primary)] sm:rounded-full"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--accent-primary)'
                          : DOMAIN_ACCENT_COLOR[domain.accent],
                      }}
                      aria-hidden="true"
                    />
                    <span className="hidden md:inline">{domain.label[locale]}</span>
                    <span className="md:hidden">{domain.shortLabel[locale]}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Compact Visual Workflow Explorer */}
        <div
          id={`arch-panel-${activeDomain.id}`}
          role="tabpanel"
          aria-labelledby={`arch-tab-${activeDomain.id}`}
          className="mt-6 grid gap-6 lg:grid-cols-12"
        >
          {/* Left: Clean Connected Visual Workflow Nodes + Animated SVG Flow Beam */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                  <GitBranch className="h-4 w-4 text-[var(--accent-primary-fg)]" aria-hidden="true" />
                  {activeDomain.label[locale]}
                </span>
                <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-muted)]">
                  {activeDomain.nodes.length}{' '}
                  {locale === 'en' ? 'key decisions' : 'decisões-chave'}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {activeDomain.summary[locale]}
              </p>

              {/* Desktop Visual Workflow Map */}
              <div className="relative mt-5 hidden aspect-[500/295] w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] sm:block">
                <svg
                  viewBox="0 0 500 295"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {activeDomain.edges.map((edge) => {
                    const from = nodeLookup.get(edge.from);
                    const to = nodeLookup.get(edge.to);
                    if (!from || !to) return null;
                    const active = edge.from === activeNode.id || edge.to === activeNode.id;
                    const midX = (from.x + to.x) / 2;
                    const midY = (from.y + to.y) / 2;
                    const pathD = `M ${from.x} ${from.y} Q ${midX} ${midY - 12} ${to.x} ${to.y}`;

                    return (
                      <g key={edge.id}>
                        <path
                          d={pathD}
                          fill="none"
                          stroke={active ? 'var(--accent-primary)' : 'var(--border-default)'}
                          strokeWidth={active ? 2 : 1.25}
                          opacity={active ? 0.5 : 0.65}
                        />
                        {active && !reducedMotion && (
                          <motion.path
                            d={pathD}
                            fill="none"
                            stroke="var(--accent-primary)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeDasharray="18 140"
                            initial={{ strokeDashoffset: 158 }}
                            animate={{ strokeDashoffset: 0 }}
                            transition={{
                              duration: 1.9,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                {activeDomain.nodes.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  return (
                    <motion.button
                      key={node.id}
                      type="button"
                      whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                      onClick={() => handleSelectNode(node.id)}
                      aria-pressed={isSelected}
                      style={{
                        left: `${(node.x / 500) * 100}%`,
                        top: `${(node.y / 295) * 100}%`,
                      }}
                      className={`absolute w-[166px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border px-3.5 py-2.5 text-left transition-colors ${
                        isSelected
                          ? 'z-20 border-[var(--accent-primary)] bg-[var(--bg-surface)] shadow-[var(--shadow-elevated)] ring-2 ring-[var(--accent-primary-soft)]'
                          : 'z-10 border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 shadow-[var(--shadow-card)] hover:border-[var(--border-default)]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            isSelected ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-strong)]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate text-[10px] font-semibold text-[var(--accent-primary-fg)]">
                          {node.role[locale]}
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-bold leading-snug text-[var(--text-primary)]">
                        {node.label[locale]}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Mobile Accessible Node Pill Grid */}
              <div className="mt-4 grid grid-cols-1 gap-2 sm:hidden">
                {activeDomain.nodes.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => handleSelectNode(node.id)}
                      aria-pressed={isSelected}
                      className={`min-h-[54px] rounded-2xl border px-4 py-3 text-left transition-colors ${
                        isSelected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-base)]'
                      }`}
                    >
                      <div className="text-xs font-bold text-[var(--text-primary)]">
                        {node.label[locale]}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        {node.role[locale]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
              <span className="text-xs text-[var(--text-muted)]">{section.selectNodeHint}</span>
              <Link
                to={activeDomain.route}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary-fg)] hover:underline"
              >
                <span>{section.inspectSystemCta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Compact Plain-Language Executive Decision Card + Collapsible ADR Drawer */}
          <div
            className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-6 lg:col-span-6"
            role="region"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeDomain.id}-${activeNode.id}`}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="space-y-4"
              >
                <div className="border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="emerald">{activeNode.role[locale]}</Badge>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-bold tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-2xl">
                    {activeNode.adr.title[locale]}
                  </h3>
                </div>

                {/* Problem */}
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-warm-fg)]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {section.problemLabel}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {activeNode.adr.problem[locale]}
                  </p>
                </div>

                {/* Engineering Decision */}
                <div className="rounded-2xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary-soft)] p-4">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary-fg)]">
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                    {section.decisionLabel}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                    {activeNode.adr.decision[locale]}
                  </p>
                </div>

                {/* Verified Proof */}
                <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary-fg)]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-semibold text-[var(--text-primary)]">
                      {section.proofLabel}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {activeNode.adr.proof[locale]}
                    </p>
                  </div>
                </div>

                {/* Collapsible Trade-off & Technical SQL Drawer */}
                <div className="border-t border-[var(--border-subtle)] pt-3">
                  <button
                    type="button"
                    onClick={() => setDrawerOpen((v) => !v)}
                    aria-expanded={drawerOpen}
                    className="flex w-full min-h-[42px] items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-4 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-default)] hover:text-[var(--text-primary)]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Code2 className="h-3.5 w-3.5 text-[var(--accent-primary-fg)]" aria-hidden="true" />
                      {locale === 'en'
                        ? 'View trade-off & technical details'
                        : 'Ver trade-off e detalhes técnicos'}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${drawerOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {drawerOpen && (
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 space-y-3">
                          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-warm-fg)]">
                              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                              {section.tradeoffLabel}
                            </div>
                            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                              {activeNode.adr.tradeoff[locale]}
                            </p>
                          </div>

                          {activeNode.adr.codeSnippet && (
                            <div className="overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-code)]">
                              <div className="border-b border-white/10 px-3.5 py-2 font-mono text-[11px] text-slate-300">
                                PostgreSQL 18
                              </div>
                              <pre
                                tabIndex={0}
                                className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-slate-200"
                              >
                                <code>{activeNode.adr.codeSnippet}</code>
                              </pre>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
