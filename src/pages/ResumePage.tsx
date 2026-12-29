import { useState } from 'react';
import {
  Award,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Badge, Button } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { usePageMeta } from '@/hooks/usePageMeta';
import { EASE_OUT, SPRING_SNAPPY, formatEditorialKicker } from '@/lib/motion';
import type { ResumeLensId } from '@/types/portfolio';

export default function ResumePage() {
  const { content, locale } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const [lens, setLens] = useState<ResumeLensId>('fullstack');

  const resume = content.resume;
  const meta = content.meta;
  const about = content.about;
  const activeLens = resume.lenses[lens];

  usePageMeta(resume.metaTitle, resume.metaDescription, meta.ogImage);

  const lensOrder: ResumeLensId[] = ['fullstack', 'ai'];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="resume-page-wrapper bg-[var(--bg-base)] pt-10 pb-20 md:pt-14 md:pb-24">
      <div className="container-arch max-w-5xl">
        {/* Executive Dossier Control Bar (Hidden on Print via data-print-hide) */}
        <div
          data-print-hide="true"
          className="mb-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] md:p-7"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center rounded-full border border-[color-mix(in_srgb,var(--accent-primary)_26%,transparent)] bg-[var(--accent-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary-fg)]">
                {formatEditorialKicker(resume.eyebrow)}
              </span>
              <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                {locale === 'en'
                  ? 'Switch focus lens live to tailor the A4 sheet for Product / Full-Stack or Applied AI / LLM roles.'
                  : 'Alterne o foco em tempo real para adaptar a versão A4 para vagas de Produto / Full-Stack ou IA Aplicada / LLMs.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                href={meta.resumePdfPath}
                download
                variant="secondary"
                size="sm"
                className="rounded-full"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{resume.downloadPdfLabel}</span>
              </Button>
              <Button
                type="button"
                onClick={handlePrint}
                variant="primary"
                size="sm"
                magnetic
                className="rounded-full"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>{resume.printLabel}</span>
              </Button>
            </div>
          </div>

          {/* Spring-Animated Focus Lens Pill Toggle */}
          <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary-fg)]" aria-hidden="true" />
              <span>{resume.lensLabel}</span>
            </span>

            <div
              role="tablist"
              aria-label={resume.lensLabel}
              className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1"
            >
              {lensOrder.map((lensId) => {
                const option = resume.lenses[lensId];
                const isSelected = lens === lensId;
                return (
                  <button
                    key={lensId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setLens(lensId)}
                    className="relative min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors"
                    style={{
                      color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="resume-lens"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Luminous Porcelain A4 Document Sheet (100% print.css Compatible) */}
        <article className="resume-sheet rounded-3xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-elevated)] md:p-10 lg:p-12">
          {/* Document Header */}
          <header className="resume-block border-b border-[var(--border-default)] pb-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div>
                <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] md:text-4xl">
                  {resume.title}
                </h1>
                <p className="mt-1.5 font-display text-base font-semibold text-[var(--accent-primary-fg)] md:text-lg">
                  {activeLens.headline}
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {meta.location} · {meta.workModel}
                  </span>
                </p>
              </div>

              {/* Contact Metadata */}
              <div className="space-y-1.5 text-xs font-medium text-[var(--text-secondary)] md:text-right">
                <a
                  href={`mailto:${meta.email}`}
                  className="flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)] md:justify-end"
                >
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary-fg)]"
                    aria-hidden="true"
                  />
                  <span>{meta.email}</span>
                </a>
                <a
                  href={meta.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 tabular-nums transition-colors hover:text-[var(--text-primary)] md:justify-end"
                >
                  <Phone
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary-fg)]"
                    aria-hidden="true"
                  />
                  <span>{meta.phone}</span>
                </a>
                <a
                  href={meta.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)] md:justify-end"
                >
                  <Linkedin
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary-fg)]"
                    aria-hidden="true"
                  />
                  <span>linkedin.com/in/gabrielgomesdevbr</span>
                </a>
                <a
                  href={meta.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)] md:justify-end"
                >
                  <Github
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary-fg)]"
                    aria-hidden="true"
                  />
                  <span>github.com/GabrielGomesDevBr</span>
                </a>
              </div>
            </div>
          </header>

          {/* Dynamic Lens Summary + Highlighted Systems + Skills */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${locale}-${lens}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EASE_OUT }}
              className="space-y-8 pt-6"
            >
              {/* Executive Summary */}
              <section className="resume-block">
                <h2 className="mb-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  {locale === 'en' ? 'Executive Summary' : 'Resumo Executivo'}
                </h2>
                <p className="text-sm leading-[1.65] text-[var(--text-secondary)] md:text-[0.98rem]">
                  {activeLens.summary}
                </p>
              </section>

              {/* Highlighted Systems (Lens-Adaptive) */}
              <section className="resume-block">
                <h2 className="mb-4 border-b border-[var(--border-subtle)] pb-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  {resume.systemsTitle}
                </h2>
                <div className="space-y-4">
                  {activeLens.highlightedSystems.map((sys) => (
                    <div
                      key={sys.name}
                      className="resume-item rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 md:p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                          {sys.name}
                        </h3>
                        <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
                          {sys.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[var(--accent-primary-fg)]">
                        {sys.role} · {sys.impact}
                      </p>
                      <ul className="mt-2.5 space-y-1.5">
                        {sys.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] md:text-sm"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {sys.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Capabilities Matrix (Lens-Adaptive) */}
              <section className="resume-block">
                <h2 className="mb-4 border-b border-[var(--border-subtle)] pb-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  {resume.skillsTitle}
                </h2>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {activeLens.featuredSkills.map((group) => (
                    <div
                      key={group.category}
                      className="resume-item rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4"
                    >
                      <h3 className="text-xs font-bold uppercase tracking-[0.06em] text-[var(--text-primary)]">
                        {group.category}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {group.items.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          </AnimatePresence>

          {/* Professional Experience */}
          <section className="resume-block mt-8">
            <h2 className="mb-4 border-b border-[var(--border-subtle)] pb-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {resume.experienceTitle}
            </h2>
            <div className="space-y-5">
              {resume.experience.map((exp) => (
                <div key={`${exp.organization}-${exp.period}`} className="resume-item">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {exp.role}{' '}
                      <span className="font-normal text-[var(--text-secondary)]">
                        — {exp.organization}
                      </span>
                    </h3>
                    <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{exp.location}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-primary)] md:text-sm">
                    {exp.summary}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] md:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-muted)]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Languages */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
            <section className="resume-block md:col-span-8">
              <h2 className="mb-3 border-b border-[var(--border-subtle)] pb-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                {resume.educationTitle}
              </h2>
              <div className="space-y-3">
                {about.education.map((edu, idx) => (
                  <div key={edu.degree} className="resume-item">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {edu.degree}
                      </h3>
                      <Badge variant={idx === 0 ? 'emerald' : 'amber'}>{edu.status}</Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {edu.institution} ·{' '}
                      <span className="tabular-nums">{edu.period}</span>
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="resume-block md:col-span-4">
              <h2 className="mb-3 border-b border-[var(--border-subtle)] pb-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                {resume.languagesTitle}
              </h2>
              <ul className="space-y-2.5">
                {about.languages.map((lang) => (
                  <li key={lang.name} className="resume-item text-xs">
                    <span className="font-semibold text-[var(--text-primary)]">{lang.name}:</span>{' '}
                    <span className="text-[var(--text-secondary)]">{lang.level}</span>
                    {lang.note && (
                      <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                        {lang.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Verified Certifications */}
          <section className="resume-block mt-8">
            <h2 className="mb-3 border-b border-[var(--border-subtle)] pb-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {resume.certificationsTitle}
            </h2>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {about.certificates.map((cert) => (
                <li
                  key={cert.url}
                  className="resume-item flex items-start justify-between gap-2 text-xs"
                >
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    <Award
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary-fg)]"
                      aria-hidden="true"
                    />
                    <span>
                      {cert.title}
                      {cert.note ? ` (${cert.note})` : ''}
                    </span>
                    <ExternalLink
                      data-print-hide="true"
                      className="mt-0.5 h-3 w-3 shrink-0 opacity-50 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                  <span className="shrink-0 text-[11px] tabular-nums text-[var(--text-muted)]">
                    {cert.issued}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Footnote */}
          <footer className="mt-8 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
            {resume.verificationFootnote}
          </footer>
        </article>
      </div>
    </div>
  );
}
