import { ArrowRight, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Reveal, SpotlightCard } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import type { FlagshipCase } from '@/types/portfolio';

interface CaseNextNavProps {
  item: FlagshipCase;
  nextCase: FlagshipCase;
}

export function CaseNextNav({ item, nextCase }: CaseNextNavProps) {
  const { locale } = useApp();
  const nextAccent = nextCase.accentToken === 'abaplay' ? 'sky' : 'teal';
  const nextAccentVar =
    nextCase.accentToken === 'abaplay' ? 'var(--case-abaplay)' : 'var(--case-luminipsi)';
  const exploreCursor = locale === 'pt' ? 'Explorar ↗' : 'Explore ↗';

  const deepSystemAnchors = [
    { id: 'asaas-billing', label: 'Asaas × 2 & NFS-e' },
    { id: 'ai-agents-mcp', label: locale === 'en' ? 'MCP · 12 Tools' : 'MCP · 12 Tools' },
    { id: 'studio-video', label: 'Studio-Video 2D/3D' },
  ];

  const systemsDesc =
    locale === 'en'
      ? 'Explore how both products share one Brazilian PJ Asaas account with HTTP 200 no-op webhook isolation, plus the 12-tool MCP B2B agent pipeline and 2D/3D video studio.'
      : 'Veja como os dois SaaS compartilham uma conta PJ Asaas com isolamento 200 no-op, além do servidor MCP de 12 tools e do motor Studio-Video 2D/3D.';

  return (
    <section
      className="section-arch bg-[var(--bg-base)]"
      aria-label={item.labels.nextCaseLabel}
    >
      <div className="container-arch">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Next Flagship Case Card */}
          <Reveal>
            <Link
              to={nextCase.route}
              data-cursor={exploreCursor}
              className="group block h-full"
            >
              <SpotlightCard
                accent={nextAccent}
                className="flex h-full flex-col justify-between rounded-3xl p-6 shadow-[var(--shadow-card)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[var(--border-strong)] md:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="text-xs font-semibold uppercase tracking-[0.06em]"
                      style={{ color: nextAccentVar }}
                    >
                      {item.labels.nextCaseLabel}
                    </span>
                    <Badge variant="emerald">{nextCase.statusBadge}</Badge>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] text-balance md:text-3xl">
                    {nextCase.name}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
                    {nextCase.tagline}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-sm font-semibold text-[var(--accent-primary-fg)]">
                  <span>{locale === 'en' ? 'Open full case study' : 'Abrir case completo'}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </div>
              </SpotlightCard>
            </Link>
          </Reveal>

          {/* Deep Systems Bridge Card */}
          <Reveal delay={0.08}>
            <SpotlightCard
              accent="amber"
              className="flex h-full flex-col justify-between rounded-3xl p-6 shadow-[var(--shadow-card)] md:p-8"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-warm-fg)]">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.labels.systemsBridgeLabel}</span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] text-balance md:text-3xl">
                  {item.labels.systemsBridgeCta}
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
                  {systemsDesc}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {deepSystemAnchors.map((anchor) => (
                    <Link
                      key={anchor.id}
                      to={`/systems/billing-and-ai#${anchor.id}`}
                      className="rounded-full border border-[var(--border-default)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      {anchor.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-[var(--border-subtle)] pt-4">
                <Link
                  to="/systems/billing-and-ai"
                  data-cursor={exploreCursor}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary-fg)]"
                >
                  <span>
                    {locale === 'en'
                      ? 'Explore Billing, MCP & Video Architecture'
                      : 'Explorar Cobrança, MCP & Studio-Video'}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
