import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  Briefcase,
  Check,
  Copy,
  CornerDownLeft,
  Cpu,
  Database,
  Download,
  FileText,
  FlaskConical,
  Github,
  Globe,
  Home,
  Layers,
  Linkedin,
  MessageCircle,
  Moon,
  Search,
  Shield,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useKeybinding } from '@/hooks/useKeybinding';
import { EASE_OUT, runLiquidThemeTransition } from '@/lib/motion';

type CommandGroupId = 'navigation' | 'systems' | 'labs' | 'actions';

interface CommandAction {
  id: string;
  group: CommandGroupId;
  label: string;
  subtitle?: string;
  keywords: string;
  icon: ReactNode;
  run: () => void;
}

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function matchesFuzzy(query: string, haystack: string): boolean {
  const normalizedQuery = normalizeSearch(query);
  if (!normalizedQuery) return true;

  const normalizedHaystack = normalizeSearch(haystack);
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  return tokens.every((token) => normalizedHaystack.includes(token));
}

function stripEnPrefix(pathname: string): string {
  if (pathname === '/en' || pathname === '/en/') return '/';
  if (pathname.startsWith('/en/')) return pathname.slice(3);
  return pathname || '/';
}

/**
 * Global ⌘K / Ctrl+K studio command modal with accent-insensitive fuzzy search,
 * full keyboard navigation, Lenis scroll isolation, Liquid Ink theme toggle,
 * and instant clipboard toast confirmation.
 */
