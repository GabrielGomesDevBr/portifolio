import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { applyDocumentMeta } from '@/hooks/usePageMeta';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { Header } from '@/components/layout/Header';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { PageTransition } from '@/components/layout/PageTransition';
import { Footer } from '@/components/layout/Footer';
import { CommandPalette } from '@/components/interactive/CommandPalette';
import { CraftInspector } from '@/components/interactive/CraftInspector';
import { StudioPointerTag } from '@/components/interactive/StudioPointerTag';
import { Button } from '@/components/ui';
import HomePage from '@/pages/HomePage';
import type { PortfolioContent } from '@/types/portfolio';

const CaseStudyPage = lazy(() => import('@/pages/CaseStudyPage'));
const SystemsPage = lazy(() => import('@/pages/SystemsPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ResumePage = lazy(() => import('@/pages/ResumePage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

interface ErrorBoundaryProps {
  children: ReactNode;
  resetKey: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class RouteErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public override state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <section className="section-arch">
          <div className="container-arch flex max-w-2xl flex-col items-start gap-5 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-8 shadow-[var(--shadow-card)]">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--accent-danger)_30%,transparent)] bg-[var(--accent-danger-soft)] text-[var(--accent-danger)]">
              <AlertTriangle className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div className="flex flex-col gap-2">
              <p className="m-0 font-sans text-xs font-semibold tracking-[0.04em] text-[var(--accent-danger)]">
                View recovery
              </p>
              <h1 className="m-0 font-display text-2xl font-semibold text-[var(--text-primary)]">
                Unable to render this page cleanly.
              </h1>
              <p className="m-0 font-sans text-sm leading-relaxed text-[var(--text-secondary)]">
                Reload the view or return to the main overview.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="primary"
                size="md"
                onClick={() => window.location.reload()}
              >
                <RefreshCw className="h-4 w-4" strokeWidth={1.75} />
                <span>Reload</span>
              </Button>
              <Button variant="secondary" size="md" to="/">
                <span>Return home</span>
              </Button>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}

function RouteSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="container-arch py-20 md:py-28"
    >
      <div className="flex flex-col gap-6">
        <div className="h-5 w-36 rounded-full bg-[var(--bg-elevated)]" />
        <div className="h-12 w-full max-w-2xl rounded-xl bg-[var(--bg-surface)]" />
        <div className="h-6 w-full max-w-xl rounded-lg bg-[var(--bg-surface)]" />
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="h-64 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
          <div className="h-64 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
        </div>
      </div>
    </div>
  );
}

function EnglishLocaleWrapper() {
  const { setLocale } = useApp();

  useEffect(() => {
    setLocale('en');
  }, [setLocale]);

  return <Outlet />;
}

function normalizePath(pathname: string): string {
  if (pathname === '/en' || pathname === '/en/') return '/';
  if (pathname.startsWith('/en/')) return pathname.slice(3);
  return pathname || '/';
}

function resolveRouteMeta(
  pathname: string,
  content: PortfolioContent,
): { title: string; description: string; ogImage: string } {
  const normalized = normalizePath(pathname);

  if (normalized === '/') {
    return {
      title: content.meta.title,
      description: content.meta.description,
      ogImage: content.meta.ogImage,
    };
  }

  if (normalized.startsWith('/work/')) {
    const slug = normalized.slice('/work/'.length);
    const matchedCase = content.flagshipCases.find((item) => item.slug === slug);
    if (matchedCase) {
      return {
        title: `${matchedCase.name} — ${content.meta.authorName}`,
        description: matchedCase.shortDescription,
        ogImage: content.meta.ogImage,
      };
    }
  }

  if (normalized === '/systems/billing-and-ai') {
    return {
      title: content.systemsPage.metaTitle,
      description: content.systemsPage.metaDescription,
      ogImage: content.meta.ogImage,
    };
  }

  if (normalized === '/about') {
    return {
      title: content.about.metaTitle,
      description: content.about.metaDescription,
      ogImage: content.meta.ogImage,
    };
  }

  if (normalized === '/resume') {
    return {
      title: content.resume.metaTitle,
      description: content.resume.metaDescription,
      ogImage: content.meta.ogImage,
    };
  }

  return {
    title: `${content.notFound.code} — ${content.meta.authorName}`,
    description: content.notFound.description,
    ogImage: content.meta.ogImage,
  };
}

function SkipLink() {
  const { content } = useApp();
  return (
    <a href="#main-content" className="skip-link" data-print-hide="true">
      {content.nav.skipToContent}
    </a>
  );
}

function AppShell() {
  const { content, locale } = useApp();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const routeMeta = useMemo(
    () => resolveRouteMeta(location.pathname, content),
    [location.pathname, content],
  );

  // Apply route defaults in layout phase so page-level usePageMeta (useEffect) always takes precedence.
  useLayoutEffect(() => {
    applyDocumentMeta({
      ...routeMeta,
      locale,
    });
  }, [routeMeta, locale]);

  return (
    <div className="relative flex min-h-dvh flex-col bg-[var(--bg-base)] text-[var(--text-primary)]">
      <SkipLink />
      <ScrollProgress />
      <SmoothScroll />
      <Header
        mobileMenuOpen={mobileMenuOpen}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />
      <MobileMenu
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <main id="main-content" tabIndex={-1} className="relative flex-1">
        <RouteErrorBoundary resetKey={location.pathname}>
          <Suspense fallback={<RouteSkeleton />}>
            <PageTransition routeKey={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route
                  path="/work/asaas-billing"
                  element={<Navigate to="/systems/billing-and-ai#asaas-billing" replace />}
                />
                <Route
                  path="/work/ai-agents-mcp"
                  element={<Navigate to="/systems/billing-and-ai#ai-agents-mcp" replace />}
                />
                <Route
                  path="/work/studio-video"
                  element={<Navigate to="/systems/billing-and-ai#studio-video" replace />}
                />
                <Route path="/work/:slug" element={<CaseStudyPage />} />
                <Route path="/systems/billing-and-ai" element={<SystemsPage />} />
                <Route
                  path="/systems/asaas-billing"
                  element={<Navigate to="/systems/billing-and-ai#asaas-billing" replace />}
                />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/resume" element={<ResumePage />} />

                {/* English Locale Prefix Wrapper */}
                <Route path="/en" element={<EnglishLocaleWrapper />}>
                  <Route index element={<HomePage />} />
                  <Route
                    path="work/asaas-billing"
                    element={
                      <Navigate to="/en/systems/billing-and-ai#asaas-billing" replace />
                    }
                  />
                  <Route
                    path="work/ai-agents-mcp"
                    element={
                      <Navigate to="/en/systems/billing-and-ai#ai-agents-mcp" replace />
                    }
                  />
                  <Route
                    path="work/studio-video"
                    element={
                      <Navigate to="/en/systems/billing-and-ai#studio-video" replace />
                    }
                  />
                  <Route path="work/:slug" element={<CaseStudyPage />} />
                  <Route path="systems/billing-and-ai" element={<SystemsPage />} />
                  <Route
                    path="systems/asaas-billing"
                    element={
                      <Navigate to="/en/systems/billing-and-ai#asaas-billing" replace />
                    }
                  />
                  <Route path="about" element={<AboutPage />} />
                  <Route path="resume" element={<ResumePage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </PageTransition>
          </Suspense>
        </RouteErrorBoundary>
      </main>

      <Footer />
      <CommandPalette />
      <CraftInspector />
      <StudioPointerTag />
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default AppRouter;
