import { useRef, type MouseEvent, type MouseEventHandler, type ReactNode } from 'react';

export interface SpotlightCardProps {
  className?: string;
  as?: 'div' | 'article' | 'li' | 'section';
  accent?: 'emerald' | 'sky' | 'teal' | 'amber';
  children: ReactNode;
  onClick?: MouseEventHandler;
  id?: string;
  dataCursor?: string;
}

const SPOTLIGHT_ACCENT_GRADIENT: Record<NonNullable<SpotlightCardProps['accent']>, string> = {
  emerald: 'var(--spotlight-color)',
  sky: 'color-mix(in srgb, var(--case-abaplay) 8%, transparent)',
  teal: 'color-mix(in srgb, var(--case-luminipsi) 8%, transparent)',
  amber: 'color-mix(in srgb, var(--case-systems) 8%, transparent)',
};

/**
 * Luminous Warm Porcelain / Velvet Night studio card with multi-layered elevation shadow,
 * subtle cursor-tracking radial specular sheen (zero React re-renders), and gentle -2px hover lift.
 */
export function SpotlightCard({
  className = '',
  as = 'div',
  accent = 'emerald',
  children,
  onClick,
  id,
  dataCursor,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    node.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  const Component = as;
  const spotColor = SPOTLIGHT_ACCENT_GRADIENT[accent];

  const setCardNode = (node: HTMLElement | null) => {
    cardRef.current = node;
  };

  return (
    <Component
      ref={setCardNode}
      id={id}
      data-cursor={dataCursor}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      className={[
        'group relative overflow-hidden rounded-2xl',
        'border border-[var(--border-subtle)] bg-[var(--bg-surface)]',
        'shadow-[var(--shadow-card)]',
        'transition-[border-color,background-color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)]',
        'hover:border-[var(--border-default)] hover:shadow-[var(--shadow-elevated)] motion-safe:hover:-translate-y-0.5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(560px circle at var(--spot-x, 50%) var(--spot-y, 0%), ${spotColor}, transparent 68%)`,
        }}
      />
      {children}
    </Component>
  );
}
