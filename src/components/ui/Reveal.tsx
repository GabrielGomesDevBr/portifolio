import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT, VIEWPORT_ONCE } from '@/lib/motion';

export interface RevealProps {
  delay?: number;
  y?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Smooth GPU-only scroll entrance using VIEWPORT_ONCE ({ once: true, amount: 'some' })
 * and immediate visibility under prefers-reduced-motion.
 */
export function Reveal({
  delay = 0,
  y = 16,
  className = '',
  children,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className || undefined}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.48,
        delay,
        ease: EASE_OUT,
      }}
      className={className || undefined}
    >
      {children}
    </motion.div>
  );
}
