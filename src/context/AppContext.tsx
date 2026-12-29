import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getPortfolioContent } from '@/content';
import type { AppContextValue, Locale, Theme } from '@/types/portfolio';

const THEME_STORAGE_KEY = 'gg-theme';
const LOCALE_STORAGE_KEY = 'gg-locale';

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
    const fromDom = document.documentElement.dataset.theme;
    if (fromDom === 'dark' || fromDom === 'light') return fromDom;
  } catch {
    // Ignore storage access errors in restricted browsers.
  }
  return 'light';
}

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'pt';
  const pathname = window.location.pathname;
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return 'en';
  }
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === 'pt' || stored === 'en') return stored;
  } catch {
    // Ignore storage access errors in restricted browsers.
  }
  return 'pt';
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);
  const [commandOpen, setCommandOpen] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'pt' ? 'en' : 'pt'));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0A0D13' : '#FAF9F5');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota / privacy mode errors.
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale === 'en' ? 'en' : 'pt-BR';
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage quota / privacy mode errors.
    }
  }, [locale]);

  const content = useMemo(() => getPortfolioContent(locale), [locale]);

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      locale,
      setLocale,
      toggleLocale,
      content,
      commandOpen,
      setCommandOpen,
      inspectorOpen,
      setInspectorOpen,
    }),
    [theme, setTheme, toggleTheme, locale, setLocale, toggleLocale, content, commandOpen, inspectorOpen],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
