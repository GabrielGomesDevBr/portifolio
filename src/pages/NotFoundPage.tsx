import { ArrowLeft, ArrowRight, Cpu, FileText, Home, Layers, Search } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { usePageMeta } from '@/hooks/usePageMeta';
import { EASE_OUT } from '@/lib/motion';

export default function NotFoundPage() {
  const { content, locale, setCommandOpen } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const notFound = content.notFound;
  const exploreCursor = locale === 'pt' ? 'Explorar ↗' : 'Explore ↗';

  usePageMeta(
    `${locale === 'en' ? 'Page not found' : 'Página não encontrada'} — ${content.meta.authorName}`,
    notFound.description,
  );

  const quickRoutes = [
    {
      to: '/',
      icon: Home,
      title: locale === 'en' ? 'Portfolio Home' : 'Início do Portfólio',
      subtitle:
        locale === 'en'
          ? 'Dual-product showcase, metrics & live labs'
          : 'Visão geral, produtos reais & laboratórios',
    },
    {
      to: '/work/abaplay',
      icon: Layers,
      title: 'ABAplay',
      subtitle:
        locale === 'en'
          ? 'Multi-tenant pediatric therapy SaaS'
          : 'SaaS B2B multi-tenant de terapia infantil',
    },
    {
      to: '/work/luminipsi',
      icon: Layers,
      title: 'LuminiPsi',
      subtitle:
        locale === 'en'
          ? 'CFP/LGPD clinical SaaS in TypeScript'
          : 'SaaS clínico CFP/LGPD em TypeScript',
    },
    {
      to: '/systems/billing-and-ai',
      icon: Cpu,
      title: locale === 'en' ? 'Systems & Applied AI' : 'Sistemas & IA Aplicada',
      subtitle:
        locale === 'en'
          ? 'Asaas × 2 billing, 12-tool MCP & 2D/3D video'
          : 'Asaas × 2, servidor MCP e vídeo 2D/3D',
    },
  ];

  return (
    <section className="flex min-h-[78dvh] items-center bg-[var(--bg-base)] pt-10 pb-20 md:pt-14">
      <div className="container-arch max-w-4xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE_OUT }}
          className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 shadow-[var(--shadow-elevated)] md:p-12"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <span className="font-serif text-6xl italic leading-none text-[var(--accent-primary-fg)] md:text-7xl">
              404
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-semibold text-[var(--text-secondary)]">
              {locale === 'en' ? 'Page not found' : 'Página não encontrada'}
            </span>
          </div>

          <h1
            className="mt-5 font-display font-bold tracking-[-0.03em] text-[var(--text-primary)] text-balance"
            style={{ fontSize: 'clamp(1.9rem, 1.4rem + 1.8vw, 2.85rem)', lineHeight: 1.08 }}
          >
            {notFound.title}
          </h1>

          <p className="mt-3.5 max-w-[58ch] text-base leading-[1.65] text-[var(--text-secondary)]">
            {locale === 'en'
              ? 'The link you followed may have moved or no longer exists. Choose one of the main destinations below to continue exploring.'
              : 'O endereço acessado pode ter mudado ou não existe nesta versão do portfólio. Escolha um dos destinos principais abaixo para continuar.'}
          </p>

          {/* Clean Quick-Route Cards */}
          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {quickRoutes.map((route) => {
              const Icon = route.icon;
              return (
                <Link
                  key={route.to}
                  to={route.to}
                  data-cursor={exploreCursor}
                  className="group flex items-start justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary-fg)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {route.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[var(--text-secondary)]">
                        {route.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent-primary-fg)]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
            <Button to="/" variant="primary" size="md" magnetic className="rounded-full">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{notFound.homeCta}</span>
            </Button>

            <Button to="/resume" variant="secondary" size="md" className="rounded-full">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'en' ? 'Open Résumé' : 'Abrir Currículo'}</span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={() => setCommandOpen(true)}
              className="hidden rounded-full md:inline-flex"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'en' ? 'Quick Search' : 'Busca Rápida'}</span>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
