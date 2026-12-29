import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { useApp } from '@/context/AppContext';

const HEADER_SCROLL_OFFSET = -88;

/**
 * Initializes Lenis inertial smooth scrolling ONLY on fine-pointer devices
 * when prefers-reduced-motion is not enabled. Synchronizes route changes and
 * hash anchor jumps cleanly, and pauses background scrolling while CommandPalette is open.
 */
export function SmoothScroll() {
  const { pathname, hash } = useLocation();
  const { commandOpen } = useApp();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: fine)');

    let rafId = 0;

    const teardown = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const syncEngine = () => {
      const shouldEnable = !motionQuery.matches && pointerQuery.matches;
      if (!shouldEnable) {
        teardown();
        return;
      }
      if (lenisRef.current) return;

      const lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
      });

      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };

      rafId = window.requestAnimationFrame(raf);
    };

    syncEngine();

    motionQuery.addEventListener('change', syncEngine);
    pointerQuery.addEventListener('change', syncEngine);

    return () => {
      motionQuery.removeEventListener('change', syncEngine);
      pointerQuery.removeEventListener('change', syncEngine);
      teardown();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (commandOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [commandOpen]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      let attempts = 0;
      let retryRaf = 0;

      const scrollToTarget = () => {
        const target =
          document.getElementById(targetId) ??
          (targetId.startsWith('lab-') ? document.getElementById('labs') : null);
        if (target) {
          if (lenisRef.current && !prefersReducedMotion) {
            lenisRef.current.scrollTo(target, { offset: HEADER_SCROLL_OFFSET });
          } else {
            const top =
              target.getBoundingClientRect().top +
              window.scrollY +
              HEADER_SCROLL_OFFSET;
            window.scrollTo({
              top: Math.max(0, top),
              behavior: prefersReducedMotion ? 'auto' : 'smooth',
            });
          }
          return;
        }

        if (attempts < 10) {
          attempts += 1;
          retryRaf = window.requestAnimationFrame(scrollToTarget);
        }
      };

      retryRaf = window.requestAnimationFrame(scrollToTarget);
      return () => {
        if (retryRaf !== 0) {
          window.cancelAnimationFrame(retryRaf);
        }
      };
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}
