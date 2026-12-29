import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { HERO_TOPOLOGY } from '@/content/architecture';
import { useApp } from '@/context/AppContext';
import { EASE_OUT, SPRING_GENTLE, SPRING_SNAPPY } from '@/lib/motion';

export type HeroStageMode = 'abaplay' | 'luminipsi' | 'ecosystem';

export interface HeroProductStageProps {
  activeMode: HeroStageMode;
  onActiveChange: (mode: HeroStageMode) => void;
}

const TILT_SPRING = { stiffness: 220, damping: 24, mass: 0.6 };

const ACCENT_DOT: Record<string, string> = {
  abaplay: 'bg-[var(--case-abaplay)]',
  luminipsi: 'bg-[var(--case-luminipsi)]',
  systems: 'bg-[var(--case-systems)]',
  emerald: 'bg-[var(--accent-primary)]',
};

export function HeroProductStage({ activeMode, onActiveChange }: HeroProductStageProps) {
  const { content, locale } = useApp();
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const [isFinePointer, setIsFinePointer] = useState(false);
  const [selectedEcoId, setSelectedEcoId] = useState<string>(HERO_TOPOLOGY.nodes[0].id);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setIsFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const rotateX = useSpring(rawRotateX, TILT_SPRING);
  const rotateY = useSpring(rawRotateY, TILT_SPRING);
  const sheenBg = useMotionTemplate`radial-gradient(420px circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.28), transparent 65%)`;

  const tiltEnabled = isFinePointer && !reducedMotion && activeMode !== 'ecosystem';

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const clampedX = Math.max(0, Math.min(1, px));
    const clampedY = Math.max(0, Math.min(1, py));

    rawRotateY.set((clampedX - 0.5) * 11);
    rawRotateX.set((0.5 - clampedY) * 10);
    sheenX.set(clampedX * 100);
    sheenY.set(clampedY * 100);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    sheenX.set(50);
    sheenY.set(30);
  };

  const abaplay = useMemo(
    () => content.flagshipCases.find((c) => c.slug === 'abaplay') ?? content.flagshipCases[0],
    [content.flagshipCases],
  );
  const luminipsi = useMemo(
    () => content.flagshipCases.find((c) => c.slug === 'luminipsi') ?? content.flagshipCases[1],
    [content.flagshipCases],
  );

  const activeEcoNode = useMemo(
    () => HERO_TOPOLOGY.nodes.find((n) => n.id === selectedEcoId) ?? HERO_TOPOLOGY.nodes[0],
    [selectedEcoId],
  );

  const modeTabs: { id: HeroStageMode; label: string }[] = [
    { id: 'abaplay', label: 'ABAplay' },
    { id: 'luminipsi', label: 'LuminiPsi' },
    { id: 'ecosystem', label: locale === 'en' ? 'Ecosystem' : 'Ecossistema' },
  ];

  const cursorExplore = locale === 'en' ? 'Explore ↗' : 'Explorar ↗';
  const cursorInteract = locale === 'en' ? 'Interact' : 'Interagir';

  return (
    <div className="w-full min-w-0 max-w-full">
      {/* 3D Perspective Product Stage */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: '1300px' }}
        className="relative w-full"
      >
        <motion.div
          style={
            tiltEnabled
              ? {
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }
              : undefined
          }
          className="relative w-full will-change-transform"
        >
          <AnimatePresence mode="wait">
            {activeMode === 'abaplay' && (
              <motion.div
                key="stage-abaplay"
                initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.97 }}
                transition={reducedMotion ? { duration: 0 } : SPRING_GENTLE}
                className="relative pb-6 pr-2 sm:pb-10 sm:pr-6"
              >
                {/* Front Focal Plane: ABAplay Desktop Studio Window */}
                <Link
                  to={abaplay.route}
                  data-cursor={cursorExplore}
                  aria-label={`${abaplay.name} — ${abaplay.tagline}`}
                  className="group relative block overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-elevated)] transition-colors duration-200 hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
                >
                  {/* Minimal Studio Window Chrome */}
                  <div
                    aria-hidden="true"
                    className="flex h-9 items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 px-3.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]/80" />
                    </div>
                    <span className="max-w-[65%] truncate rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                      {abaplay.heroMedia.urlLabel ?? 'abaplay.app.br'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--case-abaplay)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--case-abaplay)]" />
                      <span className="hidden sm:inline">Live</span>
                    </span>
                  </div>

                  {/* Desktop Product Screenshot */}
                  <div className="relative overflow-hidden bg-[var(--case-abaplay-tint)]">
                    <img
                      src={abaplay.heroMedia.src}
                      alt={abaplay.heroMedia.alt}
                      width={1280}
                      height={800}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="block h-auto w-full object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.015]"
                    />
                    {tiltEnabled && (
                      <motion.div
                        aria-hidden="true"
                        style={{ background: sheenBg }}
                        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    )}
                  </div>
                </Link>

                {/* Peeking Frameless LuminiPsi iPhone on Right-Front Z-Plane (ZERO double bezel!) */}
                <motion.button
                  type="button"
                  onClick={() => onActiveChange('luminipsi')}
                  data-cursor={cursorInteract}
                  aria-label={
                    locale === 'en'
                      ? 'Bring LuminiPsi mobile showcase to the front'
                      : 'Trazer vitrine mobile da LuminiPsi para frente'
                  }
                  whileHover={reducedMotion ? undefined : { y: -8, scale: 1.03 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                  transition={SPRING_SNAPPY}
                  style={tiltEnabled ? { transform: 'translateZ(36px)' } : undefined}
                  className="group absolute -right-1 bottom-0 z-20 w-[104px] rounded-[24px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)] sm:right-0 sm:w-[132px] lg:w-[144px]"
                >
                  <img
                    src="/projects/luminipsi/dashboard.webp"
                    alt={luminipsi.heroMedia.alt}
                    width={420}
                    height={840}
                    loading="eager"
                    decoding="async"
                    className="block h-auto w-full select-none object-contain"
                    style={{
                      filter: 'drop-shadow(0 22px 34px rgba(15, 19, 26, 0.28))',
                    }}
                  />
                  <span className="pointer-events-none absolute -top-4 right-2 z-30 inline-flex items-center gap-1 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/95 px-2.5 py-0.5 text-[10px] font-semibold text-[var(--case-luminipsi)] shadow-[var(--shadow-card)] backdrop-blur-md sm:-top-3.5 sm:right-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--case-luminipsi)]" />
                    LuminiPsi
                  </span>
                </motion.button>

                {/* Verified Glass Proof Badge — ABAplay */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pr-24 sm:pr-36">
                  <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/92 px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-[var(--shadow-card)] backdrop-blur-md">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--case-abaplay)]" aria-hidden="true" />
                    <span className="truncate font-semibold">ABAplay</span>
                    <span className="hidden text-[var(--border-strong)] sm:inline" aria-hidden="true">
                      ·
                    </span>
                    <span className="truncate text-[var(--text-secondary)]">
                      {abaplay.statusBadge}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeMode === 'luminipsi' && (
              <motion.div
                key="stage-luminipsi"
                initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.97 }}
                transition={reducedMotion ? { duration: 0 } : SPRING_GENTLE}
                className="relative overflow-hidden rounded-[26px] border border-[var(--border-default)] bg-[var(--case-luminipsi-tint)] px-4 pt-6 pb-5 shadow-[var(--shadow-elevated)] sm:px-7 sm:pt-7 sm:pb-6"
              >
                {/* Header bar inside Sanctuary stage */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/90 px-3 py-1 text-xs font-medium text-[var(--text-primary)] backdrop-blur-md">
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--case-luminipsi)]" aria-hidden="true" />
                    <span className="font-semibold">LuminiPsi</span>
                    <span className="text-[var(--text-muted)]">·</span>
                    <span className="text-[var(--text-secondary)]">CFP & LGPD</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onActiveChange('abaplay')}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/85 px-3 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <span>ABAplay</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>

                {/* Dual Frameless LuminiPsi iPhones (ZERO double bezel!) */}
                <Link
                  to={luminipsi.route}
                  data-cursor={cursorExplore}
                  aria-label={`${luminipsi.name} — ${luminipsi.tagline}`}
                  className="group relative mx-auto grid max-w-[400px] grid-cols-2 items-center gap-4 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)] sm:gap-6"
                >
                  <motion.div
                    whileHover={reducedMotion ? undefined : { y: -6 }}
                    transition={SPRING_SNAPPY}
                    className="relative z-10"
                  >
                    <img
                      src="/projects/luminipsi/dashboard.webp"
                      alt={luminipsi.heroMedia.alt}
                      width={420}
                      height={840}
                      loading="eager"
                      decoding="async"
                      className="mx-auto block h-auto w-full max-w-[175px] object-contain"
                      style={{
                        filter: 'drop-shadow(0 24px 36px rgba(15, 19, 26, 0.22))',
                      }}
                    />
                  </motion.div>

                  <motion.div
                    whileHover={reducedMotion ? undefined : { y: -6 }}
                    transition={SPRING_SNAPPY}
                    className="relative mt-5 sm:mt-7"
                  >
                    <img
                      src="/projects/luminipsi/risk.webp"
                      alt={
                        luminipsi.screenshots.find((s) => s.src.includes('risk'))?.alt ??
                        luminipsi.heroMedia.alt
                      }
                      width={420}
                      height={840}
                      loading="lazy"
                      decoding="async"
                      className="mx-auto block h-auto w-full max-w-[168px] object-contain"
                      style={{
                        filter: 'drop-shadow(0 20px 32px rgba(15, 19, 26, 0.18))',
                      }}
                    />
                  </motion.div>
                </Link>

                {/* Verified Glass Proof Footer — LuminiPsi */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    {luminipsi.statusBadge}
                  </span>
                  <Link
                    to={luminipsi.route}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--case-luminipsi)] hover:underline"
                  >
                    <span>{locale === 'en' ? 'Open case study' : 'Ver case completo'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            )}

            {activeMode === 'ecosystem' && (
              <motion.div
                key="stage-ecosystem"
                initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
                transition={reducedMotion ? { duration: 0 } : SPRING_GENTLE}
                className="rounded-[26px] border border-[var(--border-default)] bg-[var(--bg-surface)]/95 p-4 shadow-[var(--shadow-elevated)] backdrop-blur-md sm:p-5"
              >
                <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                    <Layers className="h-3.5 w-3.5 text-[var(--accent-primary-fg)]" aria-hidden="true" />
                    <span>
                      {locale === 'en'
                        ? '6 Connected Production Modules'
                        : '6 Módulos Reais em Produção'}
                    </span>
                  </div>
                  <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                    {locale === 'en' ? 'Select to inspect' : 'Selecione para inspecionar'}
                  </span>
                </div>

                {/* 6 Clean Executive Product Cards */}
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {HERO_TOPOLOGY.nodes.map((node) => {
                    const isSelected = node.id === activeEcoNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedEcoId(node.id)}
                        aria-pressed={isSelected}
                        className={`min-h-[68px] rounded-2xl border p-3 text-left transition-all ${
                          isSelected
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] shadow-[var(--shadow-card)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-base)] hover:border-[var(--border-default)]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${ACCENT_DOT[node.accent] ?? 'bg-[var(--accent-primary)]'}`}
                            aria-hidden="true"
                          />
                          <span className="truncate text-xs font-semibold text-[var(--text-primary)]">
                            {node.label}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[var(--text-muted)]">
                          {node.subtitle[locale]}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Accessible Spec Drawer */}
                <div
                  role="region"
                  aria-live="polite"
                  className="mt-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-4"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeEcoNode.id}
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-[var(--text-primary)]">
                            {activeEcoNode.label}
                          </div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            {activeEcoNode.subtitle[locale]}
                          </div>
                        </div>
                        <Link
                          to={activeEcoNode.route}
                          data-cursor={cursorExplore}
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-full bg-[var(--text-primary)] px-3.5 py-1 text-xs font-semibold text-[var(--bg-base)] transition-opacity hover:opacity-90"
                        >
                          <span>{locale === 'en' ? 'Inspect' : 'Abrir'}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>

                      <p className="mt-2.5 flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary-fg)]"
                          aria-hidden="true"
                        />
                        <span>{activeEcoNode.invariant[locale]}</span>
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {activeEcoNode.stats[locale].map((stat) => (
                          <span
                            key={stat}
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                          >
                            <Sparkles className="h-2.5 w-2.5 text-[var(--accent-primary-fg)]" aria-hidden="true" />
                            {stat}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 3 Sleek Interactive Preview Selector Pills */}
      <div className="mt-5 flex items-center justify-center lg:justify-start">
        <div
          role="tablist"
          aria-label={locale === 'en' ? 'Featured product stage' : 'Vitrine de produtos em destaque'}
          className="inline-flex max-w-full items-center gap-1 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] p-1 shadow-[var(--shadow-card)]"
        >
          {modeTabs.map((tab) => {
            const selected = activeMode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => onActiveChange(tab.id)}
                className={`relative min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:px-5 sm:text-sm ${
                  selected
                    ? 'text-[var(--bg-base)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="hero-stage-pill"
                    transition={reducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-[var(--text-primary)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
