import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  ChevronDown,
  Code2,
  Crosshair,
  Lock,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { EASE_OUT, SPRING_SNAPPY } from '@/lib/motion';
import type { LabProps } from './ConcurrencyScheduleLab';

type TenantContextId = 'all' | 'clinic-a' | 'clinic-b' | 'clinic-c';
type ResourceFilterId = 'all' | 'sessions' | 'pei' | 'chat' | 'ada';

export function TenantIsolationLab({ compact = false }: LabProps) {
  const { content, locale } = useApp();
  const lab = content.labs.tenant;
  const reducedMotion = useReducedMotion();

  const [activeTenant, setActiveTenant] = useState<TenantContextId>('clinic-a');
  const [activeResource, setActiveResource] = useState<ResourceFilterId>('all');
  const [query, setQuery] = useState('');
  const [lockPulseKey, setLockPulseKey] = useState(0);
  const [techOpen, setTechOpen] = useState(false);
  const [probeAttempt, setProbeAttempt] = useState<{
    callerClinic: string;
    callerJwt: string;
    targetRecordId: string;
    targetOwner: string;
  } | null>(null);

  const selectedClinicObj = useMemo(
    () => lab.clinics.find((c) => c.id === activeTenant) ?? null,
    [activeTenant, lab.clinics],
  );

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lab.records.filter((rec) => {
      if (activeTenant !== 'all' && rec.clinicId !== activeTenant) return false;
      if (activeResource !== 'all' && rec.resource !== activeResource) return false;
      if (q && !`${rec.id} ${rec.title} ${rec.meta} ${rec.clinicLabel}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [activeResource, activeTenant, lab.records, query]);

  const hiddenCount = useMemo(() => {
    if (activeTenant === 'all') return 0;
    return lab.records.filter((rec) => {
      if (rec.clinicId === activeTenant) return false;
      if (activeResource !== 'all' && rec.resource !== activeResource) return false;
      return true;
    }).length;
  }, [activeResource, activeTenant, lab.records]);

  const handleTenantChange = (next: TenantContextId) => {
    setActiveTenant(next);
    setProbeAttempt(null);
    setLockPulseKey((k) => k + 1);
  };

  const handleCrossTenantProbe = () => {
    const callerId = activeTenant === 'all' ? 'clinic-a' : activeTenant;
    if (activeTenant === 'all') {
      setActiveTenant('clinic-a');
    }
    const caller = lab.clinics.find((c) => c.id === callerId) ?? lab.clinics[0];
    const neighborRecord =
      lab.records.find((r) => r.clinicId !== caller.id && r.resource === 'sessions') ??
      lab.records.find((r) => r.clinicId !== caller.id)!;

    setLockPulseKey((k) => k + 1);
    setProbeAttempt({
      callerClinic: caller.name,
      callerJwt: caller.jwtSub,
      targetRecordId: neighborRecord.id,
      targetOwner: neighborRecord.clinicLabel,
    });
  };

  const sqlClinicParam =
    activeTenant === 'all'
      ? '-- ADMIN AUDIT DEMO (no clinic_id filter)'
      : `WHERE clinic_id = '${
          activeTenant === 'clinic-a' ? 'cln_a01' : activeTenant === 'clinic-b' ? 'cln_b02' : 'cln_c03'
        }' -- derived strictly from verified JWT`;

  const sqlResourceClause =
    activeResource === 'all' ? '' : `\n  AND resource_domain = '${activeResource}'`;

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
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              ABAplay
            </span>
            <span className="rounded-full border border-[var(--cinema-border)] bg-white/5 px-2.5 py-1 text-xs font-medium text-[var(--cinema-text-secondary)]">
              {locale === 'en' ? '100% Isolated Per Clinic' : '100% Isolado por Clínica'}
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
          onClick={handleCrossTenantProbe}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-rose-400/40 bg-rose-400/12 px-4 py-2 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-400/20 active:scale-[0.97]"
        >
          <Crosshair className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
          <span>{lab.crossTenantProbeButton}</span>
        </button>
      </div>

      {/* Vault Clinic Switcher */}
      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[var(--cinema-text-secondary)]">
            {locale === 'en' ? 'Select active clinic session' : 'Selecione a sessão ativa da clínica'}
          </span>

          {/* Vault Shield Lock Pulse Pill */}
          <motion.div
            key={lockPulseKey}
            initial={reducedMotion ? false : { scale: 0.92, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={SPRING_SNAPPY}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
              activeTenant === 'all'
                ? 'border-amber-300/35 bg-amber-300/12 text-amber-200'
                : 'border-[#34D399]/40 bg-[#34D399]/14 text-[#6EE7B7]'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {activeTenant === 'all'
                ? locale === 'en'
                  ? 'Audit Demo View'
                  : 'Visão Demonstrativa'
                : `${selectedClinicObj?.name ?? ''} · ${locale === 'en' ? 'Vault Locked' : 'Cofre Isolado'}`}
            </span>
          </motion.div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {lab.clinics.map((clinic) => {
            const active = activeTenant === clinic.id;
            return (
              <button
                key={clinic.id}
                type="button"
                onClick={() => handleTenantChange(clinic.id)}
                aria-pressed={active}
                className={`min-h-[54px] rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                  active
                    ? 'border-[#5EEAD4] bg-[#5EEAD4]/14 text-[var(--cinema-text-primary)] shadow-[0_0_20px_rgba(94,234,212,0.14)]'
                    : 'border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/60 text-[var(--cinema-text-secondary)] hover:border-[var(--cinema-border-strong)] hover:text-[var(--cinema-text-primary)]'
                }`}
              >
                <div className="text-xs font-bold">{clinic.name}</div>
                <div
                  className={`mt-0.5 text-[11px] ${
                    active
                      ? 'text-[var(--cinema-text-secondary)]'
                      : 'text-[var(--cinema-text-muted)]'
                  }`}
                >
                  {locale === 'en' ? 'Isolated clinic workspace' : 'Ambiente isolado da clínica'}
                </div>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => handleTenantChange('all')}
            aria-pressed={activeTenant === 'all'}
            className={`min-h-[54px] rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
              activeTenant === 'all'
                ? 'border-amber-300/60 bg-amber-300/14 text-amber-200'
                : 'border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/40 text-[var(--cinema-text-secondary)] hover:border-[var(--cinema-border-strong)] hover:text-[var(--cinema-text-primary)]'
            }`}
          >
            <div className="text-xs font-bold">
              {locale === 'en' ? 'Compare All (Demo)' : 'Comparar Todas (Demo)'}
            </div>
            <div className="mt-0.5 text-[11px] opacity-80">
              {locale === 'en' ? '13 records across 3 clinics' : '13 registros de 3 clínicas'}
            </div>
          </button>
        </div>

        {activeTenant === 'all' && (
          <div className="flex items-center gap-2.5 rounded-xl border border-amber-300/35 bg-amber-300/10 px-3.5 py-2.5 text-xs text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{lab.allTenantsWarning}</span>
          </div>
        )}

        {/* Resource Filters + Search */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveResource('all')}
              aria-pressed={activeResource === 'all'}
              className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeResource === 'all'
                  ? 'border-[#5EEAD4] bg-[#5EEAD4]/16 text-[#5EEAD4]'
                  : 'border-[var(--cinema-border)] bg-white/5 text-[var(--cinema-text-secondary)] hover:text-[var(--cinema-text-primary)]'
              }`}
            >
              {locale === 'en' ? 'All Areas' : 'Todas as Áreas'}
            </button>
            {lab.resources.map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={() => setActiveResource(res.id)}
                aria-pressed={activeResource === res.id}
                className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeResource === res.id
                    ? 'border-[#5EEAD4] bg-[#5EEAD4]/16 text-[#5EEAD4]'
                    : 'border-[var(--cinema-border)] bg-white/5 text-[var(--cinema-text-secondary)] hover:text-[var(--cinema-text-primary)]'
                }`}
              >
                {res.label}
              </button>
            ))}
          </div>

          <div className="relative min-w-[210px] flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--cinema-text-muted)]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lab.searchPlaceholder}
              aria-label={lab.searchPlaceholder}
              className="min-h-[38px] w-full rounded-full border border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)] py-1.5 pr-4 pl-9 text-xs text-[var(--cinema-text-primary)] placeholder:text-[var(--cinema-text-muted)] focus:border-[#5EEAD4] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Shield Deflection Result Banner */}
      <AnimatePresence>
        {probeAttempt && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={SPRING_SNAPPY}
            role="status"
            aria-live="polite"
            className="mt-4 rounded-2xl border border-rose-400/40 bg-rose-400/12 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-rose-200">
                <ShieldAlert className="h-4 w-4 text-rose-300" aria-hidden="true" />
                {lab.crossTenantProbeTitle}
              </span>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#34D399]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#6EE7B7]">
                  {locale === 'en' ? '0 leaks' : '0 vazamentos'}
                </span>
                <span className="rounded-full bg-rose-500/25 px-2.5 py-0.5 text-[11px] font-bold text-rose-200">
                  404
                </span>
              </div>
            </div>
            <p className="mt-2 text-xs text-[var(--cinema-text-primary)]">
              <span className="font-semibold">{probeAttempt.callerClinic}</span> →{' '}
              <span className="font-semibold">{probeAttempt.targetRecordId}</span> (
              {probeAttempt.targetOwner})
            </p>
            <p className="mt-1 text-xs font-medium text-rose-200">
              {lab.crossTenantProbeResult}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Executive Summary + Live Filtered Vault Records */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {/* Left: Vault Guarantee Card */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/65 p-4 sm:p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold tabular-nums text-[var(--cinema-text-primary)]">
                {filteredRecords.length} {lab.rowsLabel}
              </span>
              {activeTenant !== 'all' ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#34D399]/18 px-2.5 py-0.5 text-[11px] font-semibold text-[#6EE7B7]">
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  {locale === 'en' ? '0 leaks' : '0 vazamentos'}
                </span>
              ) : (
                <span className="rounded-full bg-amber-300/18 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                  3 {locale === 'en' ? 'clinics' : 'clínicas'}
                </span>
              )}
            </div>

            {activeTenant !== 'all' && (
              <div className="rounded-xl border border-[#34D399]/30 bg-[#34D399]/10 p-3 text-xs text-[#6EE7B7]">
                <div className="font-semibold">{lab.leakedZeroLabel}</div>
                <div className="mt-0.5 opacity-90">
                  {hiddenCount}{' '}
                  {locale === 'en'
                    ? 'neighbor clinic records invisible at database level.'
                    : 'registros de outras clínicas invisíveis na camada de dados.'}
                </div>
              </div>
            )}

            <p className="text-xs leading-relaxed text-[var(--cinema-text-secondary)]">
              {lab.explanation}
            </p>
          </div>

          {/* Collapsible Technical / SQL Drawer */}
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
                  <div className="mt-3 space-y-2.5 rounded-xl border border-[var(--cinema-border)] bg-[var(--bg-code)] p-3.5">
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-300">
                      <span>PostgreSQL 18</span>
                      <span className="text-[#5EEAD4]">
                        {selectedClinicObj ? selectedClinicObj.jwtSub : 'AUDIT_DEMO'}
                      </span>
                    </div>
                    <pre
                      tabIndex={0}
                      className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-200"
                    >
                      <code>{`SELECT id, resource, title, meta\nFROM tenant_records\n${sqlClinicParam}${sqlResourceClause};`}</code>
                    </pre>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Smooth Animated Filtered Rows */}
        <div className="lg:col-span-7">
          <div
            tabIndex={0}
            className="max-h-[360px] space-y-2.5 overflow-y-auto pr-1"
            data-lenis-prevent
          >
            <AnimatePresence mode="popLayout">
              {filteredRecords.map((rec) => (
                <motion.div
                  key={rec.id}
                  layout
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-elevated)]/75 px-4 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#5EEAD4]/14 px-2 py-0.5 text-[11px] font-semibold text-[#5EEAD4]">
                        {rec.id}
                      </span>
                      <span className="text-xs font-semibold text-[var(--cinema-text-primary)] sm:text-[13px]">
                        {rec.title}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-[var(--cinema-text-muted)]">{rec.meta}</div>
                  </div>
                  <span className="rounded-full border border-[var(--cinema-border)] bg-[var(--bg-cinema-card)] px-2.5 py-1 text-[11px] font-semibold text-[var(--cinema-text-secondary)]">
                    {rec.clinicLabel}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredRecords.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[var(--cinema-border-strong)] p-8 text-center text-xs text-[var(--cinema-text-muted)]">
                0 {lab.rowsLabel}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
