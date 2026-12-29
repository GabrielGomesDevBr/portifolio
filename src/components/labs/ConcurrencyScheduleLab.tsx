import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Code2,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
  Zap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { EASE_OUT, SPRING_SNAPPY } from '@/lib/motion';

export interface LabProps {
  compact?: boolean;
}

interface SimulatedRequest {
  id: number;
  actor: string;
  latencyMs: number;
  status: 'racing' | 'committed' | 'rejected';
  httpCode?: string;
  sqlState?: string;
}

const INITIAL_OCCUPIED = new Set<string>([
  'prof-1::13:00',
  'prof-1::14:00',
  'prof-2::14:00',
  'prof-2::16:00',
]);

const REQUEST_ACTORS_PT = [
  'Recepção #01',
  'PWA Psicóloga',
  'Recepção #02',
  'Portal Clínica',
  'Agenda Mobile',
  'Sync Tempo Real',
  'Recepção #01 (retry)',
  'Admin Unidade',
  'Portal Clínica #2',
  'PWA Psicóloga #2',
  'Agenda Mobile #2',
  'Recepção #03',
];

const REQUEST_ACTORS_EN = [
  'Reception #01',
  'Clinician PWA',
  'Reception #02',
  'Clinic Portal',
  'Mobile Schedule',
  'Live Sync',
  'Reception #01 (retry)',
  'Unit Admin',
  'Clinic Portal #2',
  'Clinician PWA #2',
  'Mobile Schedule #2',
  'Reception #03',
];

