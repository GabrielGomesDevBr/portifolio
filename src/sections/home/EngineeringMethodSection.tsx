import { CheckCircle2, Shield } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui';
import { useApp } from '@/context/AppContext';

export function EngineeringMethodSection() {
  const { content } = useApp();
  const { method } = content;

  return (
    <section
      id="method"
      className="section-arch border-b border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div className="container-arch">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                index={method.index}
                eyebrow={method.eyebrow}
                title={method.title}
                description={method.description}
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="rounded-2xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary-soft)] p-6">
                <p className="font-display text-sm font-semibold leading-relaxed text-[var(--text-primary)] sm:text-base">
                  {method.lead}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 3 Engineering Discipline Pillars */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {method.pillars.map((pillar, idx) => (
            <Reveal key={pillar.id} delay={idx * 0.06}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
                <div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-primary-soft)] text-xs font-bold tabular-nums text-[var(--accent-primary-fg)]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-3.5 font-display text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] text-balance">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5 text-xs font-semibold text-[var(--accent-primary-fg)]">
                  {pillar.proof}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Non-Negotiable Engineering Guardrails */}
        <Reveal delay={0.1}>
          <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-7">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
              <Shield className="h-4 w-4 text-[var(--accent-primary-fg)]" aria-hidden="true" />
              <span>{method.guardrailsTitle}</span>
            </div>

            <ul className="grid gap-3 md:grid-cols-2">
              {method.guardrails.map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary-fg)]"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
