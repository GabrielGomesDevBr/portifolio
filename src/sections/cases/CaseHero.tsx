import { ArrowLeft, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Badge, Button, CountUpValue, MediaFrame, PerspectiveStage } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { EASE_OUT, formatEditorialKicker } from '@/lib/motion';
import type { FlagshipCase } from '@/types/portfolio';

interface CaseHeroProps {
  item: FlagshipCase;
}

export function CaseHero({ item }: CaseHeroProps) {
  const { locale } = useApp();
  const prefersReducedMotion = useReducedMotion();

  const isAbaplay = item.accentToken === 'abaplay';
  const accentVar = isAbaplay ? 'var(--case-abaplay)' : 'var(--case-luminipsi)';
  const tintVar = isAbaplay ? 'var(--case-abaplay-tint)' : 'var(--case-luminipsi-tint)';

  const roleLabel = locale === 'en' ? 'Role' : 'Papel';
  const periodLabel = locale === 'en' ? 'Timeline' : 'Período';
  const jumpProofLabel = locale === 'en' ? 'Interactive proof' : 'Prova interativa';
  const jumpGalleryLabel =
    locale === 'en' ? `View ${item.screenshots.length} screens` : `Ver ${item.screenshots.length} telas`;
  const homeCrumb = locale === 'en' ? 'Home' : 'Início';
  const workCrumb = locale === 'en' ? 'Case Studies' : 'Cases';
  const businessLabel = locale === 'en' ? 'Business' : 'Negócio';
  const engineeringLabel = locale === 'en' ? 'Engineering' : 'Engenharia';
  const cleanCategory = formatEditorialKicker(item.category);

  return (
    <section
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-base)] pt-8 pb-14 md:pt-12 md:pb-20"
      aria-labelledby="case-hero-title"
    >
      {/* Subtle porcelain-studio ambient top wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-60"
        style={{
          background: `radial-gradient(65% 65% at 78% 12%, ${tintVar}, transparent 72%)`,
        }}
      />

      <div className="container-arch relative z-10">
        {/* Clean Sans Breadcrumb + Back Nav */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]"
          >
            <Link to="/" className="transition-colors hover:text-[var(--text-primary)]">
              {homeCrumb}
            </Link>
            <span aria-hidden="true" className="opacity-50">
              /
            </span>
            <span>{workCrumb}</span>
            <span aria-hidden="true" className="opacity-50">
              /
            </span>
            <span style={{ color: accentVar }} className="font-semibold">
              {item.name}
            </span>
          </nav>

          <Button to="/" variant="ghost" size="sm" className="rounded-full">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{item.labels.backToHomeCta}</span>
          </Button>
        </div>

        {/* 12-Col Split Editorial Hero — Product Visual Immediately Above the Fold */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 Cols: Editorial Copy, Meta & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-[-0.01em]"
                style={{
                  borderColor: `color-mix(in srgb, ${accentVar} 28%, transparent)`,
                  backgroundColor: `color-mix(in srgb, ${accentVar} 10%, transparent)`,
                  color: accentVar,
                }}
              >
                {cleanCategory}
              </span>
              <Badge variant="emerald" pulse>
                {item.statusBadge}
              </Badge>
            </div>

            <h1
              id="case-hero-title"
              className="font-display font-bold tracking-[-0.035em] text-[var(--text-primary)] text-balance"
              style={{ fontSize: 'clamp(2.45rem, 1.75rem + 2.6vw, 4.1rem)', lineHeight: 1.02 }}
            >
              {item.name}
            </h1>

            <p className="mt-4 max-w-[54ch] text-lg font-medium leading-snug text-[var(--text-primary)] md:text-xl">
              {item.tagline}
            </p>

            <p className="mt-3.5 max-w-[58ch] text-base leading-[1.65] text-[var(--text-secondary)]">
              {item.shortDescription}
            </p>

            {/* Clean Role & Timeline Strip */}
            <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-4 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {roleLabel}
                </dt>
                <dd className="mt-1 text-sm leading-snug text-[var(--text-primary)]">{item.role}</dd>
              </div>
              <div className="border-t border-[var(--border-subtle)] pt-3 sm:col-span-5 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {periodLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium tabular-nums text-[var(--text-primary)]">
                  {item.period}
                </dd>
              </div>
            </dl>

            {/* Rounded-Full Magnetic Action Bar — Cohesive Pill Row */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Button
                href={item.liveUrl}
                external
                variant="primary"
                size="sm"
                magnetic
                className="min-h-[42px] rounded-full px-5"
              >
                <span>{item.labels.visitLiveCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                href="#gallery"
                variant="secondary"
                size="sm"
                className="min-h-[42px] rounded-full px-4"
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{jumpGalleryLabel}</span>
              </Button>

              <Button
                href="#proof-lab"
                variant="secondary"
                size="sm"
                className="min-h-[42px] rounded-full px-4"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary-fg)]" aria-hidden="true" />
                <span>{jumpProofLabel}</span>
              </Button>
            </div>
          </motion.div>

          {/* Right 6 Cols: Flagship Product Showcase Above the Fold */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.52,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: EASE_OUT,
            }}
            className="lg:col-span-6"
          >
            {isAbaplay ? (
              <div
                className="relative overflow-hidden rounded-[28px] border border-[var(--border-subtle)] p-5 shadow-[var(--shadow-card)] sm:p-7"
                style={{ backgroundColor: tintVar }}
              >
                <PerspectiveStage>
                  <MediaFrame
                    src="/projects/abaplay/session-desktop.png"
                    alt={item.heroMedia.alt}
                    variant="browser"
                    urlLabel={item.heroMedia.urlLabel}
                    priority
                  />
                </PerspectiveStage>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {item.heroMedia.title}
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-2.5 py-0.5 font-medium text-[var(--text-muted)]">
                    {item.heroMedia.urlLabel}
                  </span>
                </div>
              </div>
            ) : (
              <div
                className="relative overflow-hidden rounded-[28px] border border-[var(--border-subtle)] px-5 py-8 shadow-[var(--shadow-card)] sm:px-8 sm:py-10"
                style={{ backgroundColor: tintVar }}
              >
                {/* Dual Frameless Sculpted-Shadow iPhones (Zero Double Bezels) */}
                <div className="mx-auto grid max-w-[460px] grid-cols-2 items-center gap-4 sm:gap-6">
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: EASE_OUT }}
                    className="-translate-y-2 transition-transform duration-500 hover:-translate-y-3"
                  >
                    <img
                      src="/projects/luminipsi/dashboard.webp"
                      alt={item.heroMedia.alt}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="mx-auto h-auto w-full max-w-[210px] object-contain"
                      style={{ filter: 'drop-shadow(0 24px 40px rgba(15, 19, 26, 0.18))' }}
                    />
                  </motion.div>

                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.55,
                      delay: prefersReducedMotion ? 0 : 0.08,
                      ease: EASE_OUT,
                    }}
                    className="translate-y-3 transition-transform duration-500 hover:translate-y-2"
                  >
                    <img
                      src="/projects/luminipsi/calendar.webp"
                      alt={
                        item.screenshots[1]?.alt ??
                        (locale === 'en'
                          ? 'LuminiPsi clinical calendar protected against double-booking'
                          : 'Agenda clínica da LuminiPsi protegida contra double-booking')
                      }
                      loading="eager"
                      decoding="async"
                      className="mx-auto h-auto w-full max-w-[210px] object-contain"
                      style={{ filter: 'drop-shadow(0 24px 40px rgba(15, 19, 26, 0.18))' }}
                    />
                  </motion.div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {item.heroMedia.title}
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-2.5 py-0.5 font-medium text-[var(--text-muted)]">
                    PWA · TypeScript · PostgreSQL 18
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Balanced 3×2 (Desktop) / 2×3 (Mobile) Executive KPI Grid */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            delay: prefersReducedMotion ? 0 : 0.14,
            ease: EASE_OUT,
          }}
          className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-4 md:mt-12 md:grid-cols-3"
        >
          {item.metrics.map((metric) => {
            const isBusiness = metric.kind === 'business';
            return (
              <div
                key={`${metric.value}-${metric.label}`}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] md:p-6"
              >
                <div className="flex items-start justify-between gap-2">
                  <span style={{ color: isBusiness ? accentVar : 'var(--text-primary)' }}>
                    <CountUpValue
                      value={metric.value}
                      className="font-display text-2xl font-bold tracking-[-0.03em] tabular-nums sm:text-3xl"
                    />
                  </span>
                  <span
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                    style={
                      isBusiness
                        ? {
                            backgroundColor: `color-mix(in srgb, ${accentVar} 11%, transparent)`,
                            color: accentVar,
                          }
                        : {
                            backgroundColor: 'var(--bg-elevated)',
                            color: 'var(--text-muted)',
                          }
                    }
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      aria-hidden="true"
                      style={{
                        backgroundColor: isBusiness ? accentVar : 'var(--accent-primary)',
                      }}
                    />
                    <span className="hidden sm:inline">
                      {isBusiness ? businessLabel : engineeringLabel}
                    </span>
                  </span>
                </div>
                <p className="mt-3 text-xs leading-snug text-[var(--text-secondary)] sm:text-sm">
                  {metric.label}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
