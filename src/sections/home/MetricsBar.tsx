import { CountUpValue, Reveal } from '@/components/ui';
import { useApp } from '@/context/AppContext';

export function MetricsBar() {
  const { content, locale } = useApp();

  return (
    <section
      aria-label={locale === 'en' ? 'Verified Production Metrics' : 'Métricas Verificadas de Produção'}
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-10 sm:py-12"
    >
      <div className="container-arch">
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {content.metrics.map((metric, idx) => (
            <li
              key={metric.label}
              className={`group flex flex-col justify-between px-2 py-2 sm:px-6 lg:py-3 ${
                idx > 0 ? 'lg:border-l lg:border-[var(--border-subtle)]' : ''
              } ${
                idx === 1 || idx === 3
                  ? 'sm:border-l sm:border-[var(--border-subtle)]'
                  : ''
              }`}
            >
              <Reveal delay={idx * 0.06} y={14}>
                <div className="flex items-baseline gap-2">
                  <CountUpValue
                    value={metric.value}
                    className="font-display text-4xl font-bold tracking-[-0.035em] text-[var(--text-primary)] tabular-nums sm:text-[2.65rem]"
                  />
                </div>

                <div className="mt-2.5 text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                  {metric.label}
                </div>

                <p className="mt-1 text-xs font-medium text-[var(--accent-primary-fg)]">
                  {metric.subtext}
                </p>

                {metric.detail && (
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {metric.detail}
                  </p>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
