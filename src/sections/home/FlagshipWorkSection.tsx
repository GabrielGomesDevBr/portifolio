import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import {
  Badge,
  Button,
  MediaFrame,
  PerspectiveStage,
  Reveal,
  SectionHeading,
  SpotlightCard,
} from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { formatEditorialKicker } from '@/lib/motion';

export function FlagshipWorkSection() {
  const { content, locale } = useApp();
  const reducedMotion = useReducedMotion();
  const section = content.homeSections.flagship;

  const abaplay = content.flagshipCases.find((c) => c.slug === 'abaplay') ?? content.flagshipCases[0];
  const luminipsi =
    content.flagshipCases.find((c) => c.slug === 'luminipsi') ?? content.flagshipCases[1];

  const luminiDashboard =
    luminipsi.screenshots.find((s) => s.src.includes('dashboard')) ?? luminipsi.heroMedia;
  const luminiRisk =
    luminipsi.screenshots.find((s) => s.src.includes('risk')) ?? luminipsi.screenshots[1];

  const luminiStageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: luminiStageRef,
    offset: ['start end', 'end start'],
  });
  const phoneLeftY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const phoneRightY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  const cursorExplore = locale === 'en' ? 'Explore ↗' : 'Explorar ↗';

  return (
    <section
      id="work"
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

        <div className="mt-12 space-y-10">
          {/* Flagship 01 — ABAplay on Indigo-Mist Atelier Card */}
          <Reveal>
            <article className="overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--case-abaplay-tint)] p-6 shadow-[var(--shadow-card)] sm:p-9 lg:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Editorial Copy & Proof Left */}
                <div className="space-y-5 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/85 px-3 py-1 text-xs font-semibold text-[var(--case-abaplay)]">
                      {abaplay.category}
                    </span>
                    <Badge variant="emerald" pulse>
                      {abaplay.statusBadge}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] text-balance sm:text-4xl">
                      {abaplay.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-[var(--text-muted)]">
                      {abaplay.period}
                    </p>
                  </div>

                  <p className="max-w-[54ch] text-sm leading-[1.65] text-[var(--text-secondary)] sm:text-base">
                    {abaplay.shortDescription}
                  </p>

                  <ul className="space-y-2.5">
                    {abaplay.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--case-abaplay)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Compact Key Metrics */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    {abaplay.metrics.slice(0, 4).map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-3.5 py-3 shadow-[0_1px_2px_rgba(15,19,26,0.03)]"
                      >
                        <div className="font-display text-xl font-bold tabular-nums text-[var(--text-primary)]">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {abaplay.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button variant="primary" size="md" to={abaplay.route} className="rounded-full">
                      <span>{section.exploreCta}</span>
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button
                      variant="secondary"
                      size="md"
                      href={abaplay.liveUrl}
                      external
                      className="rounded-full"
                    >
                      <span>{section.liveCta}</span>
                      <ArrowUpRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                {/* Scroll 3D Un-Tilt Real Production Screenshot Right */}
                <div className="lg:col-span-7" data-cursor={cursorExplore}>
                  <PerspectiveStage>
                    <Link
                      to={abaplay.route}
                      aria-label={`${abaplay.name} — ${section.exploreCta}`}
                      className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
                    >
                      <MediaFrame
                        src={abaplay.heroMedia.src}
                        alt={abaplay.heroMedia.alt}
                        caption={abaplay.heroMedia.caption}
                        variant="browser"
                        urlLabel={abaplay.heroMedia.urlLabel}
                        width={1280}
                        height={800}
                      />
                    </Link>
                  </PerspectiveStage>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Flagship 02 — LuminiPsi on Warm Ivory-Jade Sanctuary Card */}
          <Reveal delay={0.05}>
            <article className="overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--case-luminipsi-tint)] p-6 shadow-[var(--shadow-card)] sm:p-9 lg:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Counter-Parallax Dual Frameless iPhones Left (Zero double bezels!) */}
                <div
                  ref={luminiStageRef}
                  data-cursor={cursorExplore}
                  className="order-2 lg:order-1 lg:col-span-6"
                >
                  <Link
                    to={luminipsi.route}
                    aria-label={`${luminipsi.name} — ${section.exploreCta}`}
                    className="block rounded-3xl px-2 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)] sm:px-4"
                  >
                    <div className="mx-auto grid max-w-[460px] grid-cols-2 items-start gap-4 sm:gap-7">
                      <motion.div
                        style={reducedMotion ? undefined : { y: phoneLeftY }}
                        className="will-change-transform"
                      >
                        <MediaFrame
                          src={luminiDashboard.src}
                          alt={luminiDashboard.alt}
                          caption={luminiDashboard.title}
                          variant="mobile"
                          width={420}
                          height={840}
                        />
                      </motion.div>

                      <motion.div
                        style={reducedMotion ? undefined : { y: phoneRightY }}
                        className="mt-6 will-change-transform sm:mt-12"
                      >
                        <MediaFrame
                          src={luminiRisk.src}
                          alt={luminiRisk.alt}
                          caption={luminiRisk.title}
                          variant="mobile"
                          width={420}
                          height={840}
                        />
                      </motion.div>
                    </div>
                  </Link>
                </div>

                {/* Editorial Copy & Proof Right */}
                <div className="order-1 space-y-5 lg:order-2 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/85 px-3 py-1 text-xs font-semibold text-[var(--case-luminipsi)]">
                      {luminipsi.category}
                    </span>
                    <Badge variant="emerald" pulse>
                      {luminipsi.statusBadge}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] text-balance sm:text-4xl">
                      {luminipsi.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-[var(--text-muted)]">
                      {luminipsi.period}
                    </p>
                  </div>

                  <p className="max-w-[54ch] text-sm leading-[1.65] text-[var(--text-secondary)] sm:text-base">
                    {luminipsi.shortDescription}
                  </p>

                  <ul className="space-y-2.5">
                    {luminipsi.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--case-luminipsi)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-4">
                    {luminipsi.metrics.slice(0, 4).map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-3 py-3 shadow-[0_1px_2px_rgba(15,19,26,0.03)]"
                      >
                        <div className="font-display text-lg font-bold tabular-nums text-[var(--text-primary)]">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {luminipsi.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button variant="primary" size="md" to={luminipsi.route} className="rounded-full">
                      <span>{section.exploreCta}</span>
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button
                      variant="secondary"
                      size="md"
                      href={luminipsi.liveUrl}
                      external
                      className="rounded-full"
                    >
                      <span>{section.liveCta}</span>
                      <ArrowUpRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Core Systems 3-Column Editorial Trio */}
          <Reveal delay={0.08}>
            <div className="pt-6">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center rounded-full bg-[var(--accent-amber-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-warm-fg)]">
                    {formatEditorialKicker(section.systemsTeaserBadge)}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] text-balance sm:text-[1.75rem]">
                    {section.systemsTeaserTitle}
                  </h3>
                </div>
                <Button variant="ghost" size="sm" to="/systems/billing-and-ai" className="rounded-full">
                  <span>{section.systemsCta}</span>
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Button>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {content.deepSystems.map((sys) => (
                  <div key={sys.id} data-cursor={cursorExplore} className="h-full">
                    <SpotlightCard
                      as="article"
                      accent="amber"
                      className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[var(--case-systems)]">
                            {sys.category.split('·')[0].trim()}
                          </span>
                          <Badge variant="outline">{sys.statusBadge}</Badge>
                        </div>

                        <h4 className="mt-3.5 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[var(--text-primary)] text-balance">
                          {sys.name}
                        </h4>

                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                          {sys.tagline}
                        </p>

                        <div className="mt-5 grid grid-cols-2 gap-2.5">
                          {sys.metrics.slice(0, 2).map((m) => (
                            <div
                              key={m.label}
                              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-2.5"
                            >
                              <div className="font-display text-base font-bold tabular-nums text-[var(--text-primary)]">
                                {m.value}
                              </div>
                              <div className="mt-0.5 text-[11px] leading-tight text-[var(--text-muted)]">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                        <div className="mb-3.5 flex flex-wrap gap-1.5">
                          {sys.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <Link
                          to={`/systems/billing-and-ai#${sys.id}`}
                          className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary-fg)] transition-colors hover:underline"
                        >
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {locale === 'en' ? 'Inspect architecture' : 'Inspecionar arquitetura'}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </SpotlightCard>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
