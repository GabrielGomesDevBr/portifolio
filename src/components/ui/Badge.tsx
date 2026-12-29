import type { ReactNode } from 'react';

export interface BadgeProps {
  variant?: 'default' | 'emerald' | 'amber' | 'danger' | 'outline';
  pulse?: boolean;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<BadgeProps['variant']>, string> = {
  default:
    'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
  emerald:
    'bg-[var(--accent-primary-soft)] text-[var(--accent-primary-fg)] border-[color-mix(in_srgb,var(--accent-primary)_26%,transparent)]',
  amber:
    'bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] border-[color-mix(in_srgb,var(--accent-amber)_28%,transparent)]',
  danger:
    'bg-[var(--accent-danger-soft)] text-[var(--accent-danger)] border-[color-mix(in_srgb,var(--accent-danger)_28%,transparent)]',
  outline:
    'bg-transparent text-[var(--text-secondary)] border-[var(--border-default)]',
};

const PULSE_DOT_CLASSES: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'bg-[var(--accent-primary)]',
  emerald: 'bg-[var(--accent-primary)]',
  amber: 'bg-[var(--accent-amber)]',
  danger: 'bg-[var(--accent-danger)]',
  outline: 'bg-[var(--accent-primary)]',
};

/**
 * Clean sans-serif editorial status pill with tabular numerals and optional soft live pulse.
 */
export function Badge({
  variant = 'default',
  pulse = false,
  className = '',
  children,
}: BadgeProps) {
  const dotColor = PULSE_DOT_CLASSES[variant];

  return (
    <span
      className={[
        'inline-flex items-center gap-2 rounded-full border px-3 py-1.5',
        'font-sans text-[length:var(--text-xs)] font-medium leading-none tracking-[-0.005em] tabular-nums',
        VARIANT_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {pulse && (
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span
            className={`absolute inline-flex h-full w-full rounded-full opacity-55 motion-safe:animate-ping ${dotColor}`}
          />
          <span className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`} />
        </span>
      )}
      {children}
    </span>
  );
}
