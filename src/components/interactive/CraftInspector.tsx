import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useFps } from '@/hooks/useFps';
import { EASE_OUT } from '@/lib/motion';

/**
 * Refined floating Warm Porcelain / Velvet Night studio telemetry HUD.
 * Off by default; runs zero RAF or resize listeners while closed.
 */
export function CraftInspector() {
  const { inspectorOpen, setInspectorOpen, theme, locale } = useApp();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const { fps, width, height, breakpoint, reducedMotion } = useFps(inspectorOpen);

  const fpsColorClass =
    fps >= 50
      ? 'text-[var(--accent-primary-fg)]'
      : fps >= 30
        ? 'text-[var(--accent-amber)]'
        : 'text-[var(--accent-danger)]';

  return (
    <AnimatePresence>
      {inspectorOpen && (
        <motion.aside
          role="complementary"
          aria-label="Studio Telemetry HUD"
          data-print-hide="true"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: EASE_OUT }}
          className="fixed right-4 bottom-4 z-40 w-[280px] overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[color-mix(in_srgb,var(--bg-surface)_92%,transparent)] font-sans text-xs shadow-[var(--shadow-pill)] backdrop-blur-xl"
        >
          {/* HUD Header */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
            <span className="inline-flex items-center gap-2 font-display text-xs font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
              />
              <span>{locale === 'pt' ? 'Telemetria do Studio' : 'Studio Telemetry'}</span>
            </span>
            <button
              type="button"
              onClick={() => setInspectorOpen(false)}
              aria-label={locale === 'pt' ? 'Fechar telemetria' : 'Close telemetry HUD'}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>

          {/* Live Readout Grid */}
          <dl className="m-0 grid grid-cols-2 gap-x-3 gap-y-2.5 px-3.5 py-3 tabular-nums">
            <div className="flex flex-col gap-0.5">
              <dt className="text-[11px] font-medium text-[var(--text-muted)]">FPS</dt>
              <dd className={`m-0 font-semibold ${fpsColorClass}`}>
                {fps} <span className="font-normal text-[var(--text-muted)]">Hz</span>
              </dd>
            </div>

            <div className="flex flex-col gap-0.5">
              <dt className="text-[11px] font-medium text-[var(--text-muted)]">Viewport</dt>
              <dd className="m-0 font-medium text-[var(--text-primary)]">
                {width}×{height}{' '}
                <span className="rounded-full bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-primary-fg)]">
                  {breakpoint}
                </span>
              </dd>
            </div>

            <div className="col-span-2 flex flex-col gap-0.5">
              <dt className="text-[11px] font-medium text-[var(--text-muted)]">
                {locale === 'pt' ? 'Rota' : 'Route'}
              </dt>
              <dd className="m-0 truncate font-medium text-[var(--text-primary)]">
                {location.pathname}
                {location.hash}
              </dd>
            </div>

            <div className="flex flex-col gap-0.5">
              <dt className="text-[11px] font-medium text-[var(--text-muted)]">
                {locale === 'pt' ? 'Tema / Idioma' : 'Theme / Locale'}
              </dt>
              <dd className="m-0 font-medium text-[var(--text-primary)]">
                {theme === 'light' ? 'Porcelain' : 'Velvet'} · {locale === 'pt' ? 'PT-BR' : 'EN'}
              </dd>
            </div>

            <div className="flex flex-col gap-0.5">
              <dt className="text-[11px] font-medium text-[var(--text-muted)]">Motion</dt>
              <dd
                className={[
                  'm-0 font-medium',
                  reducedMotion
                    ? 'text-[var(--accent-amber)]'
                    : 'text-[var(--accent-primary-fg)]',
                ].join(' ')}
              >
                {reducedMotion ? 'Reduced' : 'Spring'}
              </dd>
            </div>
          </dl>

          {/* Stack Footer */}
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-[11px] text-[var(--text-muted)]">
            React 19 · Motion 12 · Lenis · Strict TS
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
