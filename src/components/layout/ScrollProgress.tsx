import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/**
 * Ultra-crisp 2px studio jade reading progress hairline pinned to the top viewport edge.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      data-print-hide="true"
      style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent-primary)] will-change-transform"
    />
  );
}
