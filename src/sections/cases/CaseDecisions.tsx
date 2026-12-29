import { CheckCircle2, Cpu, GitCommitHorizontal, Scale, ShieldCheck } from 'lucide-react';
import { Reveal, SectionHeading, SpotlightCard } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { formatEditorialKicker } from '@/lib/motion';
import type { FlagshipCase } from '@/types/portfolio';

interface CaseDecisionsProps {
  item: FlagshipCase;
}

export function CaseDecisions({ item }: CaseDecisionsProps) {
  const { locale } = useApp();
  const spotlightAccent = item.accentToken === 'abaplay' ? 'sky' : 'teal';
  const accentVar = item.accentToken === 'abaplay' ? 'var(--case-abaplay)' : 'var(--case-luminipsi)';

  const headingTitle =
    locale === 'en'
      ? 'Key Architectural Decisions & Trade-offs'
      : 'Decisões Arquiteturais & Trade-offs';
  const headingDescription =
    locale === 'en'
      ? 'Every production shortcut avoided and trade-off accepted — backed by verifiable proof in code.'
      : 'Cada decisão estrutural documentada com o problema real, trade-off consciente e evidência verificada.';
  const decisionBadgePrefix = locale === 'en' ? 'Decision' : 'Decisão';
  const verifiedStackNote =
    locale === 'en'
      ? `${item.stack.length} verified technologies active in production`
      : `${item.stack.length} tecnologias verificadas em produção`;

  return (
    <section
      id="decisions"
      className="section-arch scroll-mt-24 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      aria-label={headingTitle}
    >
      <div className="container-arch">
        <Reveal>
          <SectionHeading
            eyebrow={formatEditorialKicker(item.labels.decisionsEyebrow)}
            title={headingTitle}
            description={headingDescription}
          />
        </Reveal>

        {/* Warm Porcelain Editorial ADR Cards */}
        <div className="mt-10 space-y-6">
          {item.decisions.map((adr, idx) => (
            <Reveal key={adr.id} delay={Math.min(idx * 0.06, 0.24)}>
              <SpotlightCard
                as="article"
                accent={spotlightAccent}
                className="rounded-3xl p-6 shadow-[var(--shadow-card)] md:p-8"
              >
                <div className="mb-6 flex flex-wrap items-center gap-3 border-b border-[var(--border-subtle)] pb-4">
                  <span
                    className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tabular-nums"
                    style={{
                      borderColor: `color-mix(in srgb, ${accentVar} 30%, transparent)`,
                      backgroundColor: `color-mix(in srgb, ${accentVar} 10%, transparent)`,
                      color: accentVar,
                    }}
                  >
                    {decisionBadgePrefix} {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)] text-balance md:text-xl">
                    {adr.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Context */}
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 md:p-5">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                      <GitCommitHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.labels.contextLabel}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {adr.context}
                    </p>
                  </div>

                  {/* Engineering Decision */}
                  <div
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 md:p-5"
                    style={{ borderLeftWidth: '3px', borderLeftColor: accentVar }}
                  >
                    <div
                      className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em]"
                      style={{ color: accentVar }}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.labels.decisionLabel}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                      {adr.decision}
                    </p>
                  </div>

                  {/* Trade-off */}
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4 md:p-5">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-warm-fg)]">
                      <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.labels.tradeoffLabel}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {adr.tradeoff}
                    </p>
                  </div>

                  {/* Verified Proof */}
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--accent-primary-soft)] p-4 md:p-5">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-primary-fg)]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.labels.proofLabel}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                      {adr.proof}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Refined Verified Tech Stack Pills */}
        <Reveal delay={0.1} className="mt-12">
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-6 shadow-[var(--shadow-card)] md:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2.5">
                <Cpu className="h-4 w-4" style={{ color: accentVar }} aria-hidden="true" />
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.05em] text-[var(--text-primary)]">
                  {item.labels.stackEyebrow}
                </h3>
              </div>
              <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
                {verifiedStackNote}
              </span>
            </div>

            <ul className="flex flex-wrap gap-2">
              {item.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
