import type { MouseEvent as ReactMouseEvent } from 'react';
import { flushSync } from 'react-dom';
import type { Transition, Variants } from 'motion/react';

export const EASE_OUT: readonly [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_LIQUID: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
};

export const TRANSITION_UI: Transition = {
  duration: 0.24,
  ease: EASE_OUT,
};

export const TRANSITION_SECTION: Transition = {
  duration: 0.5,
  ease: EASE_OUT,
};

export const TRANSITION_ROUTE: Transition = {
  duration: 0.22,
  ease: EASE_OUT,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      delay,
      ease: EASE_OUT,
    },
  }),
};

export const maskRevealVariants: Variants = {
  hidden: { opacity: 0, y: '100%' },
  visible: (delay = 0) => ({
    opacity: 1,
    y: '0%',
    transition: {
      duration: 0.58,
      delay,
      ease: EASE_OUT,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: EASE_OUT,
    },
  },
};

export const pageTransitionVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_ROUTE,
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: {
      duration: 0.16,
      ease: EASE_OUT,
    },
  },
};

const PRE_FRAMED_PHONE_ASSETS = new Set<string>([
  '/projects/abaplay/agenda.png',
  '/projects/abaplay/library.webp',
  '/projects/abaplay/pei.webp',
  '/projects/abaplay/report.webp',
  '/projects/registro-sessao.webp',
  '/projects/psicologia-graficos.webp',
  '/projects/portal-pais.webp',
  '/projects/luminipsi/dashboard.webp',
  '/projects/luminipsi/calendar.webp',
  '/projects/luminipsi/patients.webp',
  '/projects/luminipsi/evolutions.webp',
  '/projects/luminipsi/risk.webp',
  '/projects/luminipsi/documents.webp',
  '/projects/luminipsi/document-editor.webp',
  '/projects/luminipsi/records.webp',
]);

/**
 * Returns true for the 15 audited iPhone-hardware-baked screenshots that MUST
 * render frameless (no double bezel, no browser chrome).
 * Returns false for raw desktop capture (/projects/abaplay/session-desktop.png)
 * and executive portrait (/profile.jpg).
 */
export function isPreFramedPhoneAsset(src: string): boolean {
  if (!src) return false;
  const cleanPath = src.split(/[?#]/)[0]?.trim() ?? '';
  const normalized = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;

  if (
    normalized === '/projects/abaplay/session-desktop.png' ||
    normalized === '/profile.jpg'
  ) {
    return false;
  }

  return (
    PRE_FRAMED_PHONE_ASSETS.has(normalized) ||
    normalized.startsWith('/projects/luminipsi/')
  );
}

/**
 * Strips legacy terminal prefixes (`01 // `, `03–05 // `, `SYS // `, `LAB // `,
 * `CASE 01 // `, `# 03 `, `# `) cleanly for Warm Porcelain editorial kickers.
 */
export function formatEditorialKicker(raw: string): string {
  if (!raw) return '';
  let cleaned = raw.trim();

  // Strip leading terminal/index prefixes like "01 // ", "03–05 // ", "CASE 01 // ", "SYS // ", "LAB 02 // ", "# 03 "
  cleaned = cleaned.replace(
    /^(?:(?:SYS|LAB|CASE|ERR|SEC)\s*\d*\s*\/\/\s*|\d+(?:[–—-]\d+)?\s*\/\/\s*|#\s*\d+(?:[–—-]\d+)?\s*|\#\s+)/i,
    '',
  );

  // Replace any remaining inline double-slash separators with a refined middle dot
  cleaned = cleaned.replace(/\s*\/\/\s*/g, ' · ');

  return cleaned.trim();
}

interface ViewTransitionLike {
  ready: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

/**
 * Triggers a 360ms Liquid Ink circular clip-path View Transition expanding from
 * the click origin (clientX, clientY), gracefully falling back to instant toggle
 * when View Transitions are unsupported or prefers-reduced-motion is active.
 */
export function runLiquidThemeTransition(
  event: ReactMouseEvent | undefined,
  toggle: () => void,
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    toggle();
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const doc = document as DocumentWithViewTransition;

  if (prefersReduced || typeof doc.startViewTransition !== 'function') {
    toggle();
    return;
  }

  let originX = window.innerWidth / 2;
  let originY = window.innerHeight / 2;

  if (event) {
    if (event.clientX !== 0 || event.clientY !== 0) {
      originX = event.clientX;
      originY = event.clientY;
    } else if (event.currentTarget instanceof Element) {
      const rect = event.currentTarget.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    }
  }

  const endRadius = Math.hypot(
    Math.max(originX, window.innerWidth - originX),
    Math.max(originY, window.innerHeight - originY),
  );

  try {
    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        toggle();
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${originX}px ${originY}px)`,
              `circle(${endRadius}px at ${originX}px ${originY}px)`,
            ],
          },
          {
            duration: 360,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {
        // Ignore skipped or aborted view transitions cleanly.
      });
  } catch {
    toggle();
  }
}
