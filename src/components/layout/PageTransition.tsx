import { useEffect, useRef, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { pageTransitionVariants } from '@/lib/motion';

export interface PageTransitionProps {
  routeKey: string;
  children: ReactNode;
}

/**
 * Snappy 220ms crossfade + subtle vertical settle (y: 8 -> 0) for route changes.
 * Instant under prefers-reduced-motion; shifts keyboard focus to #main-content.
 */
export function PageTransition({ routeKey, children }: PageTransitionProps) {
  const shouldReduceMotion = useReducedMotion();
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.focus({ preventScroll: true });
    }
  }, [routeKey]);

  if (shouldReduceMotion) {
    return <div key={routeKey}>{children}</div>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={routeKey}
        variants={pageTransitionVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
