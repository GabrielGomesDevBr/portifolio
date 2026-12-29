import { useEffect, useState } from 'react';

export type ViewportBreakpoint = 'XS' | 'SM' | 'MD' | 'LG' | 'XL' | '2XL';

export interface TelemetryMetrics {
  fps: number;
  width: number;
  height: number;
  breakpoint: ViewportBreakpoint;
  reducedMotion: boolean;
}

function resolveBreakpoint(width: number): ViewportBreakpoint {
  if (width >= 1536) return '2XL';
  if (width >= 1280) return 'XL';
  if (width >= 1024) return 'LG';
  if (width >= 768) return 'MD';
  if (width >= 640) return 'SM';
  return 'XS';
}

function readViewportSnapshot(): Omit<TelemetryMetrics, 'fps'> {
  if (typeof window === 'undefined') {
    return {
      width: 1440,
      height: 900,
      breakpoint: 'XL',
      reducedMotion: false,
    };
  }
  const width = window.innerWidth;
  const height = window.innerHeight;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return {
    width,
    height,
    breakpoint: resolveBreakpoint(width),
    reducedMotion,
  };
}

/**
 * Lightweight requestAnimationFrame FPS + viewport telemetry hook.
 * Guarantees zero RAF or event-listener overhead whenever `enabled` is false.
 */
export function useFps(enabled: boolean): TelemetryMetrics {
  const [metrics, setMetrics] = useState<TelemetryMetrics>(() => ({
    fps: 60,
    ...readViewportSnapshot(),
  }));

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      return;
    }

    const syncViewport = () => {
      const next = readViewportSnapshot();
      setMetrics((prev) => ({
        ...prev,
        ...next,
      }));
    };

    syncViewport();

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => syncViewport();
    motionQuery.addEventListener('change', onMotionChange);
    window.addEventListener('resize', syncViewport, { passive: true });

    let rafId = 0;
    let frames = 0;
    let lastSampleTime = performance.now();
    let active = !document.hidden;

    const tick = (now: number) => {
      if (!active) return;
      frames += 1;
      const elapsed = now - lastSampleTime;

      if (elapsed >= 500) {
        const measuredFps = Math.min(240, Math.round((frames * 1000) / elapsed));
        setMetrics((prev) =>
          prev.fps === measuredFps ? prev : { ...prev, fps: measuredFps },
        );
        frames = 0;
        lastSampleTime = now;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== 0) return;
      frames = 0;
      lastSampleTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      active = !document.hidden;
      if (active) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    if (active) {
      startLoop();
    }

    return () => {
      stopLoop();
      window.removeEventListener('resize', syncViewport);
      motionQuery.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [enabled]);

  return metrics;
}
