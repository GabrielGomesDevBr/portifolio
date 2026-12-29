import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, FlaskConical, FolderGit2, Shield } from 'lucide-react';
import { Badge, Reveal, SectionHeading } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { EASE_OUT, SPRING_SNAPPY } from '@/lib/motion';

export function CapabilitiesSection() {
  const { content, locale } = useApp();
  const caps = content.capabilities;
  const method = content.method;
  const secondaryMeta = content.homeSections.secondaryProjects;
  const reducedMotion = useReducedMotion();

  const [activeDomainId, setActiveDomainId] = useState<string>(caps.domains[0].id);

  const activeDomain = useMemo(
    () => caps.domains.find((d) => d.id === activeDomainId) ?? caps.domains[0],
    [activeDomainId, caps.domains],
  );

  const getShortTabLabel = (id: string, fallback: string) => {
    if (locale === 'en') {
      switch (id) {
        case 'ai-agents':
          return 'AI & MCP';
        case 'fullstack':
          return 'Full-Stack';
        case 'architecture':
          return 'Architecture';
        case 'devops-data':
          return 'Data & DevOps';
        default:
          return fallback;
      }
    }
    switch (id) {
      case 'ai-agents':
        return 'IA & MCP';
      case 'fullstack':
        return 'Full-Stack';
      case 'architecture':
        return 'Arquitetura';
      case 'devops-data':
        return 'Dados & DevOps';
      default:
        return fallback;
    }
  };

  return (
    <section
      id="capabilities"
      className="section-arch border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      {/* Anchor alias for any #method deep links */}
      <span id="method" className="sr-only" aria-hidden="true" />

      <div className="container-arch">
        <Reveal>
          <SectionHeading
            index={caps.index}
            eyebrow={caps.eyebrow}
            title={caps.title}
            description={caps.description}
          />
        </Reveal>

        {/* Consolidated 2-Column Executive Chapter: Method & Guardrails (Left) + Spring-Tabbed Capabilities Matrix (Right) */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 5 Columns: Engineering Discipline & Guardrails */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-5 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-base)] p-6 shadow-[var(--shadow-card)] sm:p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary-fg)]">
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  {method.eyebrow}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-2xl">
                  {method.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[var(--text-secondary)]">
                  {method.lead}
                </p>
              </div>

              {/* 3 Concise Method Pillars */}
              <div className="space-y-3">
                {method.pillars.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                  >
                    <div className="text-sm font-bold text-[var(--text-primary)]">
                      {pillar.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-[var(--accent-primary-fg)]">
                      {pillar.proof}
                    </p>
                  </div>
                ))}
              </div>

              {/* Non-Negotiable Guardrails */}
              <div className="border-t border-[var(--border-subtle)] pt-4">
                <div className="mb-3 text-xs font-bold text-[var(--text-primary)]">
                  {method.guardrailsTitle}
                </div>
                <ul className="space-y-2">
                  {method.guardrails.map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary-fg)]"
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Right 7 Columns: Spring-Tabbed Capabilities Domain Matrix */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-base)] p-6 shadow-[var(--shadow-card)] sm:p-7">
              <div
                role="tablist"
                aria-label={caps.eyebrow}
                className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 sm:grid-cols-4"
              >
                {caps.domains.map((domain) => {
                  const selected = domain.id === activeDomain.id;
                  return (
                    <button
                      key={domain.id}
                      id={`cap-tab-${domain.id}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      aria-controls={`cap-panel-${domain.id}`}
                      onClick={() => setActiveDomainId(domain.id)}
                      className={`relative min-h-[42px] rounded-xl px-3 py-2 text-center text-xs font-semibold transition-colors ${
                        selected
                          ? 'text-[var(--bg-base)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="cap-domain-tab"
                          transition={reducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                          className="absolute inset-0 rounded-xl bg-[var(--text-primary)]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">
                        {getShortTabLabel(domain.id, domain.title)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                id={`cap-panel-${activeDomain.id}`}
                role="tabpanel"
                aria-labelledby={`cap-tab-${activeDomain.id}`}
                className="mt-6"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDomain.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                  >
                    <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-2xl">
                      {activeDomain.title}
                    </h3>
                    <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                      {activeDomain.summary}
                    </p>

                    <div className="mt-6 space-y-5">
                      {activeDomain.groups.map((group) => (
                        <div
                          key={group.label}
                          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5"
                        >
                          <div className="mb-3 text-xs font-bold text-[var(--accent-primary-fg)]">
                            {group.label}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {group.items.map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Compact Secondary & Lab Projects Strip */}
        <Reveal delay={0.08}>
          <div className="mt-14 border-t border-[var(--border-subtle)] pt-10">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[var(--accent-primary-fg)]">
                  {secondaryMeta.eyebrow}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-2xl">
                  {secondaryMeta.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
                  {secondaryMeta.description}
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {content.secondaryProjects.map((project) => {
                const isLab = project.level.toLowerCase() === 'lab';
                return (
                  <article
                    key={project.id}
                    className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 transition-colors hover:border-[var(--border-default)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant={isLab ? 'outline' : 'emerald'}>
                          {isLab ? (
                            <FlaskConical className="mr-1 h-3 w-3" aria-hidden="true" />
                          ) : (
                            <FolderGit2 className="mr-1 h-3 w-3" aria-hidden="true" />
                          )}
                          {project.level}
                        </Badge>
                        <span className="text-[11px] font-medium text-[var(--text-muted)]">
                          {project.period}
                        </span>
                      </div>

                      <h4 className="mt-3 font-display text-sm font-bold text-[var(--text-primary)]">
                        {project.name}
                      </h4>

                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                      <p className="text-xs font-semibold text-[var(--accent-primary-fg)]">
                        {project.highlight}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
