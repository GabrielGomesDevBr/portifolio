import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, Moon, Search, Sun } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SPRING_SNAPPY, runLiquidThemeTransition } from '@/lib/motion';
import type { Locale, NavItem } from '@/types/portfolio';

export interface HeaderProps {
  mobileMenuOpen: boolean;
  onOpenMobileMenu: () => void;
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

export function BrandMonogram() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[0_1px_2px_rgba(15,19,26,0.05)] transition-colors duration-200 group-hover:border-[var(--accent-primary)]"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[var(--text-primary)]"
      >
        <path
          d="M10.5 6.5H6.5C5.395 6.5 4.5 7.395 4.5 8.5V15.5C4.5 16.605 5.395 17.5 6.5 17.5H10.5V12.5H8"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.5 6.5H15.5C14.395 6.5 13.5 7.395 13.5 8.5V15.5C13.5 16.605 14.395 17.5 15.5 17.5H19.5V12.5H17"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="absolute right-0 bottom-0 h-2 w-2 rounded-full border border-[var(--bg-surface)] bg-[var(--accent-primary)]" />
    </span>
  );
}

/**
 * Airy transparent studio topbar that smoothly morphs (scrollY > 40) into a
 * centered floating translucent glass pill. Zero ⌘K clutter on mobile,
 * clean sans-serif navigation, PT/EN spring pill, and Liquid Ink theme switcher.
 */
export function Header({ mobileMenuOpen, onOpenMobileMenu }: HeaderProps) {
  const { theme, toggleTheme, locale, setLocale, content, setCommandOpen } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  const normalizedPath = normalizePathname(location.pathname);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header
      data-print-hide="true"
      className={[
        'sticky top-0 z-40 transition-[padding] duration-300 ease-[var(--ease-out-expo)]',
        scrolled ? 'px-3 pt-2.5 sm:px-5 sm:pt-3' : 'px-0 pt-0',
      ].join(' ')}
    >
      <div
        className={[
          'mx-auto flex items-center justify-between gap-3 transition-[max-width,height,padding,background-color,border-color,box-shadow,border-radius] duration-300 ease-[var(--ease-out-expo)]',
          scrolled
            ? 'h-14 max-w-5xl rounded-full border border-[var(--border-default)] bg-[color-mix(in_srgb,var(--bg-surface)_82%,transparent)] px-3.5 shadow-[var(--shadow-pill)] backdrop-blur-xl sm:px-5'
            : 'container-arch h-16 rounded-none border-b border-transparent bg-[color-mix(in_srgb,var(--bg-base)_82%,transparent)] backdrop-blur-md',
        ].join(' ')}
      >
        {/* Brand Identity */}
        <Link
          to="/"
          className="group inline-flex min-h-[44px] min-w-0 items-center gap-2.5 text-left no-underline"
        >
          <BrandMonogram />
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-display text-[15px] font-semibold leading-tight tracking-[-0.025em] text-[var(--text-primary)]">
              {content.meta.authorName}
            </span>
            <span
              className={[
                'truncate font-sans text-[11px] font-normal text-[var(--text-muted)]',
                scrolled ? 'hidden' : 'hidden xl:block',
              ].join(' ')}
            >
              {content.nav.brandTagline}
            </span>
          </span>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {content.nav.items.map((item) => {
            const active = isNavItemActive(item, normalizedPath);
            return (
              <Link
                key={item.id}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={[
                  'relative inline-flex min-h-[38px] items-center rounded-full px-3 font-sans text-[length:var(--text-sm)] font-medium no-underline transition-colors duration-150',
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[var(--bg-elevated)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Desktop Icon-Only Search Trigger (hidden on < md so zero ⌘K clutter on mobile) */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label={content.nav.commandTrigger}
            title={`${content.nav.commandTrigger} (${content.nav.commandShortcut})`}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-default)] hover:text-[var(--text-primary)] md:inline-flex"
          >
            <Search className="h-4 w-4" strokeWidth={1.75} />
          </button>

          {/* PT / EN Spring Pill Toggle */}
          <div
            role="group"
            aria-label={content.nav.localeToggleLabel}
            className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5"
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
                    'relative min-h-[32px] rounded-full px-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.03em] transition-colors duration-150',
                    selected
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {selected && (
                    <motion.span
                      layoutId="header-locale-pill"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-[0_1px_2px_rgba(15,19,26,0.08)]"
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              );
            })}
          </div>

          {/* Liquid Ink Theme Toggle */}
          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label={
              theme === 'dark'
                ? content.nav.themeToLightLabel
                : content.nav.themeToDarkLabel
            }
            title={
              theme === 'dark'
                ? content.nav.themeToLightLabel
                : content.nav.themeToDarkLabel
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-default)] hover:text-[var(--text-primary)] sm:h-10 sm:w-10"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={content.nav.menuOpenLabel}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-default)] lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </header>
  );
}
