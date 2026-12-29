import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CheckCircle2, Quote } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui';
import { useApp } from '@/context/AppContext';

export function StoryTimelineSection() {
  const { content, locale } = useApp();
  const story = content.storyActs;
  const reducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const actRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const elements = actRefs.current.filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-act-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: 0.1 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [story.acts.length]);

  const scrollToAct = (idx: number) => {
    setActiveIndex(idx);
    const el = actRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="story"
      className="section-arch border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
    >
      <div className="container-arch">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Left Editorial Column (Desktop Only) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <Reveal>
              <SectionHeading
                index={story.index}
                eyebrow={story.eyebrow}
                title={story.title}
                description={story.description}
              />

              {/* Disciplined Instrument Serif Italic Pull-Quote */}
              <blockquote className="mt-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-6">
                <Quote
                  className="mb-2.5 h-5 w-5 text-[var(--accent-primary-fg)] opacity-80"
                  aria-hidden="true"
                />
                <p className="font-serif text-lg italic leading-[1.55] text-[var(--text-primary)] sm:text-[1.2rem]">
                  “{story.spineQuote}”
                </p>
              </blockquote>

              {/* Desktop Scroll-Driven Vertical Progress Index */}
              <nav aria-label={story.eyebrow} className="relative mt-8 hidden pl-6 lg:block">
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-2 w-[2px] rounded-full bg-[var(--border-default)]"
                />
                {!reducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    style={{ scaleY: railScaleY, originY: 0 }}
                    className="absolute top-2 bottom-2 left-2 w-[2px] rounded-full bg-[var(--accent-primary)]"
                  />
                )}

                <ol className="space-y-2">
                  {story.acts.map((act, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <li key={act.id}>
                        <button
                          type="button"
                          onClick={() => scrollToAct(idx)}
                          aria-current={isActive ? 'step' : undefined}
                          className={`group flex w-full items-baseline gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all ${
                            isActive
                              ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-card)]'
                              : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface)]/60 hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <span
                            className={`text-xs font-bold tabular-nums ${
                              isActive
                                ? 'text-[var(--accent-primary-fg)]'
                                : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {act.index}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs font-semibold">
                              {act.title}
                            </span>
                            <span className="block text-[11px] text-[var(--text-muted)]">
                              {act.period}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </Reveal>
          </div>

          {/* Right Clean Narrative Act Cards (Linear on Mobile) */}
          <div className="space-y-6 lg:col-span-7">
            {story.acts.map((act, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Reveal key={act.id} delay={idx * 0.05}>
                  <article
                    ref={(el) => {
                      actRefs.current[idx] = el;
                    }}
                    data-act-index={idx}
                    className={`rounded-2xl border bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] transition-all sm:p-8 ${
                      isActive
                        ? 'border-[var(--accent-primary)]/45'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-[var(--accent-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary-fg)]">
                        {locale === 'en' ? `Chapter ${act.index}` : `Capítulo ${act.index}`}
                      </span>
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                        {act.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-2xl">
                      {act.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[var(--text-muted)] sm:text-sm">
                      {act.subtitle}
                    </p>

                    <p className="mt-4 max-w-[60ch] text-sm leading-[1.65] text-[var(--text-secondary)] sm:text-base">
                      {act.summary}
                    </p>

                    <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-4 py-3">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary-fg)]"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium leading-relaxed text-[var(--text-primary)] sm:text-sm">
                        {act.proofPoint}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {act.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
