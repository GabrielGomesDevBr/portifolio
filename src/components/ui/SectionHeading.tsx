import { formatEditorialKicker } from '@/lib/motion';

export interface SectionHeadingProps {
  /** Preserved for backward compatibility; stripped from visual output in favor of clean editorial kickers. */
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'default' | 'cinema';
  className?: string;
}

/**
 * Editorial studio section header pairing a clean sans-serif kicker pill (zero `01 //` slashes),
 * bold Plus Jakarta Sans H2 with balanced line wrapping, and airy lead copy.
 */
export function SectionHeading(props: SectionHeadingProps) {
  const {
    eyebrow,
    title,
    description,
    align = 'left',
    tone = 'default',
    className = '',
  } = props;

  const isCentered = align === 'center';
  const isCinema = tone === 'cinema';
  const cleanEyebrow = formatEditorialKicker(eyebrow);

  return (
    <div
      className={[
        'flex flex-col gap-4',
        isCentered
          ? 'mx-auto max-w-3xl items-center text-center'
          : 'max-w-3xl items-start text-left',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {cleanEyebrow && (
        <span
          className={[
            'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5',
            'font-sans text-[length:var(--text-xs)] font-semibold tracking-[0.02em]',
            isCinema
              ? 'border-[var(--cinema-border)] bg-[var(--bg-cinema-card)] text-[var(--cinema-accent)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary-fg)] shadow-[0_1px_2px_rgba(15,19,26,0.04)]',
          ].join(' ')}
        >
          <span
            aria-hidden="true"
            className={[
              'h-1.5 w-1.5 rounded-full',
              isCinema ? 'bg-[var(--cinema-accent)]' : 'bg-[var(--accent-primary)]',
            ].join(' ')}
          />
          <span>{cleanEyebrow}</span>
        </span>
      )}

      <h2
        className={[
          'm-0 font-display text-[length:var(--text-2xl)] font-bold leading-[1.08] tracking-[-0.035em] text-balance',
          isCinema ? 'text-[var(--cinema-text-primary)]' : 'text-[var(--text-primary)]',
        ].join(' ')}
      >
        {title}
      </h2>

      {description && (
        <p
          className={[
            'm-0 font-sans text-[length:var(--text-lg)] leading-[1.6] font-normal',
            isCentered ? 'max-w-[58ch]' : 'max-w-[60ch]',
            isCinema ? 'text-[var(--cinema-text-secondary)]' : 'text-[var(--text-secondary)]',
          ].join(' ')}
        >
          {description}
        </p>
      )}
    </div>
  );
}
