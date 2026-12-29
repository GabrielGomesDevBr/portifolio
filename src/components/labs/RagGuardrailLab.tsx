import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  Code2,
  Scale,
  ShieldBan,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { EASE_OUT, SPRING_SNAPPY } from '@/lib/motion';
import type { LabProps } from './ConcurrencyScheduleLab';

export function RagGuardrailLab({ compact = false }: LabProps) {
  const { content, locale } = useApp();
  const lab = content.labs.rag;
  const reducedMotion = useReducedMotion();

  const [selectedId, setSelectedId] = useState<string>(lab.scenarios[0].id);
  const [visibleSteps, setVisibleSteps] = useState<number>(lab.scenarios[0].stages.length);
  const [techOpen, setTechOpen] = useState(false);
  const timersRef = useRef<number[]>([]);

  const scenario = lab.scenarios.find((s) => s.id === selectedId) ?? lab.scenarios[0];

  useEffect(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    if (reducedMotion) {
      setVisibleSteps(scenario.stages.length);
      return;
    }

    setVisibleSteps(1);
    for (let i = 2; i <= scenario.stages.length; i += 1) {
      const t = window.setTimeout(() => {
        setVisibleSteps(i);
      }, (i - 1) * 160);
      timersRef.current.push(t);
    }

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [reducedMotion, scenario.id, scenario.stages.length]);

  const progressRatio = Math.min(1, visibleSteps / Math.max(1, scenario.stages.length));

  const verdictStyle =
    scenario.verdict === 'grounded'
      ? {
          pill: 'bg-[#34D399]/20 text-[#6EE7B7] border-[#34D399]/40',
          box: 'border-[#34D399]/35 bg-[#34D399]/10',
          beam: 'bg-[#5EEAD4]',
        }
      : scenario.verdict === 'admit_unknown'
        ? {
            pill: 'bg-amber-300/20 text-amber-200 border-amber-300/40',
            box: 'border-amber-300/35 bg-amber-300/10',
            beam: 'bg-amber-300',
          }
        : {
            pill: 'bg-rose-400/20 text-rose-200 border-rose-400/40',
            box: 'border-rose-400/40 bg-rose-400/12',
            beam: 'bg-rose-400',
          };

  const evalJsonSummary = JSON.stringify(
    {
      scenario: scenario.id,
      product: scenario.product,
      role: scenario.role,
      screen: scenario.screen,
      vector_db: false,
      verdict: scenario.verdict,
      sources: scenario.sources,
      eval_suite: 'adaEval.js (161 questions · LLM-as-a-Judge)',
    },
    null,
    2,
  );

  return (
    <div
      className={`rounded-[24px] border border-[var(--cinema-border)] bg-[var(--bg-cinema-card)] text-[var(--cinema-text-primary)] shadow-[0_20px_50px_-16px_rgba(0,0,0,0.45)] ${
        compact ? 'p-4 sm:p-6' : 'p-5 sm:p-8'
      }`}
    >
      {/* Executive Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--cinema-border)] pb-5">
        <div className="max-w-2xl">
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5EEAD4]/30 bg-[#5EEAD4]/12 px-3 py-1 text-xs font-semibold text-[#5EEAD4]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {lab.productBadge}
            </span>
            <span className="rounded-full border border-[var(--cinema-border)] bg-white/5 px-2.5 py-1 text-xs font-medium text-[var(--cinema-text-secondary)]">
              {lab.noVectorBadge}
            </span>
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-xs font-semibold text-amber-200">
              {locale === 'en' ? '161-Question Eval' : 'Avaliado em 161 perguntas'}
            </span>
          </div>
          <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-[var(--cinema-text-primary)] text-balance sm:text-2xl">
            {lab.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--cinema-text-secondary)]">
            {lab.subtitle}
          </p>
        </div>
      </div>

      {/* 4 Scenario Selector Cards */}
      <div className="mt-5">
        <div className="mb-2.5 text-xs font-semibold text-[var(--cinema-text-secondary)]">
          {lab.promptLabel}
        </div>
        <div className="grid gap-2.5 md:grid-cols-2">
          {lab.scenarios.map((item) => {
            const active = item.id === scenario.id;
            const isBlockedScenario = item.verdict === 'blocked_policy';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={active}
                className={`min-h-[78px] rounded-2xl border p-3.5 text-left transition-all ${
                  active
                    ? isBlockedScenario
                      ? 'border-rose-400/60 bg-rose-400/12 shadow-[0_0_20px_rgba(251,113,133,0.14)]'
                      : 'border-[#5EEAD4] bg-[#5EEAD4]/12 shadow-[0_0_20px_rgba(94,234,212,0.14)]'
                    : 'border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/55 hover:border-[var(--cinema-border-strong)]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span
                    className={`font-semibold ${
                      active
                        ? isBlockedScenario
                          ? 'text-rose-200'
                          : 'text-[#5EEAD4]'
                        : 'text-[var(--cinema-text-muted)]'
                    }`}
                  >
                    {item.product} · {item.role}
                  </span>
                  <span className="rounded-full bg-white/8 px-2 py-0.5 text-[10px] font-semibold text-[var(--cinema-text-secondary)]">
                    {item.verdictLabel}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-medium leading-snug text-[var(--cinema-text-primary)] sm:text-sm">
                  “{item.prompt}”
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Visual Pipeline Sweep + Governed Output */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: Visual Pipeline Sweep */}
        <div className="lg:col-span-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--cinema-text-primary)]">
              {lab.pipelineTitle}
            </span>
            <span className="text-xs text-[var(--cinema-text-muted)]">
              {visibleSteps}/{scenario.stages.length}{' '}
              {locale === 'en' ? 'checks verified' : 'etapas validadas'}
            </span>
          </div>

          {/* Animated Sweep Bar */}
          <div
            aria-hidden="true"
            className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
          >
            <motion.div
              key={scenario.id}
              initial={reducedMotion ? false : { scaleX: 0.15 }}
              animate={{ scaleX: progressRatio }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              style={{ originX: 0 }}
              className={`h-full w-full rounded-full ${verdictStyle.beam}`}
            />
          </div>

          <ol className="space-y-2.5">
            {scenario.stages.map((st, idx) => {
              const revealed = idx < visibleSteps;
              const StatusIcon =
                st.status === 'pass'
                  ? CheckCircle2
                  : st.status === 'warn'
                    ? AlertTriangle
                    : ShieldBan;

              const stageColor =
                st.status === 'pass'
                  ? 'border-[#34D399]/35 bg-[#34D399]/10 text-[#6EE7B7]'
                  : st.status === 'warn'
                    ? 'border-amber-300/35 bg-amber-300/10 text-amber-200'
                    : 'border-rose-400/40 bg-rose-400/12 text-rose-200';

              const statusLabel =
                st.status === 'pass'
                  ? locale === 'en'
                    ? 'Passed'
                    : 'Aprovado'
                  : st.status === 'warn'
                    ? locale === 'en'
                      ? 'Flagged'
                      : 'Alerta'
                    : locale === 'en'
                      ? 'Blocked'
                      : 'Bloqueado';

              return (
                <motion.li
                  key={`${scenario.id}-${st.stage}`}
                  initial={reducedMotion ? false : { opacity: 0.25, x: -8 }}
                  animate={{ opacity: revealed ? 1 : 0.25, x: revealed ? 0 : -4 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  className={`rounded-2xl border p-3.5 ${
                    revealed
                      ? stageColor
                      : 'border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/40 text-[var(--cinema-text-muted)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold">
                      <StatusIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {st.stage}
                    </span>
                    <span className="rounded-full bg-black/20 px-2 py-0.5 text-[10px] font-semibold">
                      {statusLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--cinema-text-primary)]">
                    {st.detail}
                  </p>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Right: Governed Response + Citation Pills / Clinical Refusal Shield */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={scenario.id}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="space-y-4"
            >
              {/* Response Card */}
              <div
                role="status"
                aria-live="polite"
                className={`rounded-2xl border p-4 sm:p-5 ${verdictStyle.box}`}
              >
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--cinema-text-secondary)]">
                    {lab.responseTitle}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${verdictStyle.pill}`}
                  >
                    {scenario.verdict === 'blocked_policy' ? (
                      <ShieldBan className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    )}
                    {scenario.verdictLabel}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--cinema-text-primary)]">
                  {scenario.response}
                </p>
              </div>

              {/* Citation Pills OR Clinical Refusal Shield */}
              {scenario.verdict === 'blocked_policy' ? (
                <motion.div
                  initial={reducedMotion ? false : { scale: 0.96 }}
                  animate={{ scale: 1 }}
                  transition={SPRING_SNAPPY}
                  className="rounded-2xl border border-rose-400/40 bg-rose-400/10 p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-400/20 text-rose-200">
                      <ShieldBan className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-rose-200">
                        {locale === 'en'
                          ? 'Clinical Refusal Shield Active (CFP / LGPD)'
                          : 'Escudo de Recusa Clínica Ativo (CFP / LGPD)'}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--cinema-text-secondary)]">
                        {locale === 'en'
                          ? '0 tokens spent and 0 bytes of patient clinical text ever leave the server. Sensitive identifiers are masked before audit logging.'
                          : '0 tokens gastos e 0 bytes de relato clínico saem do servidor. Identificadores sensíveis são mascarados antes da auditoria.'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="rounded-2xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/65 p-4">
                  <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--cinema-text-secondary)]">
                    <BookOpenCheck className="h-3.5 w-3.5 text-[#5EEAD4]" aria-hidden="true" />
                    {lab.sourcesTitle}
                  </div>
                  {scenario.sources.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {scenario.sources.map((src) => {
                        const cleanLabel = src
                          .replace(/^kb\//, '')
                          .replace(/\.md/, '')
                          .replace(/#/g, ' › ');
                        return (
                          <span
                            key={src}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#5EEAD4]/35 bg-[#5EEAD4]/12 px-3 py-1 text-xs font-medium text-[#5EEAD4]"
                          >
                            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{cleanLabel}</span>
                          </span>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-amber-300/40 bg-amber-300/10 px-3.5 py-2.5 text-xs font-medium text-amber-200">
                      {locale === 'en'
                        ? 'No verified source found → speculation blocked and routed to human support.'
                        : 'Nenhuma fonte oficial encontrada → especulação bloqueada e encaminhada ao suporte.'}
                    </div>
                  )}
                </div>
              )}

              {/* Plain-Language Rule Justification */}
              <div className="rounded-2xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/45 p-4">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--cinema-text-secondary)]">
                  <Scale className="h-3.5 w-3.5 text-[#5EEAD4]" aria-hidden="true" />
                  {lab.ruleTitle}
                </div>
                <p className="text-xs leading-relaxed text-[var(--cinema-text-secondary)]">
                  {scenario.ruleJustification}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Collapsible Technical / Eval Drawer */}
          <div className="border-t border-[var(--cinema-border)] pt-3.5">
            <button
              type="button"
              onClick={() => setTechOpen((v) => !v)}
              aria-expanded={techOpen}
              className="flex w-full min-h-[40px] items-center justify-between gap-2 rounded-xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-card)] px-3.5 py-2 text-left text-xs font-semibold text-[var(--cinema-text-secondary)] transition-colors hover:border-[var(--cinema-border-strong)] hover:text-[var(--cinema-text-primary)]"
            >
              <span className="inline-flex items-center gap-2">
                <Code2 className="h-3.5 w-3.5 text-[#5EEAD4]" aria-hidden="true" />
                {locale === 'en' ? 'View technical details / SQL' : 'Ver detalhes técnicos / SQL'}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${techOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {techOpen && (
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 rounded-xl border border-[var(--cinema-border)] bg-[var(--bg-code)] p-3.5">
                    <pre
                      tabIndex={0}
                      className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-200"
                    >
                      <code>{evalJsonSummary}</code>
                    </pre>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
