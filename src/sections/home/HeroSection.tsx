import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { Button, Magnetic } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { EASE_OUT } from '@/lib/motion';
import { HeroProductStage, type HeroStageMode } from './HeroProductStage';

const STUDIO_WASH: Record<HeroStageMode, { primary: string; secondary: string; offset: string }> = {
  abaplay: {
    primary: 'rgba(67, 56, 202, 0.08)',
    secondary: 'rgba(14, 165, 233, 0.06)',
    offset: 'translate3d(0px, 0px, 0px)',
  },
  luminipsi: {
    primary: 'rgba(13, 107, 99, 0.09)',
    secondary: 'rgba(45, 212, 191, 0.07)',
    offset: 'translate3d(-24px, 14px, 0px)',
  },
  ecosystem: {
    primary: 'rgba(194, 94, 40, 0.08)',
    secondary: 'rgba(146, 64, 14, 0.06)',
    offset: 'translate3d(18px, -10px, 0px)',
  },
};

export function HeroSection() {
  const { content, locale } = useApp();
  const { hero, meta } = content;
  const reducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState<HeroStageMode>('abaplay');

  const wash = STUDIO_WASH[activeStage];

  return (
    <section
      aria-label={hero.eyebrow}
      className="relative overflow-x-clip bg-[var(--bg-base)] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Reactive Spatial Studio Atmosphere (Ultra-restrained 6-9% pre-softened light planes, GPU translate3d only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-28 right-[-8%] h-[540px] w-[680px] transition-all duration-700 ease-out"
          style={{
            transform: reducedMotion ? 'none' : wash.offset,
            background: `radial-gradient(62% 58% at 62% 38%, ${wash.primary} 0%, transparent 72%)`,
          }}
        />
        <div
          className="absolute bottom-[-120px] left-[-6%] h-[420px] w-[540px] transition-all duration-700 ease-out"
          style={{
            transform: reducedMotion ? 'none' : wash.offset,
            background: `radial-gradient(60% 56% at 38% 58%, ${wash.secondary} 0%, transparent 72%)`,
          }}
        />
      </div>

      <div className="container-arch relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left 6 Columns: Editorial Human Authority */}
          <div className="min-w-0 max-w-full lg:col-span-6">
            {/* Human Availability Pill with 38px Crisp Circular Portrait */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: EASE_OUT }}
              className="mb-6 inline-flex max-w-full items-center gap-3 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] py-1.5 pr-4 pl-1.5 shadow-[var(--shadow-card)]"
            >
              <img
                src={meta.profileImage}
                alt={meta.authorName}
                width={38}
                height={38}
                loading="eager"
                decoding="async"
                className="h-[38px] w-[38px] shrink-0 rounded-full object-cover ring-2 ring-[var(--bg-base)]"
              />
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
              </span>
              <span className="min-w-0 text-xs font-medium leading-snug text-[var(--text-secondary)] sm:text-[13px]">
                {hero.status}
              </span>
            </motion.div>

            {/* Kinetic Editorial H1 with Bilingual Instrument Serif Italic Closing Phrase */}
            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: reducedMotion ? 0 : 0.08, ease: EASE_OUT }}
              className="font-display font-bold tracking-[-0.035em] text-[var(--text-primary)] text-balance"
              style={{ fontSize: 'clamp(2.15rem, 1.35rem + 2.7vw, 3.85rem)', lineHeight: 1.06 }}
            >
              {locale === 'en' ? (
                <>
                  Healthcare &amp; AI systems engineered for{' '}
                  <em className="font-serif font-normal italic tracking-[-0.01em] text-[var(--accent-primary-fg)]">
                    real-world production.
                  </em>
                </>
              ) : (
                <>
                  Sistemas de saúde e IA construídos para operar{' '}
                  <em className="font-serif font-normal italic tracking-[-0.01em] text-[var(--accent-primary-fg)]">
                    no mundo real.
                  </em>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: reducedMotion ? 0 : 0.2, ease: EASE_OUT }}
              className="mt-6 max-w-[54ch] text-base leading-[1.65] text-[var(--text-secondary)] sm:text-lg"
            >
              {hero.subheadline}
            </motion.p>

            {/* 2 Bounded Magnetic Pill CTAs (Zero ⌘K clutter in Hero) */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: reducedMotion ? 0 : 0.3, ease: EASE_OUT }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <Magnetic strength={5} className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  to={hero.primaryCta.to}
                  className="w-full rounded-full sm:w-auto"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </Magnetic>

              <Magnetic strength={4} className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  to={hero.secondaryCta.to}
                  className="w-full rounded-full sm:w-auto"
                >
                  <FileText className="mr-2 h-4 w-4" aria-hidden="true" />
                  <span>{hero.secondaryCta.label}</span>
                </Button>
              </Magnetic>
            </motion.div>

            {/* Subtle Editorial Discipline Caption */}
            <motion.p
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.42, delay: reducedMotion ? 0 : 0.4, ease: EASE_OUT }}
              className="mt-6 text-xs font-medium text-[var(--text-muted)]"
            >
              {hero.eyebrow}
            </motion.p>
          </div>

          {/* Right 6 Columns: Instant Dual-Product 3D Perspective Stage */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.16, ease: EASE_OUT }}
            className="min-w-0 max-w-full lg:col-span-6"
          >
            <HeroProductStage activeMode={activeStage} onActiveChange={setActiveStage} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
