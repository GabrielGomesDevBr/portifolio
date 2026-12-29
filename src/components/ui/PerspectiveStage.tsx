import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

export interface PerspectiveStageProps {
  children: ReactNode;
  className?: string;
}

function PerspectiveStageMotion({ children, className = '' }: PerspectiveStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const rawRotateX = useTransform(scrollYProgress, [0, 1], [8, 0]);
  const rawScale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  const rotateX = useSpring(rawRotateX, {
    stiffness: 220,
    damping: 30,
    mass: 0.6,
  });
  const scale = useSpring(rawScale, {
    stiffness: 220,
    damping: 30,
    mass: 0.6,
  });

  return (
    <div
      ref={containerRef}
      style={{ perspective: '1200px' }}
      className={className || undefined}
    >
      <motion.div
        style={{
          rotateX,
          scale,
          transformStyle: 'preserve-3d',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked GPU 3D perspective un-tilt (rotateX: 8deg -> 0deg, scale: 0.96 -> 1)
 * for flagship product showcases. Cleanly bypassed under prefers-reduced-motion.
 */
export function PerspectiveStage({ children, className = '' }: PerspectiveStageProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className || undefined}>{children}</div>;
  }

  return <PerspectiveStageMotion className={className}>{children}</PerspectiveStageMotion>;
}