export function CommandPalette() {
  const {
    theme,
    toggleTheme,
    locale,
    setLocale,
    content,
    commandOpen,
    setCommandOpen,
    inspectorOpen,
    setInspectorOpen,
  } = useApp();

  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const toastTimerRef = useRef<number | null>(null);

  const closePalette = useCallback(() => {
    setCommandOpen(false);
  }, [setCommandOpen]);

  useKeybinding(
    {
      key: 'k',
      metaOrCtrl: true,
      allowInInputs: true,
    },
    () => {
      setCommandOpen(!commandOpen);
    },
  );

  useKeybinding(
    {
      key: 'Escape',
      enabled: commandOpen,
      allowInInputs: true,
    },
    closePalette,
  );

  useEffect(() => {
    if (commandOpen) {
      setQuery('');
      setActiveIndex(0);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [commandOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  const navigateTo = useCallback(
    (path: string) => {
      closePalette();
      navigate(path);
    },
    [closePalette, navigate],
  );

  const openLab = useCallback(
    (labId: 'concurrency' | 'tenant' | 'rag') => {
      closePalette();
      navigate(`/#lab-${labId}`);
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('gg:select-lab', { detail: labId }));
      }, 80);
    },
    [closePalette, navigate],
  );

  const handleCopyEmail = useCallback(() => {
    const email = content.meta.email;
    const notify = () => showToast(content.commandPalette.copiedEmailToast);

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(notify).catch(notify);
    } else {
      notify();
    }
    closePalette();
  }, [closePalette, content.commandPalette.copiedEmailToast, content.meta.email, showToast]);

  const handleDownloadResume = useCallback(() => {
    const link = document.createElement('a');
    link.href = content.meta.resumePdfPath;
    link.download = 'Gabriel-Gomes-Curriculo.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    closePalette();
  }, [closePalette, content.meta.resumePdfPath]);

  const openExternal = useCallback(
    (url: string) => {
      window.open(url, '_blank', 'noopener,noreferrer');
      closePalette();
    },
    [closePalette],
  );

  const actions = useMemo<CommandAction[]>(() => {
    const items = content.commandPalette.items;
    return [
      // Navigation
      {
        id: 'nav-home',
        group: 'navigation',
        label: items.home,
        subtitle: '/',
        keywords: 'home inicio overview portfolio topologia',
        icon: <Home className="h-4 w-4" strokeWidth={1.75} />,
        run: () => navigateTo('/'),
      },
      {
        id: 'nav-abaplay',
        group: 'navigation',
        label: items.abaplay,
        subtitle: '/work/abaplay',
        keywords: 'abaplay case saas multi-tenant ada rag terapia clinica',
        icon: <Briefcase className="h-4 w-4" strokeWidth={1.75} />,
        run: () => navigateTo('/work/abaplay'),
      },
      {
        id: 'nav-luminipsi',
        group: 'navigation',
        label: items.luminipsi,
        subtitle: '/work/luminipsi',
        keywords: 'luminipsi case typescript prisma cfp lgpd psicologia rbac',
        icon: <Shield className="h-4 w-4" strokeWidth={1.75} />,
        run: () => navigateTo('/work/luminipsi'),
      },
      {
        id: 'nav-systems',
        group: 'navigation',
        label: items.systems,
        subtitle: '/systems/billing-and-ai',
        keywords: 'sistemas systems billing cobranca asaas mcp agentes studio video',
        icon: <Layers className="h-4 w-4" strokeWidth={1.75} />,
        run: () => navigateTo('/systems/billing-and-ai'),
      },
      {
        id: 'nav-about',
        group: 'navigation',
        label: items.about,
        subtitle: '/about',
        keywords: 'sobre about historia narrativa hope construtora certificados formacao',
        icon: <User className="h-4 w-4" strokeWidth={1.75} />,
        run: () => navigateTo('/about'),
      },
      {
        id: 'nav-resume',
        group: 'navigation',
        label: items.resume,
        subtitle: '/resume',
        keywords: 'curriculo resume cv fullstack ai print a4 pdf',
        icon: <FileText className="h-4 w-4" strokeWidth={1.75} />,
        run: () => navigateTo('/resume'),
      },

      // Deep System Anchors
      {
        id: 'sys-asaas',
        group: 'systems',
        label: items.asaasBilling,
        subtitle: '#asaas-billing',
        keywords: 'asaas stripe billing cobranca nfse webhook idempotencia pix boleto',
        icon: <Database className="h-4 w-4" strokeWidth={1.75} />,
        run: () => navigateTo('/systems/billing-and-ai#asaas-billing'),
      },
      {
        id: 'sys-mcp',
        group: 'systems',
        label: items.aiAgentsMcp,
        subtitle: '#ai-agents-mcp',
        keywords: 'mcp model context protocol agentes agents python fastapi duckdb ollama claude',
        icon: <Cpu className="h-4 w-4" strokeWidth={1.75} />,
        run: () => navigateTo('/systems/billing-and-ai#ai-agents-mcp'),
      },
      {
        id: 'sys-studio',
        group: 'systems',
        label: items.studioVideo,
        subtitle: '#studio-video',
        keywords: 'studio video threejs playwright gpu ffmpeg midia machine dossies',
        icon: <Layers className="h-4 w-4" strokeWidth={1.75} />,
        run: () => navigateTo('/systems/billing-and-ai#studio-video'),
      },

      // Interactive Proof Labs
      {
        id: 'lab-concurrency',
        group: 'labs',
        label: items.labConcurrency,
        subtitle: '/#lab-concurrency',
        keywords: 'lab laboratorio concorrencia concurrency postgres gist exclusion double booking agenda',
        icon: <FlaskConical className="h-4 w-4" strokeWidth={1.75} />,
        run: () => openLab('concurrency'),
      },
      {
        id: 'lab-tenant',
        group: 'labs',
        label: items.labTenant,
        subtitle: '/#lab-tenant',
        keywords: 'lab laboratorio tenant multi-tenant isolamento jwt clinic_id abaplay',
        icon: <FlaskConical className="h-4 w-4" strokeWidth={1.75} />,
        run: () => openLab('tenant'),
      },
      {
        id: 'lab-rag',
        group: 'labs',
        label: items.labRag,
        subtitle: '/#lab-rag',
        keywords: 'lab laboratorio rag ada markdown guardrail etica cfp lgpd pii ia',
        icon: <FlaskConical className="h-4 w-4" strokeWidth={1.75} />,
        run: () => openLab('rag'),
      },

      // Quick Actions
      {
        id: 'act-theme',
        group: 'actions',
        label: items.toggleTheme,
        subtitle: theme === 'dark' ? 'Velvet Night → Porcelain' : 'Porcelain → Velvet Night',
        keywords: 'tema theme dark light escuro claro appearance',
        icon:
          theme === 'dark' ? (
            <Sun className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Moon className="h-4 w-4" strokeWidth={1.75} />
          ),
        run: () => {
          closePalette();
          runLiquidThemeTransition(undefined, toggleTheme);
        },
      },
      {
        id: 'act-locale',
        group: 'actions',
        label: items.toggleLocale,
        subtitle: locale === 'pt' ? 'PT-BR → EN' : 'EN → PT-BR',
        keywords: 'idioma language locale portugues ingles pt en switch',
        icon: <Globe className="h-4 w-4" strokeWidth={1.75} />,
        run: () => {
          const nextLocale = locale === 'pt' ? 'en' : 'pt';
          setLocale(nextLocale);
          if (
            nextLocale === 'pt' &&
            (location.pathname === '/en' || location.pathname.startsWith('/en/'))
          ) {
            navigate(`${stripEnPrefix(location.pathname)}${location.hash}`, {
              replace: true,
            });
          }
          closePalette();
        },
      },
      {
        id: 'act-inspector',
        group: 'actions',
        label: items.toggleInspector,
        subtitle: inspectorOpen ? 'ON → OFF' : 'OFF → ON',
        keywords: 'inspector hud telemetry fps debug craft viewport',
        icon: <Activity className="h-4 w-4" strokeWidth={1.75} />,
        run: () => {
          setInspectorOpen(!inspectorOpen);
          closePalette();
        },
      },
      {
        id: 'act-copy-email',
        group: 'actions',
        label: items.copyEmail,
        subtitle: content.meta.email,
        keywords: 'email copiar copy contato contact mail',
        icon: <Copy className="h-4 w-4" strokeWidth={1.75} />,
        run: handleCopyEmail,
      },
      {
        id: 'act-download-resume',
        group: 'actions',
        label: items.downloadResume,
        subtitle: 'PDF',
        keywords: 'download baixar pdf curriculo resume cv',
        icon: <Download className="h-4 w-4" strokeWidth={1.75} />,
        run: handleDownloadResume,
      },
      {
        id: 'act-github',
        group: 'actions',
        label: items.openGithub,
        subtitle: 'github.com/GabrielGomesDevBr',
        keywords: 'github code repositorios source open',
        icon: <Github className="h-4 w-4" strokeWidth={1.75} />,
        run: () => openExternal(content.meta.githubUrl),
      },
      {
        id: 'act-linkedin',
        group: 'actions',
        label: items.openLinkedin,
        subtitle: 'linkedin.com/in/gabrielgomesdevbr',
        keywords: 'linkedin perfil carreira network open',
        icon: <Linkedin className="h-4 w-4" strokeWidth={1.75} />,
        run: () => openExternal(content.meta.linkedinUrl),
      },
      {
        id: 'act-whatsapp',
        group: 'actions',
        label: `${content.contact.whatsappLabel} — ${content.meta.phone}`,
        subtitle: 'wa.me',
        keywords: 'whatsapp telefone phone mensagem contato direct',
        icon: <MessageCircle className="h-4 w-4" strokeWidth={1.75} />,
        run: () => openExternal(content.meta.whatsappUrl),
      },
    ];
  }, [
    content,
    theme,
    locale,
    inspectorOpen,
    location.pathname,
    location.hash,
    navigate,
    navigateTo,
    openLab,
    toggleTheme,
    setLocale,
    setInspectorOpen,
    closePalette,
    handleCopyEmail,
    handleDownloadResume,
    openExternal,
  ]);

  const filteredActions = useMemo(() => {
    const groupLabels = content.commandPalette.groups;
    return actions.filter((action) =>
      matchesFuzzy(
        query,
        `${action.label} ${action.subtitle ?? ''} ${action.keywords} ${groupLabels[action.group]}`,
      ),
    );
  }, [actions, content.commandPalette.groups, query]);

  const groupedSections = useMemo(() => {
    const order: CommandGroupId[] = ['navigation', 'systems', 'labs', 'actions'];
    return order
      .map((groupId) => ({
        groupId,
        title: content.commandPalette.groups[groupId],
        items: filteredActions.filter((item) => item.group === groupId),
      }))
      .filter((section) => section.items.length > 0);
  }, [filteredActions, content.commandPalette.groups]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!commandOpen) return;
    const activeAction = filteredActions[activeIndex];
    if (!activeAction) return;
    const node = itemRefs.current.get(activeAction.id);
    node?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, commandOpen, filteredActions]);

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (filteredActions.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredActions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + filteredActions.length) % filteredActions.length,
      );
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(filteredActions.length - 1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = filteredActions[activeIndex];
      target?.run();
    }
  };

  const activeOptionId = filteredActions[activeIndex]
    ? `cmd-option-${filteredActions[activeIndex].id}`
    : undefined;

  return (
    <>
      <AnimatePresence>
        {commandOpen && (
          <div
            data-lenis-prevent
            data-print-hide="true"
            className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
            onKeyDown={handleKeyDown}
          >
            {/* Backdrop */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
              onClick={closePalette}
              className="fixed inset-0 bg-[#0A0D13]/50 backdrop-blur-sm"
            />

            {/* Dialog Surface */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={content.commandPalette.dialogLabel}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: -6 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.18,
                ease: EASE_OUT,
              }}
              className="relative z-10 flex w-full max-w-[620px] flex-col overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[color-mix(in_srgb,var(--bg-surface)_96%,transparent)] shadow-[var(--shadow-elevated)] backdrop-blur-xl"
            >
              {/* Search Header */}
              <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
                <Search
                  className="h-4 w-4 shrink-0 text-[var(--accent-primary-fg)]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={content.commandPalette.placeholder}
                  aria-label={content.commandPalette.placeholder}
                  aria-controls="command-palette-listbox"
                  aria-activedescendant={activeOptionId}
                  role="combobox"
                  aria-expanded="true"
                  aria-autocomplete="list"
                  className="w-full border-0 bg-transparent font-sans text-[length:var(--text-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={closePalette}
                  aria-label={content.commandPalette.footerHints.close}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              {/* Results List */}
              <div
                id="command-palette-listbox"
                role="listbox"
                className="max-h-[min(56vh,420px)] overflow-y-auto p-2"
              >
                {groupedSections.length === 0 ? (
                  <div className="px-4 py-10 text-center font-sans text-[length:var(--text-sm)] text-[var(--text-muted)]">
                    {content.commandPalette.empty}
                  </div>
                ) : (
                  groupedSections.map((section) => (
                    <div key={section.groupId} className="mb-2 last:mb-0">
                      <div className="px-3 py-1.5 font-sans text-[11px] font-semibold tracking-[0.04em] text-[var(--text-muted)]">
                        {section.title}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        {section.items.map((action) => {
                          const flatIndex = filteredActions.findIndex(
                            (candidate) => candidate.id === action.id,
                          );
                          const isSelected = flatIndex === activeIndex;
                          return (
                            <button
                              key={action.id}
                              id={`cmd-option-${action.id}`}
                              ref={(node) => {
                                if (node) {
                                  itemRefs.current.set(action.id, node);
                                } else {
                                  itemRefs.current.delete(action.id);
                                }
                              }}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onMouseEnter={() => setActiveIndex(flatIndex)}
                              onClick={action.run}
                              className={[
                                'flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left transition-colors duration-100',
                                isSelected
                                  ? 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                                  : 'border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]',
                              ].join(' ')}
                            >
                              <span className="flex min-w-0 items-center gap-3">
                                <span
                                  className={
                                    isSelected
                                      ? 'shrink-0 text-[var(--accent-primary-fg)]'
                                      : 'shrink-0 text-[var(--text-muted)]'
                                  }
                                >
                                  {action.icon}
                                </span>
                                <span className="truncate font-sans text-[length:var(--text-sm)] font-medium">
                                  {action.label}
                                </span>
                              </span>

                              <span className="flex shrink-0 items-center gap-2">
                                {action.subtitle && (
                                  <span className="hidden font-sans text-xs text-[var(--text-muted)] sm:inline">
                                    {action.subtitle}
                                  </span>
                                )}
                                {isSelected && (
                                  <CornerDownLeft
                                    className="h-3.5 w-3.5 text-[var(--accent-primary-fg)]"
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                  />
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Keyboard Legend */}
              <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 font-sans text-xs text-[var(--text-muted)]">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <kbd className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-primary)]">
                      ↑↓
                    </kbd>
                    <span>{content.commandPalette.footerHints.navigate}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <kbd className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-primary)]">
                      ↵
                    </kbd>
                    <span>{content.commandPalette.footerHints.select}</span>
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-primary)]">
                    ESC
                  </kbd>
                  <span>{content.commandPalette.footerHints.close}</span>
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Instant Copy-Email Toast Confirmation */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            data-print-hide="true"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: EASE_OUT }}
            className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--accent-primary)_35%,transparent)] bg-[var(--bg-surface)] px-4 py-2.5 font-sans text-[length:var(--text-xs)] font-medium text-[var(--text-primary)] shadow-[var(--shadow-pill)]"
          >
            <Check className="h-3.5 w-3.5 text-[var(--accent-primary-fg)]" strokeWidth={2} />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
