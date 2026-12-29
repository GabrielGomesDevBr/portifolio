import { Maximize2 } from 'lucide-react';
import { isPreFramedPhoneAsset } from '@/lib/motion';

export interface MediaFrameProps {
  src: string;
  alt: string;
  caption?: string;
  variant?: 'browser' | 'mobile' | 'editorial';
  urlLabel?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  dataCursor?: string;
  onClick?: () => void;
}

function isPortraitAsset(src: string): boolean {
  const clean = src.split(/[?#]/)[0]?.trim() ?? '';
  return clean === '/profile.jpg' || clean.endsWith('/profile.jpg');
}

/**
 * Studio media presenter enforcing the 17-asset manifest:
 * - Pre-framed iPhone captures (15 assets) ALWAYS render frameless with sculpted studio drop-shadow
 *   and gentle hover lift (zero double bezels, zero browser bar).
 * - Raw desktop web capture (session-desktop.png) renders inside minimal Apple studio window chrome.
 * - Executive portrait (/profile.jpg) and editorial imagery render in a clean gallery frame.
 */
export function MediaFrame({
  src,
  alt,
  caption,
  variant = 'editorial',
  urlLabel,
  width,
  height,
  priority = false,
  className = '',
  dataCursor,
  onClick,
}: MediaFrameProps) {
  const preFramedPhone = isPreFramedPhoneAsset(src);
  const portrait = isPortraitAsset(src);

  // 1. Pre-framed iPhone screenshots -> STRICTLY FRAMELESS with sculpted drop-shadow
  if (preFramedPhone) {
    const phoneImg = (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        style={{
          filter: 'drop-shadow(0 24px 40px rgba(15, 19, 26, 0.18))',
        }}
        className="block h-auto w-full max-w-[300px] object-contain transition-transform duration-500 ease-[var(--ease-out-expo)] motion-safe:group-hover:-translate-y-1.5"
      />
    );

    return (
      <figure
        data-cursor={dataCursor}
        className={`group m-0 flex flex-col items-center ${className}`.trim()}
      >
        {onClick ? (
          <button
            type="button"
            onClick={onClick}
            aria-label={caption ? `${alt} — ${caption}` : alt}
            className="relative inline-flex items-center justify-center rounded-[36px] bg-transparent p-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
          >
            {phoneImg}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 bottom-5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-default)] bg-[color-mix(in_srgb,var(--bg-surface)_88%,transparent)] text-[var(--text-primary)] opacity-0 shadow-[var(--shadow-pill)] backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
            >
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
          </button>
        ) : (
          <div className="relative inline-flex items-center justify-center p-1">
            {phoneImg}
          </div>
        )}

        {caption && (
          <figcaption className="mt-3.5 max-w-[300px] text-center font-sans text-[length:var(--text-xs)] leading-relaxed text-[var(--text-muted)]">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  const imageNode = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      className={[
        'block h-auto w-full object-cover',
        'transition-transform duration-500 ease-[var(--ease-out-expo)]',
        onClick ? 'motion-safe:group-hover:scale-[1.018]' : 'motion-safe:group-hover:scale-[1.01]',
      ].join(' ')}
    />
  );

  const renderViewport = (innerClassName: string) => {
    if (onClick) {
      return (
        <button
          type="button"
          onClick={onClick}
          aria-label={caption ? `${alt} — ${caption}` : alt}
          className={`relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-primary)] ${innerClassName}`}
        >
          {imageNode}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-default)] bg-[color-mix(in_srgb,var(--bg-surface)_88%,transparent)] text-[var(--text-primary)] opacity-0 shadow-[var(--shadow-pill)] backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
          >
            <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
          </span>
        </button>
      );
    }

    return (
      <div className={`relative overflow-hidden ${innerClassName}`}>
        {imageNode}
      </div>
    );
  };

  // 2. Desktop web capture (e.g. session-desktop.png) -> Sleek minimal Apple studio window chrome
  if (variant === 'browser' && !portrait) {
    return (
      <figure
        data-cursor={dataCursor}
        className={`group m-0 flex flex-col ${className}`.trim()}
      >
        <div className="overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-elevated)] transition-[border-color,box-shadow] duration-300 group-hover:border-[var(--border-strong)]">
          <div
            aria-hidden="true"
            className="flex h-9 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4"
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)] opacity-65" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)] opacity-45" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)] opacity-30" />
            </div>

            {urlLabel ? (
              <span className="max-w-[68%] truncate rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-0.5 font-sans text-[11px] font-medium text-[var(--text-muted)]">
                {urlLabel}
              </span>
            ) : (
              <span className="h-2 w-20 rounded-full bg-[var(--border-subtle)]" />
            )}

            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] opacity-80" />
          </div>

          {renderViewport('bg-[var(--bg-base)]')}
        </div>

        {caption && (
          <figcaption className="mt-3 font-sans text-[length:var(--text-xs)] leading-relaxed text-[var(--text-muted)]">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  // 3. Executive portrait (/profile.jpg) & editorial gallery frame (zero crosshair ticks)
  return (
    <figure
      data-cursor={dataCursor}
      className={`group m-0 flex flex-col ${className}`.trim()}
    >
      <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-300 group-hover:border-[var(--border-default)]">
        {renderViewport('bg-[var(--bg-elevated)]')}
      </div>
      {caption && (
        <figcaption className="mt-3 font-sans text-[length:var(--text-xs)] leading-relaxed text-[var(--text-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
