import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowUp,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Badge } from '@/components/ui';
import { BrandMonogram } from './Header';

/**
 * Airy editorial studio footer with clean sans-serif navigation, verified contact links,
 * availability status badge, and subtle Studio Telemetry HUD toggle.
 */
export function Footer() {
  const { content, inspectorOpen, setInspectorOpen } = useApp();

  const handleBackToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      data-print-hide="true"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <div className="container-arch py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Column 1: Identity & Positioning */}
          <div className="flex flex-col items-start gap-4 md:col-span-5">
            <Link to="/" className="group inline-flex items-center gap-3 no-underline">
              <BrandMonogram />
              <div className="flex flex-col">
                <span className="font-display text-base font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
                  {content.meta.authorName}
                </span>
                <span className="font-sans text-xs text-[var(--text-muted)]">
                  {content.meta.role}
                </span>
              </div>
            </Link>

            <p className="m-0 max-w-[44ch] font-sans text-[length:var(--text-sm)] leading-relaxed text-[var(--text-secondary)]">
              {content.meta.location} · {content.meta.workModel}
            </p>

            <Badge variant="emerald" pulse>
              {content.hero.status}
            </Badge>
          </div>

          {/* Column 2: Direct Navigation */}
          <div className="flex flex-col gap-3.5 md:col-span-3">
            <h3 className="m-0 font-sans text-[length:var(--text-xs)] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {content.footer.linksHeading}
            </h3>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
              {content.nav.items.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[36px] items-center font-sans text-[length:var(--text-sm)] text-[var(--text-secondary)] no-underline transition-colors duration-150 hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="flex flex-col gap-3.5 md:col-span-4">
            <h3 className="m-0 font-sans text-[length:var(--text-xs)] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {content.footer.connectHeading}
            </h3>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
              <li>
                <a
                  href={`mailto:${content.meta.email}`}
                  className="group inline-flex min-h-[36px] items-center gap-2.5 font-sans text-[length:var(--text-sm)] text-[var(--text-secondary)] no-underline transition-colors duration-150 hover:text-[var(--text-primary)]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-primary-fg)]"
                    strokeWidth={1.75}
                  />
                  <span className="truncate">{content.meta.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={content.meta.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[36px] items-center gap-2.5 font-sans text-[length:var(--text-sm)] text-[var(--text-secondary)] no-underline transition-colors duration-150 hover:text-[var(--text-primary)]"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-primary-fg)]"
                    strokeWidth={1.75}
                  />
                  <span>
                    {content.contact.whatsappLabel} · {content.meta.phone}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </a>
              </li>
              <li>
                <a
                  href={content.meta.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[36px] items-center gap-2.5 font-sans text-[length:var(--text-sm)] text-[var(--text-secondary)] no-underline transition-colors duration-150 hover:text-[var(--text-primary)]"
                >
                  <Linkedin
                    className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-primary-fg)]"
                    strokeWidth={1.75}
                  />
                  <span>{content.contact.linkedinLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </a>
              </li>
              <li>
                <a
                  href={content.meta.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[36px] items-center gap-2.5 font-sans text-[length:var(--text-sm)] text-[var(--text-secondary)] no-underline transition-colors duration-150 hover:text-[var(--text-primary)]"
                >
                  <Github
                    className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-primary-fg)]"
                    strokeWidth={1.75}
                  />
                  <span>{content.contact.githubLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Meta & Telemetry Controls */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <p className="m-0 font-sans text-[length:var(--text-xs)] text-[var(--text-secondary)]">
              {content.footer.copyright}
            </p>
            <p className="m-0 font-sans text-xs text-[var(--text-muted)]">
              {content.footer.verificationNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setInspectorOpen(!inspectorOpen)}
              aria-pressed={inspectorOpen}
              className={[
                'inline-flex min-h-[36px] items-center gap-2 rounded-full border px-3.5 font-sans text-xs font-medium transition-colors duration-150',
                inspectorOpen
                  ? 'border-[color-mix(in_srgb,var(--accent-primary)_35%,transparent)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary-fg)]'
                  : 'border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]',
              ].join(' ')}
            >
              <Activity className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>
                {inspectorOpen
                  ? content.footer.telemetryActiveLabel
                  : content.footer.telemetryToggleLabel}
              </span>
              {inspectorOpen && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                />
              )}
            </button>

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-base)] px-3.5 font-sans text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{content.footer.backToTopLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
