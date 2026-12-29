import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { Magnetic, Reveal } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { SPRING_SNAPPY } from '@/lib/motion';

export function ContactCtaSection() {
  const { content } = useApp();
  const { contact, meta } = content;
  const reducedMotion = useReducedMotion();

  const [copied, setCopied] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(meta.email);
      setCopied(true);
      setRippleKey((k) => k + 1);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = meta.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setRippleKey((k) => k + 1);
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <section id="contact" className="section-arch bg-[var(--bg-base)]">
      <div className="container-arch">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-[var(--cinema-border)] bg-[var(--bg-cinema)] p-7 text-[var(--cinema-text-primary)] shadow-[var(--shadow-elevated)] sm:p-10 lg:p-14">
            {/* Luminous Subtle Jade & Warm-Sand Studio Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 -right-24 h-80 w-80"
              style={{
                background:
                  'radial-gradient(circle, rgba(94, 234, 212, 0.14) 0%, transparent 70%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72"
              style={{
                background:
                  'radial-gradient(circle, rgba(251, 146, 60, 0.10) 0%, transparent 70%)',
              }}
            />

            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                {/* 56px Executive Portrait + Status */}
                <div className="mb-6 flex items-center gap-4">
                  <img
                    src={meta.profileImage}
                    alt={meta.authorName}
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-[#5EEAD4]/40"
                  />
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/30 bg-[#5EEAD4]/12 px-3 py-1 text-xs font-semibold text-[#5EEAD4]">
                      <span className="h-2 w-2 rounded-full bg-[#5EEAD4]" aria-hidden="true" />
                      <span>{contact.eyebrow}</span>
                    </div>
                    <div className="mt-1 text-xs font-medium text-[var(--cinema-text-muted)]">
                      {meta.authorName} · {meta.location}
                    </div>
                  </div>
                </div>

                <h2 className="font-display text-[length:var(--text-2xl)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--cinema-text-primary)] text-balance">
                  {contact.title}
                </h2>

                <p className="mt-4 max-w-[58ch] text-sm leading-[1.65] text-[var(--cinema-text-secondary)] sm:text-base">
                  {contact.description}
                </p>

                <p className="mt-3 text-xs font-medium text-[var(--cinema-text-muted)]">
                  {contact.availabilityNote}
                </p>
              </div>

              {/* Kinetic 1-Click Email-Copy Pill Instrument */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[var(--cinema-border)] bg-[var(--bg-cinema-card)] p-4 sm:p-5">
                  <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--cinema-text-secondary)]">
                    <Mail className="h-4 w-4 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                    <span className="truncate font-semibold text-[var(--cinema-text-primary)]">
                      {meta.email}
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-center gap-2.5">
                    <div className="relative flex-1">
                      {/* Expanding Spring Ripple Ring on Copy */}
                      <AnimatePresence>
                        {copied && !reducedMotion && (
                          <motion.span
                            key={rippleKey}
                            aria-hidden="true"
                            initial={{ opacity: 0.55, scale: 0.94 }}
                            animate={{ opacity: 0, scale: 1.2 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.55, ease: 'easeOut' }}
                            className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#34D399]"
                          />
                        )}
                      </AnimatePresence>

                      <motion.button
                        type="button"
                        onClick={handleCopyEmail}
                        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                        transition={SPRING_SNAPPY}
                        className={`relative flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                          copied
                            ? 'bg-[#34D399] text-[#0E1219]'
                            : 'bg-[#F6F5F0] text-[#0E1219] hover:bg-white'
                        }`}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {copied ? (
                            <motion.span
                              key="copied"
                              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                              transition={{ duration: 0.16 }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Check className="h-4 w-4" aria-hidden="true" />
                              <span>{contact.copiedLabel}</span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                              transition={{ duration: 0.16 }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{contact.copyEmailLabel}</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </div>

                    <a
                      href={`mailto:${meta.email}`}
                      aria-label={`mailto ${meta.email}`}
                      className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-[var(--cinema-border-strong)] bg-white/6 text-[var(--cinema-text-primary)] transition-colors hover:bg-white/14 active:scale-[0.97]"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <span className="sr-only" role="status" aria-live="polite">
                    {copied ? contact.copiedLabel : ''}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Channels Bar */}
            <div className="relative mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--cinema-border)] pt-6">
              <Magnetic strength={4}>
                <Link
                  to="/resume"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#5EEAD4] px-5 py-2.5 text-sm font-bold text-[#0E1219] transition-all hover:bg-[#7CF2DF] active:scale-[0.97]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{contact.resumeLabel}</span>
                </Link>
              </Magnetic>

              <a
                href={meta.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--cinema-border-strong)] bg-white/6 px-5 py-2.5 text-sm font-semibold text-[var(--cinema-text-primary)] transition-colors hover:bg-white/14 active:scale-[0.97]"
              >
                <MessageCircle className="h-4 w-4 text-[#5EEAD4]" aria-hidden="true" />
                <span>{contact.whatsappLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>

              <a
                href={meta.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--cinema-border-strong)] bg-white/6 px-5 py-2.5 text-sm font-semibold text-[var(--cinema-text-primary)] transition-colors hover:bg-white/14 active:scale-[0.97]"
              >
                <span>{contact.linkedinLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>

              <a
                href={meta.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--cinema-border-strong)] bg-white/6 px-5 py-2.5 text-sm font-semibold text-[var(--cinema-text-primary)] transition-colors hover:bg-white/14 active:scale-[0.97]"
              >
                <span>{contact.githubLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
