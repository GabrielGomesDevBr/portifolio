import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

const POINTER_SPRING = {
  stiffness: 520,
  damping: 36,
  mass: 0.45,
};

/**
 * Minimal frosted floating pointer tag shown ONLY on fine-pointer desktops
 * when hovering elements marked with `data-cursor="..."`.
 * Preserves the native OS cursor 100% (never sets `cursor: none`) and
 * auto-disables on touch/coarse pointers and prefers-reduced-motion.
 */
export function StudioPointerTag() {
  const shouldReduceMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const labelRef = useRef<string | null>(null);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const x = useSpring(rawX, POINTER_SPRING);
  const y = useSpring(rawY, POINTER_SPRING);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setIsFinePointer(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const enabled = isFinePointer && !shouldReduceMotion;

  useEffect(() => {
    if (!enabled) {
      if (labelRef.current !== null) {
        labelRef.current = null;
        setLabel(null);
      }
      return;
    }

    const syncLabel = (next: string | null) => {
      if (labelRef.current !== next) {
        labelRef.current = next;
        setLabel(next);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
        syncLabel(null);
        return;
      }

      rawX.set(event.clientX + 18);
      rawY.set(event.clientY + 18);

      const target = event.target instanceof Element ? event.target : null;
      const cursorHost = target?.closest('[data-cursor]');
      const nextLabel = cursorHost?.getAttribute('data-cursor')?.trim() || null;
      syncLabel(nextLabel);
    };

    const handleClear = () => {
      syncLabel(null);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleClear);
    window.addEventListener('blur', handleClear);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleClear);
      window.removeEventListener('blur', handleClear);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      data-print-hide="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-50 will-change-transform"
    >
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.14 }}
            className="inline-flex items-center rounded-full border border-[var(--border-default)] bg-[color-mix(in_srgb,var(--bg-surface)_88%,transparent)] px-3 py-1 font-sans text-xs font-medium tracking-[-0.01em] text-[var(--text-primary)] shadow-[var(--shadow-pill)] backdrop-blur-md"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
