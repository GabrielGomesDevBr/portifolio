import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  CheckCircle2,
  ChevronDown,
  Code2,
  FileCheck2,
  HeartHandshake,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { EASE_OUT, SPRING_SNAPPY } from '@/lib/motion';
import type { LabProps } from './ConcurrencyScheduleLab';

const LEVEL_WEIGHTS: Record<string, number> = {
  I: 100,
  G: 72,
  V: 55,
  M: 40,
  FP: 25,
  PP: 25,
  SR: 8,
  NR: 8,
};

const INITIAL_TRIALS: (string | null)[] = ['I', 'G', 'I', 'I', null];
const RING_RADIUS = 26;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function SessionRecorderDemo({ compact = false }: LabProps) {
  const { content, locale } = useApp();
  const lab = content.labs.session;
  const reducedMotion = useReducedMotion();

  const [trials, setTrials] = useState<(string | null)[]>(INITIAL_TRIALS);
  const [techOpen, setTechOpen] = useState(false);

  const handleSelectLevel = (trialIdx: number, code: string) => {
    setTrials((prev) => prev.map((val, i) => (i === trialIdx ? code : val)));
  };

  const handleReset = () => {
    setTrials([null, null, null, null, null]);
  };

  const stats = useMemo(() => {
    const logged = trials.filter((t): t is string => t !== null);
    const independentCount = logged.filter((code) => {
      const found = lab.levels.find((l) => l.code === code);
      return found?.independent ?? code === 'I';
    }).length;
    const rate = logged.length > 0 ? Math.round((independentCount / logged.length) * 100) : 0;
    const mastered = logged.length >= 3 && rate >= 80;

    let familyText = lab.familySummaryTemplates.empty;
    if (logged.length > 0) {
      if (rate >= 80) familyText = lab.familySummaryTemplates.mastered;
      else if (rate >= 40) familyText = lab.familySummaryTemplates.progressing;
      else familyText = lab.familySummaryTemplates.supported;
    }

    const sequence = trials.map((t) => t ?? '—').join(' · ');
    return { loggedCount: logged.length, independentCount, rate, mastered, familyText, sequence };
  }, [lab.familySummaryTemplates, lab.levels, trials]);

  const sparklinePoints = useMemo(() => {
    return trials
      .map((code, idx) => {
        if (!code) return null;
        const x = 32 + idx * 64;
        const weight = LEVEL_WEIGHTS[code] ?? 40;
        const y = 112 - (weight / 100) * 90;
        return { x, y, code, idx, weight };
      })
      .filter((pt): pt is NonNullable<typeof pt> => pt !== null);
  }, [trials]);

  const polylineStr = sparklinePoints.map((p) => `${p.x},${p.y}`).join(' ');
  const ringOffset = RING_CIRCUMFERENCE * (1 - stats.rate / 100);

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
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              {lab.productBadge}
            </span>
            <span className="rounded-full border border-[var(--cinema-border)] bg-white/5 px-2.5 py-1 text-xs font-medium text-[var(--cinema-text-secondary)]">
              {lab.programName}
            </span>
          </div>
          <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-[var(--cinema-text-primary)] text-balance sm:text-2xl">
            {lab.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--cinema-text-secondary)]">
            {lab.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[var(--cinema-border-strong)] bg-white/5 px-4 py-2 text-xs font-semibold text-[var(--cinema-text-primary)] transition-colors hover:bg-white/10 active:scale-[0.97]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lab.resetButton}</span>
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: 5 Tactile 6-Level ABA Support Chips */}
        <div className="space-y-2.5 lg:col-span-7">
          {trials.map((selectedCode, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/60 p-3.5"
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--cinema-text-primary)]">
                  {lab.trialPrefix} #{idx + 1}
                </span>
                <span className="text-xs font-medium text-[var(--cinema-text-muted)]">
                  {selectedCode
                    ? lab.levels.find((l) => l.code === selectedCode)?.label ?? selectedCode
                    : lab.emptyPromptHint}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                {lab.levels.map((lvl) => {
                  const active = selectedCode === lvl.code;
                  return (
                    <motion.button
                      key={lvl.code}
                      type="button"
                      whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                      onClick={() => handleSelectLevel(idx, lvl.code)}
                      aria-pressed={active}
                      aria-label={`${lab.trialPrefix} ${idx + 1}: ${lvl.label}`}
                      className={`min-h-[44px] rounded-xl border px-1.5 py-1.5 text-center text-xs transition-colors ${
                        active
                          ? lvl.independent
                            ? 'border-[#34D399] bg-[#34D399]/18 font-bold text-[#6EE7B7] shadow-[0_0_16px_rgba(52,211,153,0.18)]'
                            : 'border-amber-300/60 bg-amber-300/16 font-bold text-amber-200'
                          : 'border-[var(--cinema-border)] bg-[var(--bg-cinema-card)] text-[var(--cinema-text-secondary)] hover:border-[var(--cinema-border-strong)] hover:text-[var(--cinema-text-primary)]'
                      }`}
                    >
                      <div className="text-xs font-bold">{lvl.code}</div>
                      <div className="truncate text-[10px] font-medium leading-tight opacity-85">
                        {lvl.shortLabel}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right: Animated SVG Mastery Sparkline + 80% Threshold Ring + Parent Portal Summary */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          {/* Mastery Ring & Sparkline Card */}
          <div className="rounded-2xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/65 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                {/* 80% Threshold Circular Ring */}
                <div className="relative h-16 w-16 shrink-0">
                  <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle
                      cx="32"
                      cy="32"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="rgba(255,255,255,0.10)"
                      strokeWidth="5"
                    />
                    <motion.circle
                      cx="32"
                      cy="32"
                      r={RING_RADIUS}
                      fill="none"
                      stroke={stats.mastered ? '#34D399' : '#5EEAD4'}
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      initial={false}
                      animate={{ strokeDashoffset: ringOffset }}
                      transition={reducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-display text-sm font-bold tabular-nums text-[var(--cinema-text-primary)]">
                    {stats.rate}%
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-[var(--cinema-text-secondary)]">
                    {lab.clinicianChartTitle}
                  </div>
                  <div className="mt-1 text-xs text-[var(--cinema-text-muted)] tabular-nums">
                    {stats.independentCount}/{stats.loggedCount || 0}{' '}
                    {locale === 'en' ? 'independent' : 'independentes'}
                  </div>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold ${
                  stats.mastered
                    ? 'border-[#34D399]/40 bg-[#34D399]/18 text-[#6EE7B7]'
                    : 'border-amber-300/35 bg-amber-300/14 text-amber-200'
                }`}
              >
                {stats.mastered && <CheckCircle2 className="h-3 w-3" aria-hidden="true" />}
                {stats.mastered ? lab.masteryReachedLabel : lab.masteryInProgressLabel}
              </span>
            </div>

            {/* Animated Mastery Sparkline */}
            <div className="mt-4 rounded-xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-card)] p-3">
              <svg
                viewBox="0 0 320 132"
                className="h-32 w-full overflow-visible"
                role="img"
                aria-label={`${lab.clinicianChartTitle}: ${stats.rate}%`}
              >
                {/* 80% Mastery Threshold Line */}
                <line
                  x1="8"
                  y1="40"
                  x2="312"
                  y2="40"
                  stroke="#5EEAD4"
                  strokeDasharray="4 4"
                  strokeWidth="1.25"
                  opacity="0.7"
                />
                <text
                  x="312"
                  y="32"
                  textAnchor="end"
                  fill="#5EEAD4"
                  fontSize="9.5"
                  fontWeight="600"
                >
                  {locale === 'en' ? '80% Mastery' : '80% Domínio'}
                </text>

                {/* Trial Bars */}
                {trials.map((code, idx) => {
                  const x = 18 + idx * 64;
                  const weight = code ? LEVEL_WEIGHTS[code] ?? 30 : 0;
                  const barHeight = (weight / 100) * 90;
                  const y = 112 - barHeight;
                  const isIndep = code === 'I';
                  return (
                    <g key={idx}>
                      <rect
                        x={x}
                        y={22}
                        width={28}
                        height={90}
                        rx={6}
                        fill="rgba(255,255,255,0.05)"
                      />
                      {code && (
                        <motion.rect
                          x={x}
                          width={28}
                          rx={6}
                          initial={false}
                          animate={{ y, height: barHeight }}
                          transition={reducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                          fill={isIndep ? '#34D399' : '#FBBF24'}
                          opacity={isIndep ? 0.85 : 0.72}
                        />
                      )}
                      <text
                        x={x + 14}
                        y={127}
                        textAnchor="middle"
                        fill="#94A0B4"
                        fontSize="10"
                      >
                        T{idx + 1}
                      </text>
                    </g>
                  );
                })}

                {/* Sparkline Path */}
                {sparklinePoints.length > 1 && (
                  <polyline
                    points={polylineStr}
                    fill="none"
                    stroke="#F6F5F0"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                    opacity="0.9"
                  />
                )}
                {sparklinePoints.map((pt) => (
                  <circle
                    key={pt.idx}
                    cx={pt.x}
                    cy={pt.y}
                    r="3.6"
                    fill="#161C26"
                    stroke="#5EEAD4"
                    strokeWidth="2"
                  />
                ))}
              </svg>
              <div className="mt-1 text-[11px] text-[var(--cinema-text-muted)]">
                {lab.masteryThresholdLabel}
              </div>
            </div>
          </div>

          {/* Synchronized Parent Portal Summary Card */}
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-[#5EEAD4]/25 bg-[#5EEAD4]/8 p-4"
          >
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#5EEAD4]">
              <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
              {lab.familySummaryTitle}
            </div>
            <p className="text-xs leading-relaxed text-[var(--cinema-text-primary)]">
              {stats.familyText}
            </p>
          </div>

          {/* Clinical Report Preview + Opt-in Technical Payload Drawer */}
          <div className="rounded-2xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/55 p-4">
            <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-[var(--cinema-text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="h-3.5 w-3.5 text-[#5EEAD4]" aria-hidden="true" />
                {lab.reportLineTitle}
              </span>
              <span className="tabular-nums text-[#5EEAD4]">{stats.rate}%</span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--cinema-text-primary)] tabular-nums">
              {locale === 'en' ? 'Trials' : 'Tentativas'}: {stats.sequence} ·{' '}
              {stats.mastered ? lab.masteryReachedLabel : lab.masteryInProgressLabel}
            </p>

            <div className="mt-3 border-t border-[var(--cinema-border)] pt-3">
              <button
                type="button"
                onClick={() => setTechOpen((v) => !v)}
                aria-expanded={techOpen}
                className="flex w-full min-h-[38px] items-center justify-between gap-2 rounded-xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-card)] px-3 py-1.5 text-left text-xs font-semibold text-[var(--cinema-text-secondary)] transition-colors hover:border-[var(--cinema-border-strong)] hover:text-[var(--cinema-text-primary)]"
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
                    <div className="mt-2.5 rounded-xl border border-[var(--cinema-border)] bg-[var(--bg-code)] p-3">
                      <pre
                        tabIndex={0}
                        className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-200"
                      >
                        <code>
                          {JSON.stringify(
                            {
                              program: lab.programName,
                              trials: trials.map((t, i) => ({ trial: i + 1, prompt_level: t })),
                              independent_rate_pct: stats.rate,
                              mastery_threshold_pct: 80,
                              mastery_reached: stats.mastered,
                            },
                            null,
                            2,
                          )}
                        </code>
                      </pre>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
