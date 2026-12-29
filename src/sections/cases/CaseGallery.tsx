import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Monitor, Smartphone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MediaFrame, PerspectiveStage, Reveal, SectionHeading } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { EASE_OUT, formatEditorialKicker, isPreFramedPhoneAsset } from '@/lib/motion';
import type { CaseScreenshot, FlagshipCase } from '@/types/portfolio';

interface CaseGalleryProps {
  item: FlagshipCase;
}

interface IndexedScreenshot {
  shot: CaseScreenshot;
  index: number;
}

export function CaseGallery({ item }: CaseGalleryProps) {
  const { locale } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const total = item.screenshots.length;
  const desktopRawShots: IndexedScreenshot[] = [];
  const phoneShowcaseShots: IndexedScreenshot[] = [];

  item.screenshots.forEach((shot, index) => {
    if (isPreFramedPhoneAsset(shot.src)) {
      phoneShowcaseShots.push({ shot, index });
    } else {
      desktopRawShots.push({ shot, index });
    }
  });

  const openLightbox = useCallback((index: number) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setActiveIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, goNext, goPrev]);

  const activeShot = activeIndex !== null ? item.screenshots[activeIndex] : null;
  const accentVar = item.accentToken === 'abaplay' ? 'var(--case-abaplay)' : 'var(--case-luminipsi)';
  const tintVar =
    item.accentToken === 'abaplay' ? 'var(--case-abaplay-tint)' : 'var(--case-luminipsi-tint)';
  const zoomCursor = locale === 'pt' ? 'Ampliar ↗' : 'Zoom ↗';

  const galleryTitle =
    locale === 'en'
      ? `${total} verified production screens`
      : `${total} telas reais em produção`;
  const galleryDescription =
    locale === 'en'
      ? 'Unedited captures taken directly from the live product. Select any screen to inspect in full resolution.'
      : 'Capturas reais retiradas diretamente do sistema em operação. Clique em qualquer tela para inspecionar em alta resolução.';
  const desktopSectionLabel =
    locale === 'en' ? 'Desktop Studio Interface' : 'Interface Desktop em Produção';
  const mobileSectionLabel =
    locale === 'en' ? 'Mobile & Clinical App Flows' : 'Fluxos Mobile & Operação Clínica';
  const inspectLabel = locale === 'en' ? 'Inspect full screen' : 'Inspecionar em tela cheia';
  const closeLabel = locale === 'en' ? 'Close lightbox' : 'Fechar visualização';
  const prevLabel = locale === 'en' ? 'Previous screenshot' : 'Tela anterior';
  const nextLabel = locale === 'en' ? 'Next screenshot' : 'Próxima tela';
  const kbdHint =
    locale === 'en' ? '← / → navigate · Esc close' : '← / → navegar · Esc fechar';

  return (
    <section
      id="gallery"
      className="section-arch scroll-mt-24 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]"
      aria-label={galleryTitle}
    >
      <div className="container-arch">
        <Reveal>
          <SectionHeading
            eyebrow={formatEditorialKicker(item.labels.galleryEyebrow)}
            title={galleryTitle}
            description={galleryDescription}
          />
        </Reveal>

        {/* Raw Desktop Web Captures → Full-Width Editorial Studio Window Showcase */}
        {desktopRawShots.length > 0 && (
          <div className="mt-10">
            <div className="mb-5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                <Monitor className="h-4 w-4" style={{ color: accentVar }} aria-hidden="true" />
                <span>{desktopSectionLabel}</span>
              </div>
              <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
                {desktopRawShots.length}{' '}
                {desktopRawShots.length === 1
                  ? locale === 'en'
                    ? 'featured view'
                    : 'tela em destaque'
                  : locale === 'en'
                    ? 'views'
                    : 'telas'}
              </span>
            </div>

            <div className="space-y-6">
              {desktopRawShots.map(({ shot, index }) => (
                <Reveal key={shot.src}>
                  <article
                    data-cursor={zoomCursor}
                    className="group overflow-hidden rounded-3xl border border-[var(--border-subtle)] p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-default)] sm:p-8"
                    style={{ backgroundColor: tintVar }}
                  >
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-7 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold tabular-nums text-[var(--text-muted)]">
                          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                        </span>
                        <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-xl">
                          {shot.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => openLightbox(index)}
                        aria-label={`${inspectLabel}: ${shot.title}`}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
                      >
                        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{locale === 'en' ? 'Zoom' : 'Ampliar'}</span>
                      </button>
                    </div>

                    <PerspectiveStage>
                      <MediaFrame
                        src={shot.src}
                        alt={shot.alt}
                        variant="browser"
                        urlLabel={shot.urlLabel}
                        onClick={() => openLightbox(index)}
                        className="cursor-zoom-in"
                      />
                    </PerspectiveStage>

                    <p className="mt-5 max-w-[66ch] text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
                      {shot.caption}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* Pre-Framed iPhone Captures → Strictly Frameless with Sculpted Studio Drop-Shadow */}
        {phoneShowcaseShots.length > 0 && (
          <div className={desktopRawShots.length > 0 ? 'mt-14' : 'mt-10'}>
            <div className="mb-5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                <Smartphone className="h-4 w-4" style={{ color: accentVar }} aria-hidden="true" />
                <span>{mobileSectionLabel}</span>
              </div>
              <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
                {phoneShowcaseShots.length} {locale === 'en' ? 'screens' : 'telas'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {phoneShowcaseShots.map(({ shot, index }, localIdx) => (
                <Reveal key={shot.src} delay={Math.min(localIdx * 0.04, 0.24)}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-default)]">
                    {/* Soft Atelier Showcase Well — Frameless Pre-Framed Phone */}
                    <button
                      type="button"
                      onClick={() => openLightbox(index)}
                      data-cursor={zoomCursor}
                      aria-label={`${inspectLabel}: ${shot.title}`}
                      className="relative flex flex-1 cursor-zoom-in items-center justify-center rounded-t-3xl bg-[var(--bg-elevated)] p-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-primary)] md:p-8"
                    >
                      <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--text-muted)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span
                        aria-hidden="true"
                        className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-secondary)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Expand className="h-3.5 w-3.5" />
                      </span>

                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        decoding="async"
                        className="mx-auto h-auto w-full max-w-[210px] object-contain transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5"
                        style={{ filter: 'drop-shadow(0 24px 40px rgba(15, 19, 26, 0.16))' }}
                      />
                    </button>

                    {/* Editorial Caption */}
                    <div className="flex flex-col gap-1.5 border-t border-[var(--border-subtle)] p-5">
                      <h3 className="font-display text-base font-semibold leading-snug tracking-[-0.02em] text-[var(--text-primary)]">
                        {shot.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {shot.caption}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Upgraded Studio Lightbox with Visual Thumbnail Strip */}
      <AnimatePresence>
        {activeShot && activeIndex !== null && (
          <motion.div
            key="case-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${item.name} — ${activeShot.title}`}
            data-lenis-prevent
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: EASE_OUT }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1219]/88 p-3 backdrop-blur-md sm:p-6 md:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE_OUT }}
              onClick={(event) => event.stopPropagation()}
              data-lenis-prevent
              className="flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-elevated)]"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-3.5 md:px-6">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                    <span className="font-semibold tabular-nums" style={{ color: accentVar }}>
                      {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.name}</span>
                  </div>
                  <h3 className="truncate font-display text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-lg">
                    {activeShot.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label={closeLabel}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Studio Image Stage */}
              <div
                tabIndex={0}
                className="relative flex flex-1 items-center justify-center overflow-auto bg-[var(--bg-elevated)]/75 p-5 md:p-8"
              >
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={prevLabel}
                  className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/95 text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-transform hover:scale-105 hover:border-[var(--border-strong)]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeShot.src}
                    src={activeShot.src}
                    alt={activeShot.alt}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.985 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: EASE_OUT }}
                    className={
                      isPreFramedPhoneAsset(activeShot.src)
                        ? 'max-h-[58dvh] w-auto object-contain'
                        : 'max-h-[58dvh] w-auto rounded-2xl border border-[var(--border-subtle)] object-contain shadow-[var(--shadow-elevated)]'
                    }
                    style={
                      isPreFramedPhoneAsset(activeShot.src)
                        ? { filter: 'drop-shadow(0 28px 48px rgba(15, 19, 26, 0.24))' }
                        : undefined
                    }
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label={nextLabel}
                  className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/95 text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-transform hover:scale-105 hover:border-[var(--border-strong)]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Caption + Visual Thumbnail Strip */}
              <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5 md:px-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeShot.caption}
                  </p>
                  <span className="hidden shrink-0 text-xs font-medium text-[var(--text-muted)] md:inline">
                    {kbdHint}
                  </span>
                </div>

                <div
                  tabIndex={0}
                  role="region"
                  aria-label={locale === 'en' ? 'Screenshot thumbnails' : 'Miniaturas das telas'}
                  className="mt-3.5 flex items-center gap-2.5 overflow-x-auto pb-1"
                >
                  {item.screenshots.map((shot, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`${idx + 1}. ${shot.title}`}
                        aria-current={isCurrent ? 'true' : undefined}
                        className="group/thumb relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-[var(--bg-elevated)] p-1 transition-all"
                        style={
                          isCurrent
                            ? {
                                borderColor: accentVar,
                                boxShadow: `0 0 0 2px color-mix(in srgb, ${accentVar} 28%, transparent)`,
                              }
                            : {
                                borderColor: 'var(--border-subtle)',
                                opacity: 0.7,
                              }
                        }
                      >
                        <img
                          src={shot.src}
                          alt=""
                          aria-hidden="true"
                          className="h-full w-full object-contain transition-transform group-hover/thumb:scale-105"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
