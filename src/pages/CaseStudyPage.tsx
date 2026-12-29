import { Layers } from 'lucide-react';
import { useParams } from 'react-router-dom';
import {
  ConcurrencyScheduleLab,
  RagGuardrailLab,
  SessionRecorderDemo,
  TenantIsolationLab,
} from '@/components/labs';
import { Reveal, SectionHeading, SpotlightCard } from '@/components/ui';
import { getFlagshipCase } from '@/content';
import { useApp } from '@/context/AppContext';
import { usePageMeta } from '@/hooks/usePageMeta';
import { formatEditorialKicker } from '@/lib/motion';
import { CaseDecisions } from '@/sections/cases/CaseDecisions';
import { CaseGallery } from '@/sections/cases/CaseGallery';
import { CaseHero } from '@/sections/cases/CaseHero';
import { CaseNextNav } from '@/sections/cases/CaseNextNav';
import NotFoundPage from './NotFoundPage';

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, content } = useApp();

  const caseItem = slug ? getFlagshipCase(locale, slug) : undefined;
  const nextCase = caseItem
    ? getFlagshipCase(locale, caseItem.nextSlug) ?? content.flagshipCases[0]
    : undefined;

  usePageMeta(
    caseItem ? `${caseItem.name} — ${content.meta.authorName}` : content.notFound.title,
    caseItem ? caseItem.shortDescription : content.notFound.description,
    content.meta.ogImage,
  );

  if (!caseItem || !nextCase) {
    return <NotFoundPage />;
  }

  const accentVar =
    caseItem.accentToken === 'abaplay' ? 'var(--case-abaplay)' : 'var(--case-luminipsi)';
  const spotlightAccent = caseItem.accentToken === 'abaplay' ? 'sky' : 'teal';
  const layerPrefix = locale === 'en' ? 'Layer' : 'Camada';

  return (
    <div>
      {/* 1. Split Editorial Hero + Immediate Product Showcase + 3×2 Executive KPI Grid */}
      <CaseHero item={caseItem} />

      {/* 2. Problem & Context — Crisp Studio White Band */}
      <section
        id="problem"
        className="section-arch scroll-mt-24 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        aria-label={caseItem.problem.title}
      >
        <div className="container-arch">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow={formatEditorialKicker(caseItem.labels.problemEyebrow)}
                title={caseItem.problem.title}
              />
            </Reveal>

            <Reveal delay={0.08} className="space-y-5 lg:col-span-7 lg:pt-6">
              {caseItem.problem.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className="max-w-[60ch] text-base leading-[1.68] text-[var(--text-secondary)] md:text-lg"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-3">
                <ul className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-5">
                  {caseItem.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm font-medium leading-relaxed text-[var(--text-primary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: accentVar }}
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Production Architecture Overview — Warm Porcelain Band */}
      <section
        id="architecture"
        className="section-arch scroll-mt-24 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]"
        aria-label={caseItem.architecture.title}
      >
        <div className="container-arch">
          <Reveal>
            <SectionHeading
              eyebrow={formatEditorialKicker(caseItem.labels.architectureEyebrow)}
              title={caseItem.architecture.title}
              description={caseItem.architecture.summary}
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {caseItem.architecture.layers.map((layer, idx) => (
              <Reveal
                key={layer.name}
                delay={Math.min(idx * 0.05, 0.22)}
                className={
                  caseItem.architecture.layers.length % 2 === 1 &&
                  idx === caseItem.architecture.layers.length - 1
                    ? 'md:col-span-2'
                    : undefined
                }
              >
                <SpotlightCard
                  accent={spotlightAccent}
                  className="h-full rounded-3xl p-6 shadow-[var(--shadow-card)] md:p-7"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tabular-nums"
                      style={{
                        borderColor: `color-mix(in srgb, ${accentVar} 28%, transparent)`,
                        backgroundColor: `color-mix(in srgb, ${accentVar} 10%, transparent)`,
                        color: accentVar,
                      }}
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {layerPrefix} {String(idx + 1).padStart(2, '0')}
                      </span>
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-xl">
                    {layer.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[var(--text-secondary)] md:text-base">
                    {layer.detail}
                  </p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Obsidian Cinema Interactive Proof Band — Playable Studio Widgets */}
      <section
        id="proof-lab"
        className="section-arch scroll-mt-24 border-y border-[var(--cinema-border)] bg-[var(--bg-cinema)] text-[var(--cinema-text-primary)]"
        aria-label={caseItem.labels.proofTitle}
      >
        <div className="container-arch">
          <Reveal>
            <SectionHeading
              tone="cinema"
              eyebrow={formatEditorialKicker(caseItem.labels.proofEyebrow)}
              title={caseItem.labels.proofTitle}
              description={caseItem.labels.proofSubtitle}
            />
          </Reveal>

          <div className="mt-10 space-y-10">
            {caseItem.slug === 'abaplay' ? (
              <>
                <Reveal>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[-0.01em] text-[var(--cinema-accent)]">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--cinema-border-strong)] bg-[var(--bg-cinema-elevated)] text-[11px] font-bold tabular-nums">
                        1
                      </span>
                      <span>
                        {locale === 'en'
                          ? '6-Level Clinical Session Recording (5 Trials)'
                          : 'Registro Clínico em 6 Níveis (5 Tentativas)'}
                      </span>
                    </div>
                    <SessionRecorderDemo compact />
                  </div>
                </Reveal>

                <Reveal delay={0.05}>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[-0.01em] text-[var(--cinema-accent)]">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--cinema-border-strong)] bg-[var(--bg-cinema-elevated)] text-[11px] font-bold tabular-nums">
                        2
                      </span>
                      <span>
                        {locale === 'en'
                          ? '100% Clinic Data Isolation'
                          : 'Dados 100% Isolados por Clínica'}
                      </span>
                    </div>
                    <TenantIsolationLab compact />
                  </div>
                </Reveal>

                <Reveal delay={0.08}>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[-0.01em] text-[var(--cinema-accent)]">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--cinema-border-strong)] bg-[var(--bg-cinema-elevated)] text-[11px] font-bold tabular-nums">
                        3
                      </span>
                      <span>
                        {locale === 'en'
                          ? 'Auditable AI & Markdown Knowledge Guardrails'
                          : 'IA Auditável & Guardrails da Assistente Ada'}
                      </span>
                    </div>
                    <RagGuardrailLab compact />
                  </div>
                </Reveal>
              </>
            ) : (
              <>
                <Reveal>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[-0.01em] text-[var(--cinema-accent)]">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--cinema-border-strong)] bg-[var(--bg-cinema-elevated)] text-[11px] font-bold tabular-nums">
                        1
                      </span>
                      <span>
                        {locale === 'en'
                          ? 'Conflict-Free Clinical Scheduling'
                          : 'Agenda Clínica sem Conflito sob Concorrência'}
                      </span>
                    </div>
                    <ConcurrencyScheduleLab compact />
                  </div>
                </Reveal>

                <Reveal delay={0.06}>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[-0.01em] text-[var(--cinema-accent)]">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--cinema-border-strong)] bg-[var(--bg-cinema-elevated)] text-[11px] font-bold tabular-nums">
                        2
                      </span>
                      <span>
                        {locale === 'en'
                          ? 'Ethical AI Boundary & Clinical Refusal Policy'
                          : 'Fronteira Ética de IA & Política CFP / LGPD'}
                      </span>
                    </div>
                    <RagGuardrailLab compact />
                  </div>
                </Reveal>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 5. Real Production Screenshots Gallery + Studio Lightbox */}
      <CaseGallery item={caseItem} />

      {/* 6. Editorial ADR Cards + Verified Stack */}
      <CaseDecisions item={caseItem} />

      {/* 7. Executive Next-Story & Systems Navigation */}
      <CaseNextNav item={caseItem} nextCase={nextCase} />
    </div>
  );
}
