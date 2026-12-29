import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Activity, CalendarCheck2, ShieldCheck, Sparkles } from 'lucide-react';
import {
  ConcurrencyScheduleLab,
  RagGuardrailLab,
  SessionRecorderDemo,
  TenantIsolationLab,
} from '@/components/labs';
import { Reveal, SectionHeading } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { EASE_OUT, SPRING_SNAPPY } from '@/lib/motion';
import type { LabId } from '@/types/portfolio';

const HASH_TO_LAB: Record<string, LabId> = {
  '#lab-concurrency': 'concurrency',
  '#lab-tenant': 'tenant',
  '#lab-rag': 'rag',
  '#lab-session': 'session',
};

export function ProofLabSection() {
  const { content, locale } = useApp();
  const section = content.labs.section;
  const reducedMotion = useReducedMotion();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState<LabId>('concurrency');

  useEffect(() => {
    const matched = HASH_TO_LAB[location.hash];
    if (matched) {
      setActiveTab(matched);
      const target = document.getElementById('labs');
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }, [location.hash, reducedMotion]);

  useEffect(() => {
    const onSelectLab = (event: Event) => {
      const custom = event as CustomEvent<{ lab?: LabId } | LabId>;
      const nextLab =
        typeof custom.detail === 'string' ? custom.detail : custom.detail?.lab;
      if (
        nextLab === 'concurrency' ||
        nextLab === 'tenant' ||
        nextLab === 'rag' ||
        nextLab === 'session'
      ) {
        setActiveTab(nextLab);
      }
    };
    window.addEventListener('gg:select-lab', onSelectLab);
    return () => window.removeEventListener('gg:select-lab', onSelectLab);
  }, []);

  // Bilingual Executive Framing Labels (Zero terminal jargon on the surface)
  const tabs = useMemo(
    () => [
      {
        id: 'concurrency' as LabId,
        label: locale === 'en' ? 'Conflict-Free Scheduling' : 'Agenda sem Conflito',
        shortLabel: locale === 'en' ? 'Scheduling' : 'Agenda',
        product: 'LuminiPsi',
        icon: CalendarCheck2,
      },
      {
        id: 'tenant' as LabId,
        label: locale === 'en' ? 'Clinic Data Isolation' : 'Isolamento por Clínica',
        shortLabel: locale === 'en' ? 'Data Isolation' : 'Isolamento',
        product: 'ABAplay',
        icon: ShieldCheck,
      },
      {
        id: 'rag' as LabId,
        label: locale === 'en' ? 'Auditable & Ethical AI' : 'IA Auditável & Ética',
        shortLabel: locale === 'en' ? 'Ethical AI' : 'IA Ética',
        product: 'Ada · LuminiPsi',
        icon: Sparkles,
      },
      {
        id: 'session' as LabId,
        label: locale === 'en' ? 'ABA Clinical Recording' : 'Registro Clínico ABA',
        shortLabel: locale === 'en' ? 'ABA Clinical' : 'Registro ABA',
        product: 'ABAplay',
        icon: Activity,
      },
    ],
    [locale],
  );

  const interactCursor = locale === 'en' ? 'Interact' : 'Interagir';

  return (
    <section
      id="labs"
      className="relative overflow-x-clip border-y border-[var(--cinema-border)] bg-[var(--bg-cinema)] py-16 text-[var(--cinema-text-primary)] md:py-20"
    >
      {/* Restrained Cinema Studio Ambient Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] opacity-60"
        style={{
          background:
            'radial-gradient(55% 60% at 50% 0%, rgba(94, 234, 212, 0.08) 0%, transparent 72%)',
        }}
      />

      {/* Invisible deep-link anchors for CommandPalette */}
      <span id="lab-concurrency" className="sr-only" aria-hidden="true" />
      <span id="lab-tenant" className="sr-only" aria-hidden="true" />
      <span id="lab-rag" className="sr-only" aria-hidden="true" />
      <span id="lab-session" className="sr-only" aria-hidden="true" />

      <div className="container-arch relative">
        <Reveal>
          <SectionHeading
            index={section.index}
            eyebrow={section.eyebrow}
            title={section.title}
            description={section.description}
            tone="cinema"
          />
        </Reveal>

        {/* Sleek Spring Pill Tabs (Bilingual Executive Framing) */}
        <Reveal delay={0.05}>
          <div
            role="tablist"
            aria-label={section.eyebrow}
            className="mt-6 grid grid-cols-2 gap-2 rounded-2xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-card)] p-2 lg:grid-cols-4"
          >
            {tabs.map((tab) => {
              const isSelected = tab.id === activeTab;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  id={`proof-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`proof-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative min-h-[56px] rounded-xl px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cinema-accent)] ${
                    isSelected
                      ? 'text-[var(--cinema-text-primary)]'
                      : 'text-[var(--cinema-text-secondary)] hover:text-[var(--cinema-text-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="proof-lab-tab"
                      transition={reducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl border border-[#5EEAD4]/35 bg-[#5EEAD4]/12 shadow-[0_4px_16px_-4px_rgba(94,234,212,0.18)]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative z-10 flex items-center gap-2.5">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isSelected
                          ? 'bg-[#5EEAD4]/18 text-[#5EEAD4]'
                          : 'bg-white/5 text-[var(--cinema-text-muted)]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold sm:text-[13px]">
                        <span className="hidden sm:inline">{tab.label}</span>
                        <span className="sm:hidden">{tab.shortLabel}</span>
                      </div>
                      <div
                        className={`truncate text-[11px] ${
                          isSelected
                            ? 'text-[var(--cinema-text-secondary)]'
                            : 'text-[var(--cinema-text-muted)]'
                        }`}
                      >
                        {tab.product}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Playable Proof Lab Widget */}
        <div
          id={`proof-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`proof-tab-${activeTab}`}
          data-cursor={interactCursor}
          className="mt-5"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
            >
              {activeTab === 'concurrency' && <ConcurrencyScheduleLab />}
              {activeTab === 'tenant' && <TenantIsolationLab />}
              {activeTab === 'rag' && <RagGuardrailLab />}
              {activeTab === 'session' && <SessionRecorderDemo />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
