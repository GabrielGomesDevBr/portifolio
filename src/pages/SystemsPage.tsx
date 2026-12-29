import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Film, Layers, Sparkles, Webhook } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { RagGuardrailLab } from '@/components/labs';
import { Badge, Button, Reveal, SectionHeading, SpotlightCard } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { usePageMeta } from '@/hooks/usePageMeta';
import { EASE_OUT, formatEditorialKicker } from '@/lib/motion';
import { SystemsDeepDive } from '@/sections/cases/SystemsDeepDive';

export default function SystemsPage() {
  const { content, locale } = useApp();
  const { hash } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const page = content.systemsPage;
  const exploreCursor = locale === 'pt' ? 'Explorar ↗' : 'Explore ↗';

  usePageMeta(page.metaTitle, page.metaDescription, content.meta.ogImage);

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace(/^#/, '');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [hash, prefersReducedMotion]);

  const jumpAnchors = [
    {
      id: 'asaas-billing',
      label: locale === 'en' ? 'Asaas × 2 & NFS-e' : 'Asaas × 2 & NFS-e',
    },
    {
      id: 'ai-agents-mcp',
      label: locale === 'en' ? 'AI Agents & 12-Tool MCP' : 'Agentes & MCP (12 Tools)',
    },
    {
      id: 'studio-video',
      label: 'Studio-Video 2D/3D',
    },
    {
      id: 'rag-guardrails',
      label: locale === 'en' ? 'Auditable AI & Guardrails' : 'IA Auditável & Guardrails',
    },
    {
      id: 'secondary-projects',
      label: locale === 'en' ? 'Complementary Builds' : 'Projetos & Labs',
    },
  ];

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  const systemOverviewIcons = {
    'asaas-billing': Webhook,
    'ai-agents-mcp': Sparkles,
    'studio-video': Film,
  } as const;

  const systemShortTitles: Record<string, string> = {
    'asaas-billing': 'Asaas × 2 & NFS-e',
    'ai-agents-mcp': locale === 'en' ? 'B2B Agents & 12-Tool MCP' : 'Agentes B2B & MCP (12 Tools)',
    'studio-video': locale === 'en' ? 'Studio-Video 2D/3D Engine' : 'Studio-Video 2D/3D & Dossiês',
  };

  return (
    <div>
      {/* Warm Porcelain Split Editorial Header — 7/5 Balanced Composition */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-base)] pt-8 pb-12 md:pt-12 md:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[360px] opacity-45"
          style={{
            background:
              'radial-gradient(60% 60% at 80% 10%, var(--accent-amber-soft), transparent 72%)',
          }}
        />

        <div className="container-arch relative z-10">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]"
            >
              <Link to="/" className="transition-colors hover:text-[var(--text-primary)]">
                {locale === 'en' ? 'Home' : 'Início'}
              </Link>
              <span aria-hidden="true" className="opacity-50">
                /
              </span>
              <span className="font-semibold text-[var(--accent-warm-fg)]">
                {locale === 'en' ? 'Internal Systems & AI' : 'Sistemas Internos & IA'}
              </span>
            </nav>

            <Button to="/work/abaplay" variant="ghost" size="sm" className="rounded-full">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{page.backToCasesLabel}</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left 7 Cols: Editorial Headline, Copy & Chapter Pills */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE_OUT }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center rounded-full border border-[color-mix(in_srgb,var(--accent-warm-fg)_26%,transparent)] bg-[var(--accent-amber-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-warm-fg)]">
                {formatEditorialKicker(page.eyebrow)}
              </span>

              <h1
                className="mt-4 font-display font-bold tracking-[-0.035em] text-[var(--text-primary)] text-balance"
                style={{ fontSize: 'clamp(2.2rem, 1.5rem + 2.5vw, 3.65rem)', lineHeight: 1.04 }}
              >
                {page.title}
              </h1>

              <p className="mt-4 max-w-[58ch] text-base leading-[1.65] text-[var(--text-secondary)] md:text-lg">
                {page.description}
              </p>

              {/* Sleek Sans-Serif Pill Chapter Navigation */}
              <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {page.tocLabel}
                </p>
                <nav aria-label={page.tocLabel} className="flex flex-wrap gap-2">
                  {jumpAnchors.map((anchor) => {
                    const isActive = hash === `#${anchor.id}`;
                    return (
                      <button
                        key={anchor.id}
                        type="button"
                        onClick={() => scrollToAnchor(anchor.id)}
                        className="inline-flex min-h-[38px] items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.98]"
                        style={
                          isActive
                            ? {
                                borderColor: 'var(--accent-warm-fg)',
                                backgroundColor: 'var(--accent-amber-soft)',
                                color: 'var(--text-primary)',
                              }
                            : {
                                borderColor: 'var(--border-default)',
                                backgroundColor: 'var(--bg-surface)',
                                color: 'var(--text-secondary)',
                              }
                        }
                      >
                        {anchor.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </motion.div>

            {/* Right 5 Cols: Sleek 3-Item Systems Overview Card */}
            <motion.aside
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: EASE_OUT,
              }}
              aria-label={locale === 'en' ? 'Core systems overview' : 'Resumo dos sistemas centrais'}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] md:p-6">
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    {locale === 'en' ? '3 Core Systems' : '3 Sistemas Centrais'}
                  </span>
                  <Badge variant="emerald">
                    {locale === 'en' ? 'Interactive specs' : 'Fluxos interativos'}
                  </Badge>
                </div>

                <div className="space-y-2.5">
                  {content.deepSystems.map((sys) => {
                    const Icon = systemOverviewIcons[sys.id];
                    const headlineMetric = sys.metrics[0];
                    return (
                      <button
                        key={sys.id}
                        type="button"
                        onClick={() => scrollToAnchor(sys.id)}
                        className="group flex w-full items-start justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)]"
                      >
                        <div className="flex min-w-0 items-start gap-3">
                          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent-warm-fg)] border border-[var(--border-subtle)]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                              {systemShortTitles[sys.id] ?? sys.name}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                              {sys.statusBadge}
                            </p>
                            {headlineMetric && (
                              <span className="mt-1.5 inline-flex items-center rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                                {headlineMetric.value} · {headlineMetric.label}
                              </span>
                            )}
                          </div>
                        </div>

                        <ArrowRight
                          className="mt-2 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent-warm-fg)]"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Deep Systems Interactive Workflows */}
      <SystemsDeepDive />

      {/* Obsidian Cinema Band — Embedded RAG & Ethical AI Lab */}
      <section
        id="rag-guardrails"
        className="section-arch scroll-mt-24 border-y border-[var(--cinema-border)] bg-[var(--bg-cinema)] text-[var(--cinema-text-primary)]"
        aria-label={
          locale === 'en'
            ? 'Auditable AI & Guardrails Inspector'
            : 'Inspetor de IA Auditável e Guardrails'
        }
      >
        <div className="container-arch">
          <Reveal>
            <SectionHeading
              tone="cinema"
              eyebrow={locale === 'en' ? 'Deterministic AI Governance' : 'Governança Determinística de IA'}
              title={
                locale === 'en'
                  ? 'Inspect source-grounded AI & clinical refusals live'
                  : 'Inspecione respostas ancoradas em fonte e bloqueios éticos ao vivo'
              }
              description={
                locale === 'en'
                  ? 'Test how Ada answers strictly from 58 curated Markdown articles (no vector DB, 161-question eval) and how LuminiPsi blocks clinical diagnosis prompts before any external LLM call.'
                  : 'Teste como a Ada responde estritamente a partir de 58 verbetes Markdown (sem banco vetorial, eval de 161 perguntas) e como a LuminiPsi bloqueia prompts clínicos antes de qualquer chamada externa.'
              }
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <RagGuardrailLab compact />
          </Reveal>
        </div>
      </section>

      {/* Refined Editorial Secondary Projects Bento */}
      <section
        id="secondary-projects"
        className="section-arch scroll-mt-24 bg-[var(--bg-base)]"
        aria-label={page.secondarySectionTitle}
      >
        <div className="container-arch">
          <Reveal>
            <SectionHeading
              eyebrow={formatEditorialKicker(page.secondarySectionIndex)}
              title={page.secondarySectionTitle}
              description={page.secondarySectionSubtitle}
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {content.secondaryProjects.map((project, idx) => (
              <Reveal key={project.id} delay={Math.min(idx * 0.05, 0.22)}>
                <SpotlightCard
                  as="article"
                  accent={project.level === 'Lab' ? 'emerald' : 'amber'}
                  className="flex h-full flex-col justify-between rounded-3xl p-6 shadow-[var(--shadow-card)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={project.level === 'Lab' ? 'outline' : 'emerald'}>
                        {project.level}
                      </Badge>
                      <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
                        {project.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                      {project.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex items-start gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-primary)]">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary-fg)]"
                        aria-hidden="true"
                      />
                      <span>{project.highlight}</span>
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          {/* Bottom Executive Navigation Bridge */}
          <Reveal delay={0.12} className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] md:p-8">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary-fg)]">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-[var(--text-primary)] md:text-lg">
                    {locale === 'en'
                      ? 'Explore the two live SaaS platforms powered by this infrastructure'
                      : 'Explore os dois SaaS em produção sustentados por esta infraestrutura'}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)] sm:text-sm">
                    {locale === 'en'
                      ? 'Real production screens, architectural decisions, and interactive database proofs.'
                      : 'Telas reais em produção, decisões arquiteturais e provas interativas no navegador.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <div data-cursor={exploreCursor}>
                  <Button to="/work/abaplay" variant="secondary" size="sm" className="rounded-full">
                    <span>ABAplay</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
                <div data-cursor={exploreCursor}>
                  <Button to="/work/luminipsi" variant="secondary" size="sm" className="rounded-full">
                    <span>LuminiPsi</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
                <Button to="/resume" variant="primary" size="sm" className="rounded-full">
                  <span>{locale === 'en' ? 'Open Résumé' : 'Abrir Currículo'}</span>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
