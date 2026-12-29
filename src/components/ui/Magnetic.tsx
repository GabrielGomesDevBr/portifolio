import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export interface MagneticProps {
  /** Max displacement in pixels (clamped to <= 6px for restrained studio precision). */
  strength?: number;
  className?: string;
  children: ReactNode;
}

const MAGNETIC_SPRING = {
  stiffness: 380,
  damping: 26,
  mass: 0.45,
};

/**
 * Bounded desktop-only spring magnetic pull (<= 6px).
 * Automatically disables on touch/coarse pointers and prefers-reduced-motion.
 */
export function Magnetic({ strength = 4, className = '', children }: MagneticProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNETIC_SPRING);
  const y = useSpring(rawY, MAGNETIC_SPRING);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setIsFinePointer(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const clampedStrength = Math.min(Math.max(strength, 0), 6);
  const isEnabled = isFinePointer && !shouldReduceMotion && clampedStrength > 0;

  if (!isEnabled) {
    return <div className={`inline-flex ${className}`.trim()}>{children}</div>;
  }

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    rawX.set(Math.max(-1, Math.min(1, relX)) * clampedStrength);
    rawY.set(Math.max(-1, Math.min(1, relY)) * clampedStrength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex will-change-transform ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}
