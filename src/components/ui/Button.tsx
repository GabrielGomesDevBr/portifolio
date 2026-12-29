import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Magnetic } from './Magnetic';

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  download?: boolean | string;
  external?: boolean;
  magnetic?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler;
  disabled?: boolean;
  ariaLabel?: string;
  title?: string;
  id?: string;
  dataCursor?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: [
    'bg-[var(--text-primary)] text-[var(--bg-base)] border-[var(--text-primary)]',
    'shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)]',
    'hover:opacity-95',
  ].join(' '),
  secondary: [
    'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-default)]',
    'shadow-[var(--shadow-card)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]',
  ].join(' '),
  ghost: [
    'bg-transparent text-[var(--text-secondary)] border-transparent',
    'hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]',
  ].join(' '),
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'min-h-[38px] px-4 py-1.5 text-[length:var(--text-xs)] gap-1.5 rounded-full',
  md: 'min-h-[44px] px-5.5 py-2.5 text-[length:var(--text-sm)] gap-2 rounded-full',
  lg: 'min-h-[48px] px-7 py-3 text-[length:var(--text-base)] gap-2.5 rounded-full',
};

/**
 * Refined luxury studio pill button supporting React Router links, external/download anchors,
 * liquid hover sheen, physical press compression (active:scale-[0.97]), >=44px hit targets,
 * and bounded desktop Magnetic pull (<= 6px).
 */
export function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  download,
  external = false,
  magnetic = false,
  className = '',
  type = 'button',
  onClick,
  disabled = false,
  ariaLabel,
  title,
  id,
  dataCursor,
  children,
}: ButtonProps) {
  const baseClasses = [
    'group relative inline-flex items-center justify-center overflow-hidden',
    'font-sans font-medium tracking-[-0.01em]',
    'border select-none whitespace-nowrap no-underline',
    'transition-[background-color,border-color,color,opacity,box-shadow,transform] duration-200 ease-[var(--ease-out-expo)]',
    'active:scale-[0.97]',
    'focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--accent-primary)]',
    disabled ? 'opacity-50 pointer-events-none cursor-not-allowed' : 'cursor-pointer',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const contentNode = (
    <>
      {variant !== 'ghost' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 ease-[var(--ease-liquid)] motion-safe:group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
        {children}
      </span>
    </>
  );

  let element: ReactNode;

  if (to) {
    element = (
      <Link
        id={id}
        to={to}
        onClick={onClick}
        aria-label={ariaLabel}
        title={title}
        aria-disabled={disabled || undefined}
        data-cursor={dataCursor}
        className={baseClasses}
      >
        {contentNode}
      </Link>
    );
  } else if (href) {
    element = (
      <a
        id={id}
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        aria-label={ariaLabel}
        title={title}
        aria-disabled={disabled || undefined}
        data-cursor={dataCursor}
        className={baseClasses}
      >
        {contentNode}
      </a>
    );
  } else {
    element = (
      <button
        id={id}
        type={type}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        title={title}
        data-cursor={dataCursor}
        className={baseClasses}
      >
        {contentNode}
      </button>
    );
  }

  if (magnetic && !disabled) {
    return <Magnetic strength={4}>{element}</Magnetic>;
  }

  return element;
}
