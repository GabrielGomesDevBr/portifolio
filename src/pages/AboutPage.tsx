import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  MapPin,
  Users,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Badge, Button, Reveal, SectionHeading, SpotlightCard } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { usePageMeta } from '@/hooks/usePageMeta';
import { EASE_OUT, SPRING_SNAPPY, formatEditorialKicker } from '@/lib/motion';

export default function AboutPage() {
  const { content, locale } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const about = content.about;
  const meta = content.meta;

  const [selectedCategory, setSelectedCategory] = useState<string>('__all__');

  useEffect(() => {
    setSelectedCategory('__all__');
  }, [locale]);

  usePageMeta(about.metaTitle, about.metaDescription, meta.ogImage);

  const categories = useMemo(() => {
    const unique = new Set<string>();
    about.certificates.forEach((cert) => unique.add(cert.category));
    return Array.from(unique);
  }, [about.certificates]);

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === '__all__') return about.certificates;
    return about.certificates.filter((cert) => cert.category === selectedCategory);
  }, [about.certificates, selectedCategory]);

  const allLabel =
    locale === 'en' ? `All (${about.certificates.length})` : `Todos (${about.certificates.length})`;

  return (
    <div>
      {/* Magazine-Grade Editorial Hero — Left 7 Cols Narrative + Right 5 Cols Studio Portrait */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="container-arch">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 Cols: Editorial Headline, Pull-Quote & Human Narrative */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE_OUT }}
              className="space-y-7 lg:col-span-7"
            >
              <div>
                <span className="inline-flex items-center rounded-full border border-[color-mix(in_srgb,var(--accent-primary)_26%,transparent)] bg-[var(--accent-primary-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-primary-fg)]">
                  {formatEditorialKicker(about.eyebrow)}
                </span>

                <h1
                  className="mt-4 font-display font-bold tracking-[-0.035em] text-[var(--text-primary)] text-balance"
                  style={{ fontSize: 'clamp(2.2rem, 1.5rem + 2.6vw, 3.75rem)', lineHeight: 1.04 }}
                >
                  {about.title}
                </h1>

                <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-[var(--text-secondary)] md:text-xl">
                  {about.lead}
                </p>
              </div>

              {/* Instrument Serif Italic Editorial Pull-Quote */}
              <blockquote className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] md:p-7">
                <p className="font-serif text-2xl italic leading-[1.35] text-[var(--text-primary)] md:text-[1.7rem]">
                  “{content.storyActs.spineQuote}”
                </p>
              </blockquote>

              {/* Human Narrative */}
              <div className="space-y-4">
                {about.narrativeParagraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="max-w-[60ch] text-base leading-[1.7] text-[var(--text-secondary)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Team Collaboration Card */}
              <Reveal delay={0.08}>
                <SpotlightCard
                  accent="emerald"
                  className="rounded-3xl p-6 shadow-[var(--shadow-card)] md:p-7"
                >
                  <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-primary-fg)]">
                    <Users className="h-4 w-4" aria-hidden="true" />
                    <span>{locale === 'en' ? 'Team Collaboration' : 'Atuação em Time'}</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    {about.teamReadiness.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[var(--text-secondary)] md:text-base">
                    {about.teamReadiness.body}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
                    {about.teamReadiness.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary-fg)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            </motion.div>

            {/* Right 5 Cols: Clean 4:5 Studio Portrait (Zero Crosshair Ticks) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.52,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: EASE_OUT,
              }}
              className="lg:sticky lg:top-24 lg:col-span-5"
            >
              <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 shadow-[var(--shadow-elevated)]">
                <div className="aspect-[4/4.35] max-h-[470px] overflow-hidden rounded-2xl bg-[var(--bg-elevated)]">
                  <img
                    src={meta.profileImage}
                    alt={about.portraitAlt}
                    width={640}
                    height={800}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 space-y-3 px-1 pb-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {about.portraitCaption}
                    </p>
                    <Badge variant="emerald" pulse>
                      {locale === 'en' ? 'Available' : 'Disponível'}
                    </Badge>
                  </div>

                  <p className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary-fg)]"
                      aria-hidden="true"
                    />
                    <span>
                      {meta.location} · {meta.workModel}
                    </span>
                  </p>

                  <div className="flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
                    <Button
                      to="/resume"
                      variant="primary"
                      size="sm"
                      magnetic
                      className="flex-1 rounded-full"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{locale === 'en' ? 'Interactive Résumé' : 'Currículo'}</span>
                    </Button>
                    <Button
                      href={meta.linkedinUrl}
                      external
                      variant="secondary"
                      size="sm"
                      className="rounded-full"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </Button>
                    <Button
                      href={meta.githubUrl}
                      external
                      variant="secondary"
                      size="sm"
                      className="rounded-full"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clean Vertical Career Timeline — Warm Limestone Band */}
      <section
        id="timeline"
        className="section-arch scroll-mt-24 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65"
        aria-label={about.timelineTitle}
      >
        <div className="container-arch">
          <Reveal>
            <SectionHeading
              eyebrow={formatEditorialKicker(about.timelineEyebrow)}
              title={about.timelineTitle}
            />
          </Reveal>

          <div className="relative mt-10 space-y-6 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-px before:bg-[var(--border-default)] md:before:left-[19px]">
            {about.timeline.map((entry, idx) => (
              <Reveal key={entry.id} delay={Math.min(idx * 0.06, 0.24)}>
                <div className="relative pl-11 md:pl-14">
                  <span
                    aria-hidden="true"
                    className="absolute left-[10px] top-7 flex h-[11px] w-[11px] items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-surface)] md:left-[14px]"
                  />

                  <SpotlightCard
                    as="article"
                    className="rounded-3xl p-6 shadow-[var(--shadow-card)] md:p-7"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Briefcase
                            className="h-4 w-4 text-[var(--accent-primary-fg)]"
                            aria-hidden="true"
                          />
                          <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-xl">
                            {entry.role}
                          </h3>
                        </div>
                        <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                          {entry.organization}{' '}
                          <span className="font-normal text-[var(--text-muted)]">
                            — {entry.organizationContext}
                          </span>
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <span className="inline-block rounded-full border border-[var(--border-default)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-semibold tabular-nums text-[var(--text-primary)]">
                          {entry.period}
                        </span>
                        <p className="mt-1.5 text-xs text-[var(--text-muted)]">{entry.location}</p>
                      </div>
                    </div>

                    <p className="mt-4 max-w-[64ch] text-sm leading-[1.65] text-[var(--text-secondary)] md:text-base">
                      {entry.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {entry.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Languages Bento — Warm Porcelain Band */}
      <section
        id="education"
        className="section-arch scroll-mt-24 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]"
        aria-label={about.educationTitle}
      >
        <div className="container-arch">
          <Reveal>
            <SectionHeading
              eyebrow={formatEditorialKicker(about.educationEyebrow)}
              title={about.educationTitle}
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Education Cards (UNINOVE explicitly preserves "Trancada no 4º ano") */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {about.education.map((edu, idx) => {
                const isInProgress = idx === 0;
                return (
                  <Reveal key={edu.degree} delay={idx * 0.06}>
                    <SpotlightCard
                      accent={isInProgress ? 'emerald' : 'amber'}
                      className="flex h-full flex-col justify-between rounded-3xl p-6 shadow-[var(--shadow-card)]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-[var(--bg-elevated)] text-[var(--accent-primary-fg)]">
                            <GraduationCap className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <Badge variant={isInProgress ? 'emerald' : 'amber'}>
                            {edu.status}
                          </Badge>
                        </div>

                        <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                          {edu.institution}
                        </p>
                        <p className="mt-1 text-xs font-medium tabular-nums text-[var(--text-muted)]">
                          {edu.period}
                        </p>
                      </div>

                      <p className="mt-5 border-t border-[var(--border-subtle)] pt-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {edu.note}
                      </p>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>

            {/* Languages Bento Card */}
            <Reveal delay={0.1} className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    <Globe className="h-4 w-4 text-[var(--accent-primary-fg)]" aria-hidden="true" />
                    <span>{about.languagesTitle}</span>
                  </div>

                  <ul className="mt-5 space-y-3.5">
                    {about.languages.map((lang) => (
                      <li
                        key={lang.name}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-base font-semibold text-[var(--text-primary)]">
                            {lang.name}
                          </span>
                          <Badge variant="outline">{lang.level}</Badge>
                        </div>
                        {lang.note && (
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {lang.note}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Spring-Tabbed 11 Verified Udemy Certificates — Studio White Band */}
      <section
        id="certificates"
        className="section-arch scroll-mt-24 bg-[var(--bg-surface)]"
        aria-label={about.certificatesTitle}
      >
        <div className="container-arch">
          <Reveal>
            <SectionHeading
              eyebrow={formatEditorialKicker(about.certificatesEyebrow)}
              title={about.certificatesTitle}
              description={about.certificatesNote}
            />
          </Reveal>

          {/* Spring-Animated Rounded-Full Filter Tabs */}
          <div
            role="tablist"
            aria-label={
              locale === 'en'
                ? 'Filter certificates by category'
                : 'Filtrar certificados por categoria'
            }
            className="mt-8 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === '__all__'}
              onClick={() => setSelectedCategory('__all__')}
              className="relative min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors"
              style={{
                borderColor:
                  selectedCategory === '__all__' ? 'transparent' : 'var(--border-subtle)',
                color:
                  selectedCategory === '__all__'
                    ? 'var(--accent-primary-fg)'
                    : 'var(--text-secondary)',
                backgroundColor:
                  selectedCategory === '__all__' ? 'transparent' : 'var(--bg-base)',
              }}
            >
              {selectedCategory === '__all__' && (
                <motion.span
                  layoutId="cert-filter"
                  transition={SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 rounded-full border border-[color-mix(in_srgb,var(--accent-primary)_35%,transparent)] bg-[var(--accent-primary-soft)]"
                />
              )}
              <span className="relative z-10">{allLabel}</span>
            </button>

            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count = about.certificates.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat)}
                  className="relative min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    borderColor: isSelected ? 'transparent' : 'var(--border-subtle)',
                    color: isSelected ? 'var(--accent-primary-fg)' : 'var(--text-secondary)',
                    backgroundColor: isSelected ? 'transparent' : 'var(--bg-base)',
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="cert-filter"
                      transition={SPRING_SNAPPY}
                      className="pointer-events-none absolute inset-0 rounded-full border border-[color-mix(in_srgb,var(--accent-primary)_35%,transparent)] bg-[var(--accent-primary-soft)]"
                    />
                  )}
                  <span className="relative z-10">
                    {cat} ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Certificates Grid */}
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCertificates.map((cert) => (
              <article
                key={cert.url}
                className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-default)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="outline">{cert.category}</Badge>
                    <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
                      {cert.issued}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-base font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
                    {cert.title}
                  </h3>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
                      <Award
                        className="h-3.5 w-3.5 text-[var(--accent-primary-fg)]"
                        aria-hidden="true"
                      />
                      {cert.provider}
                    </span>
                    {cert.note && <Badge variant="amber">{cert.note}</Badge>}
                  </div>
                </div>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary-fg)] transition-opacity hover:opacity-80"
                  >
                    <span>{about.verifyLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
