import { useEffect, useRef, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useKeybinding } from '@/hooks/useKeybinding';
import { EASE_OUT, runLiquidThemeTransition } from '@/lib/motion';
import { BrandMonogram } from './Header';
import type { Locale, NavItem } from '@/types/portfolio';

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

function normalizePathname(pathname: string): string {
  if (pathname === '/en' || pathname === '/en/') return '/';
  if (pathname.startsWith('/en/')) return pathname.slice(3);
  return pathname || '/';
}

function isNavItemActive(item: NavItem, normalizedPath: string): boolean {
  if (item.exact) {
    return normalizedPath === item.to;
  }
  return normalizedPath === item.to || normalizedPath.startsWith(`${item.to}/`);
}

/**
 * Full-height Warm Porcelain / Velvet Night slide-over mobile drawer.
 * Zero ⌘K clutter, crisp sans-serif navigation, PT/EN switcher, and Liquid Ink theme toggle.
 */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { theme, toggleTheme, locale, setLocale, content } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousPathRef = useRef(location.pathname);

  const normalizedPath = normalizePathname(location.pathname);

  useKeybinding(
    {
      key: 'Escape',
      enabled: open,
      allowInInputs: true,
    },
    onClose,
  );

  useEffect(() => {
    if (previousPathRef.current !== location.pathname) {
      previousPathRef.current = location.pathname;
      if (open) onClose();
    }
  }, [location.pathname, open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const handleLocaleChange = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    setLocale(nextLocale);
    if (
      nextLocale === 'pt' &&
      (location.pathname === '/en' || location.pathname.startsWith('/en/'))
    ) {
      navigate(`${normalizedPath}${location.hash}`, { replace: true });
    }
  };

  const handleThemeToggle = (event: MouseEvent<HTMLButtonElement>) => {
    runLiquidThemeTransition(event, toggleTheme);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          data-lenis-prevent
          data-print-hide="true"
          className="fixed inset-0 z-50 lg:hidden"
        >
          {/* Backdrop */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0D13]/50 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={content.nav.menuOpenLabel}
            initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.28,
              ease: EASE_OUT,
            }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[360px] flex-col border-l border-[var(--border-default)] bg-[var(--bg-base)] shadow-[var(--shadow-elevated)]"
          >
            {/* Top Bar */}
            <div className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] px-5">
              <Link
                to="/"
                onClick={onClose}
                className="group inline-flex items-center gap-2.5 no-underline"
              >
                <BrandMonogram />
                <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  {content.meta.authorName}
                </span>
              </Link>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={content.nav.menuCloseLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-5 py-6">
              {/* Crisp Sans-Serif Navigation */}
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
                {content.nav.items.map((item) => {
                  const active = isNavItemActive(item, normalizedPath);
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      onClick={onClose}
                      aria-current={active ? 'page' : undefined}
                      className={[
                        'flex min-h-[48px] items-center justify-between rounded-xl border px-4 no-underline transition-colors duration-150',
                        active
                          ? 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-card)]'
                          : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]',
                      ].join(' ')}
                    >
                      <span className="font-display text-base font-medium">
                        {item.label}
                      </span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Controls: Locale + Liquid Ink Theme */}
              <div className="grid grid-cols-2 gap-2.5 border-t border-[var(--border-subtle)] pt-5">
                <div
                  role="group"
                  aria-label={content.nav.localeToggleLabel}
                  className="grid grid-cols-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-elevated)] p-1"
                >
                  {(['pt', 'en'] as const).map((code) => {
                    const selected = locale === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => handleLocaleChange(code)}
                        aria-pressed={selected}
                        className={[
                          'min-h-[38px] rounded-full font-sans text-xs font-semibold uppercase transition-colors',
                          selected
                            ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_1px_2px_rgba(15,19,26,0.08)]'
                            : 'text-[var(--text-muted)]',
                        ].join(' ')}
                      >
                        {code}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleThemeToggle}
                  aria-label={
                    theme === 'dark'
                      ? content.nav.themeToLightLabel
                      : content.nav.themeToDarkLabel
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 font-sans text-xs font-medium text-[var(--text-primary)]"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="h-4 w-4" strokeWidth={1.75} />
                      <span>{locale === 'pt' ? 'Claro' : 'Light'}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4" strokeWidth={1.75} />
                      <span>{locale === 'pt' ? 'Escuro' : 'Dark'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Quick Direct Links */}
              <div className="flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-5">
                <a
                  href={`mailto:${content.meta.email}`}
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 font-sans text-[length:var(--text-sm)] text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
                >
                  <span className="inline-flex items-center gap-2.5 truncate">
                    <Mail className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    <span className="truncate">{content.meta.email}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                </a>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={content.meta.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 font-sans text-xs font-medium text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
                  >
                    <Linkedin className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={content.meta.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 font-sans text-xs font-medium text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
                  >
                    <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={content.meta.resumePdfPath}
                    download
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 font-sans text-xs font-medium text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>PDF</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Footer Note */}
            <div className="border-t border-[var(--border-subtle)] px-5 py-4">
              <p className="m-0 font-sans text-xs text-[var(--text-muted)]">
                {content.nav.mobileFooterNote}
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