export function ConcurrencyScheduleLab({ compact = false }: LabProps) {
  const { content, locale } = useApp();
  const lab = content.labs.concurrency;
  const reducedMotion = useReducedMotion();

  const [bookedSlots, setBookedSlots] = useState<Set<string>>(() => new Set(INITIAL_OCCUPIED));
  const [selectedSlotKey, setSelectedSlotKey] = useState<string>('prof-1::15:00');
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [requests, setRequests] = useState<SimulatedRequest[]>([]);
  const [techOpen, setTechOpen] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const selectedParts = useMemo(() => {
    const [profId, time] = selectedSlotKey.split('::');
    const prof = lab.professionals.find((p) => p.id === profId) ?? lab.professionals[0];
    return { prof, time };
  }, [lab.professionals, selectedSlotKey]);

  const handleSelectSlot = (key: string) => {
    if (bookedSlots.has(key) || phase === 'running') return;
    setSelectedSlotKey(key);
    if (phase === 'done') {
      setPhase('idle');
      setRequests([]);
    }
  };

  const handleSimulate = () => {
    if (phase === 'running') return;
    let targetKey = selectedSlotKey;
    if (bookedSlots.has(targetKey)) {
      const firstOpen = lab.professionals
        .flatMap((p) => lab.slots.map((s) => `${p.id}::${s}`))
        .find((k) => !bookedSlots.has(k));
      if (!firstOpen) {
        const fresh = new Set(INITIAL_OCCUPIED);
        setBookedSlots(fresh);
        targetKey = 'prof-1::15:00';
        setSelectedSlotKey(targetKey);
      } else {
        targetKey = firstOpen;
        setSelectedSlotKey(targetKey);
      }
    }

    clearTimers();
    const actors = locale === 'en' ? REQUEST_ACTORS_EN : REQUEST_ACTORS_PT;
    const initialBatch: SimulatedRequest[] = actors.map((actor, idx) => ({
      id: idx + 1,
      actor,
      latencyMs: Number((0.4 + idx * 0.35).toFixed(1)),
      status: 'racing',
    }));

    setRequests(initialBatch);
    setPhase('running');

    if (reducedMotion) {
      setRequests(
        initialBatch.map((req, idx) =>
          idx === 0
            ? { ...req, status: 'committed', httpCode: '201 Created', sqlState: 'COMMIT' }
            : { ...req, status: 'rejected', httpCode: '409 Conflict', sqlState: '23P01' },
        ),
      );
      setBookedSlots((prev) => new Set(prev).add(targetKey));
      setPhase('done');
      return;
    }

    const commitTimer = window.setTimeout(() => {
      setRequests((prev) =>
        prev.map((req, idx) =>
          idx === 0
            ? { ...req, status: 'committed', httpCode: '201 Created', sqlState: 'COMMIT' }
            : req,
        ),
      );
      setBookedSlots((prev) => new Set(prev).add(targetKey));
    }, 280);
    timersRef.current.push(commitTimer);

    initialBatch.slice(1).forEach((req, offset) => {
      const t = window.setTimeout(() => {
        setRequests((prev) =>
          prev.map((item) =>
            item.id === req.id
              ? { ...item, status: 'rejected', httpCode: '409 Conflict', sqlState: '23P01' }
              : item,
          ),
        );
      }, 390 + offset * 44);
      timersRef.current.push(t);
    });

    const finishTimer = window.setTimeout(() => {
      setPhase('done');
    }, 390 + 11 * 44 + 140);
    timersRef.current.push(finishTimer);
  };

  const handleReset = () => {
    clearTimers();
    setBookedSlots(new Set(INITIAL_OCCUPIED));
    setSelectedSlotKey('prof-1::15:00');
    setPhase('idle');
    setRequests([]);
  };

  const committedCount = requests.filter((r) => r.status === 'committed').length;
  const rejectedCount = requests.filter((r) => r.status === 'rejected').length;

  const confirmedWord = locale === 'en' ? 'Confirmed' : 'Confirmada';
  const blockedWord = locale === 'en' ? 'Blocked' : 'Bloqueada';
  const racingWord = locale === 'en' ? 'Booking...' : 'Reservando...';

  return (
    <div
      className={`rounded-[24px] border border-[var(--cinema-border)] bg-[var(--bg-cinema-card)] text-[var(--cinema-text-primary)] shadow-[0_20px_50px_-16px_rgba(0,0,0,0.45)] ${
        compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
      }`}
    >
      {/* Executive Header */}
      <div className="flex flex-col gap-4 border-b border-[var(--cinema-border)] pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 max-w-2xl">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5EEAD4]/30 bg-[#5EEAD4]/12 px-3 py-1 text-xs font-semibold text-[#5EEAD4]">
              <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
              {lab.productBadge}
            </span>
            <span className="rounded-full border border-[var(--cinema-border)] bg-white/5 px-2.5 py-1 text-xs font-medium text-[var(--cinema-text-secondary)]">
              {locale === 'en' ? 'Zero Double-Booking' : 'Zero Agendamento Duplicado'}
            </span>
          </div>
          <h3 className="font-display text-lg font-bold tracking-[-0.025em] text-[var(--cinema-text-primary)] text-balance sm:text-xl">
            {lab.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--cinema-text-secondary)] sm:text-sm">
            {lab.subtitle}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSimulate}
            disabled={phase === 'running'}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#5EEAD4] px-5 py-2 text-xs font-bold text-[#0E1219] transition-all hover:bg-[#7CF2DF] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>{phase === 'running' ? lab.simulatingLabel : lab.simulateButton}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[var(--cinema-border-strong)] bg-white/5 px-4 py-2 text-xs font-semibold text-[var(--cinema-text-primary)] transition-colors hover:bg-white/10 active:scale-[0.97]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lab.resetButton}</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Arena */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {/* Left: Schedule Grid */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/70 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--cinema-text-primary)]">
                {locale === 'en' ? 'Clinical Calendar' : 'Agenda da Clínica'}
              </span>
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--cinema-text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  {lab.occupiedSlotLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#5EEAD4]" />
                  {lab.selectedSlotLabel}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {lab.professionals.map((prof) => (
                <div
                  key={prof.id}
                  className="rounded-xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-card)] p-3"
                >
                  <div className="mb-2.5 flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--cinema-text-primary)]">
                      {prof.name}
                    </span>
                    <span className="text-xs text-[var(--cinema-text-muted)]">
                      {prof.specialty}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {lab.slots.map((slot) => {
                      const key = `${prof.id}::${slot}`;
                      const isOccupied = bookedSlots.has(key);
                      const isSelected = selectedSlotKey === key;
                      const isJustCommitted = isSelected && isOccupied && phase !== 'idle';

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleSelectSlot(key)}
                          disabled={isOccupied && !isJustCommitted}
                          aria-pressed={isSelected}
                          aria-label={`${prof.name} ${slot} — ${
                            isJustCommitted
                              ? confirmedWord
                              : isOccupied
                                ? lab.occupiedSlotLabel
                                : isSelected
                                  ? lab.selectedSlotLabel
                                  : lab.openSlotLabel
                          }`}
                          className={`relative flex min-h-[48px] flex-col items-center justify-center rounded-xl border px-2 py-1.5 text-xs transition-all ${
                            isJustCommitted
                              ? 'border-[#34D399] bg-[#34D399]/18 text-[#6EE7B7] shadow-[0_0_20px_rgba(52,211,153,0.22)]'
                              : isOccupied
                                ? 'cursor-not-allowed border-white/5 bg-white/[0.03] text-[var(--cinema-text-muted)] opacity-60'
                                : isSelected
                                  ? 'border-[#5EEAD4] bg-[#5EEAD4]/14 text-[#5EEAD4]'
                                  : 'border-[var(--cinema-border)] bg-white/[0.04] text-[var(--cinema-text-secondary)] hover:border-[#5EEAD4]/60 hover:text-[var(--cinema-text-primary)]'
                          }`}
                        >
                          <span className="font-semibold tabular-nums">{slot}</span>
                          <span className="mt-0.5 text-[10px] font-medium leading-none">
                            {isJustCommitted
                              ? confirmedWord
                              : isOccupied
                                ? lab.occupiedSlotLabel
                                : isSelected
                                  ? locale === 'en'
                                    ? 'Target'
                                    : 'Alvo'
                                  : lab.openSlotLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Executive Plain-Language Outcome Summary */}
          <div
            role="status"
            aria-live="polite"
            className={`rounded-2xl border p-4 transition-colors ${
              phase === 'done'
                ? 'border-[#34D399]/40 bg-[#34D399]/10'
                : 'border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/50'
            }`}
          >
            {phase === 'done' ? (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={SPRING_SNAPPY}
                className="space-y-2"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#34D399]/20 px-2.5 py-1 text-[#6EE7B7]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    1 {confirmedWord}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-400/18 px-2.5 py-1 text-rose-200">
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    11 {blockedWord}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--cinema-text-secondary)]">
                  {locale === 'en'
                    ? `Only one booking locked ${selectedParts.prof.name} at ${selectedParts.time}. The remaining 11 simultaneous attempts were cleanly deflected by the database lock with zero schedule overlap.`
                    : `Apenas uma reserva travou ${selectedParts.prof.name} às ${selectedParts.time}. As outras 11 tentativas simultâneas foram barradas atomicamente pelo banco, sem sobreposição de horário.`}
                </p>
              </motion.div>
            ) : (
              <p className="text-xs leading-relaxed text-[var(--cinema-text-secondary)]">
                {locale === 'en'
                  ? 'Instead of trusting app-level checks that fail when reception and clinicians click at the same millisecond, the database itself enforces a single winner.'
                  : 'Em vez de depender de verificações em memória que falham quando recepção e psicólogo clicam no mesmo instante, o próprio banco garante um único vencedor.'}
              </p>
            )}
          </div>
        </div>

        {/* Right: 12 Visual Booking Pulses Racing into Target Slot */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/60 p-4 sm:p-5 lg:col-span-7">
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--cinema-text-primary)]">
                <Zap className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>
                  {locale === 'en'
                    ? `12 Simultaneous Attempts → ${selectedParts.prof.name} @ ${selectedParts.time}`
                    : `12 Tentativas Simultâneas → ${selectedParts.prof.name} às ${selectedParts.time}`}
                </span>
              </div>
              {requests.length > 0 && (
                <div className="flex items-center gap-2 text-xs font-semibold tabular-nums">
                  <span className="rounded-full bg-[#34D399]/18 px-2.5 py-0.5 text-[#6EE7B7]">
                    {committedCount} {confirmedWord}
                  </span>
                  <span className="rounded-full bg-rose-400/18 px-2.5 py-0.5 text-rose-200">
                    {rejectedCount} {blockedWord}
                  </span>
                </div>
              )}
            </div>

            {requests.length === 0 ? (
              <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--cinema-border-strong)] bg-[var(--bg-cinema-card)]/60 px-5 py-8 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5EEAD4]/12 text-[#5EEAD4]">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="max-w-sm text-sm font-medium text-[var(--cinema-text-primary)]">
                  {lab.statusIdle}
                </p>
                <p className="mt-1.5 max-w-md text-xs text-[var(--cinema-text-muted)]">
                  {locale === 'en'
                    ? 'Watch 12 concurrent booking pulses race into the selected slot — 1 locks Emerald while 11 rebound Rose.'
                    : 'Veja 12 pulsos de reserva disputando o mesmo horário — 1 trava em Esmeralda enquanto 11 recuam bloqueados.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                <AnimatePresence initial={false}>
                  {requests.map((req) => {
                    const isCommitted = req.status === 'committed';
                    const isRejected = req.status === 'rejected';
                    return (
                      <motion.div
                        key={req.id}
                        layout
                        initial={reducedMotion ? false : { opacity: 0, x: -16, scale: 0.94 }}
                        animate={
                          reducedMotion
                            ? { opacity: 1, x: 0, scale: 1 }
                            : isCommitted
                              ? { opacity: 1, x: 0, scale: [1, 1.05, 1] }
                              : isRejected
                                ? { opacity: 1, x: [6, -4, 0], scale: 1 }
                                : { opacity: 1, x: 4, scale: 1 }
                        }
                        transition={isCommitted ? SPRING_SNAPPY : { duration: 0.28, ease: EASE_OUT }}
                        className={`relative overflow-hidden rounded-xl border px-3 py-2.5 text-xs transition-colors ${
                          isCommitted
                            ? 'border-[#34D399] bg-[#34D399]/18 text-[#6EE7B7] shadow-[0_0_24px_rgba(52,211,153,0.22)]'
                            : isRejected
                              ? 'border-rose-400/35 bg-rose-400/10 text-rose-200'
                              : 'border-amber-300/35 bg-amber-300/10 text-amber-200'
                        }`}
                      >
                        {/* Pulse lane indicator */}
                        <div className="flex items-center justify-between gap-1 text-[11px]">
                          <span className="font-bold tabular-nums">
                            #{String(req.id).padStart(2, '0')}
                          </span>
                          <span className="tabular-nums opacity-80">+{req.latencyMs}ms</span>
                        </div>
                        <div className="mt-0.5 truncate text-[11px] font-medium text-[var(--cinema-text-secondary)]">
                          {req.actor}
                        </div>
                        <div className="mt-2 flex items-center gap-1.5 font-semibold">
                          {isCommitted ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#34D399]" aria-hidden="true" />
                              <span>{confirmedWord}</span>
                            </>
                          ) : isRejected ? (
                            <>
                              <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-300" aria-hidden="true" />
                              <span>{blockedWord}</span>
                            </>
                          ) : (
                            <span>{racingWord}</span>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Collapsible Technical / SQL Drawer (Opt-In Only!) */}
          <div className="mt-5 border-t border-[var(--cinema-border)] pt-4">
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
                  <div className="mt-3 space-y-3 rounded-xl border border-[var(--cinema-border)] bg-[var(--bg-code)] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-300">
                      <span>{lab.sqlTitle}</span>
                      <span className="rounded bg-[#5EEAD4]/15 px-2 py-0.5 text-[#5EEAD4]">
                        SQLSTATE 23P01 · HTTP 409
                      </span>
                    </div>
                    <pre
                      tabIndex={0}
                      className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-200"
                    >
                      <code>{lab.sqlCode}</code>
                    </pre>
                    <p className="text-xs leading-relaxed text-[var(--cinema-text-muted)]">
                      {lab.committedLabel} · {lab.rejectedLabel} — {lab.explanation}
                    </p>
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
