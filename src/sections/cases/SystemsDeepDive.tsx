import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Film,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Webhook,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Badge, CountUpValue, Reveal, SpotlightCard } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { EASE_OUT, SPRING_SNAPPY, formatEditorialKicker } from '@/lib/motion';
import type { DeepSystemCase, Locale } from '@/types/portfolio';

/* -------------------------------------------------------------------------- */
/* 1. Asaas × 2 Live Webhook Simulator (#asaas-billing)                       */
/* -------------------------------------------------------------------------- */

type WebhookEventKind = 'abaplay_payment' | 'luminipsi_nfse' | 'cross_product' | 'duplicate_retry';

interface WebhookLedgerEntry {
  seq: number;
  eventId: string;
  eventType: string;
  endpoint: '/webhooks/abaplay' | '/webhooks/luminipsi';
  lookupKey: string;
  httpStatus: '200 OK';
  outcome: 'applied' | 'noop' | 'deduped';
  headline: string;
  summary: string;
  nfseAction: string;
  payloadPreview: string;
}

function createInitialEntry(locale: Locale): WebhookLedgerEntry {
  return {
    seq: 1,
    eventId: 'evt_aba_8401',
    eventType: 'PAYMENT_CONFIRMED',
    endpoint: '/webhooks/abaplay',
    lookupKey: 'sub_aba_9041',
    httpStatus: '200 OK',
    outcome: 'applied',
    headline:
      locale === 'en'
        ? 'Payment applied & post-payment NFS-e emitted'
        : 'Pagamento aplicado e NFS-e emitida pós-pagamento',
    summary:
      locale === 'en'
        ? 'ABAplay verified its webhook token, matched the active subscription, updated clinic seats once, and triggered the service invoice only after confirmed payment.'
        : 'O ABAplay validou o token, localizou a assinatura ativa, renovou os assentos uma única vez e disparou a nota fiscal somente após pagamento confirmado.',
    nfseAction: locale === 'en' ? 'NFS-e bound (PDF + XML)' : 'NFS-e emitida (PDF + XML)',
    payloadPreview: `{
  "id": "evt_aba_8401",
  "event": "PAYMENT_CONFIRMED",
  "subscription": "sub_aba_9041",
  "endpoint": "/webhooks/abaplay",
  "idempotency": "INSERT INTO webhook_events(event_id) -> COMMIT (1x)",
  "http_response": "200 OK"
}`,
  };
}

function AsaasWebhookSimulator({ locale }: { locale: Locale }) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedKind, setSelectedKind] = useState<WebhookEventKind>('abaplay_payment');
  const [seqCounter, setSeqCounter] = useState(1);
  const [seenIds, setSeenIds] = useState<string[]>(['evt_aba_8401']);
  const [ledger, setLedger] = useState<WebhookLedgerEntry[]>(() => [createInitialEntry(locale)]);
  const [showTechDrawer, setShowTechDrawer] = useState(false);

  const fireEvent = (kind: WebhookEventKind) => {
    setSelectedKind(kind);
    const nextSeq = seqCounter + 1;
    setSeqCounter(nextSeq);

    if (kind === 'abaplay_payment') {
      const eventId = `evt_aba_${8400 + nextSeq}`;
      setSeenIds((prev) => [...prev, eventId]);
      setLedger((prev) => [
        {
          seq: nextSeq,
          eventId,
          eventType: 'PAYMENT_CONFIRMED',
          endpoint: '/webhooks/abaplay',
          lookupKey: 'sub_aba_9041',
          httpStatus: '200 OK',
          outcome: 'applied',
          headline:
            locale === 'en'
              ? 'ABAplay subscription renewed & NFS-e triggered'
              : 'Assinatura ABAplay renovada e NFS-e disparada',
          summary:
            locale === 'en'
              ? 'Matched subscription_id in ABAplay, updated active seats cleanly once, and released post-payment municipal invoicing.'
              : 'Assinatura encontrada no banco do ABAplay, assentos atualizados 1× e nota fiscal liberada após confirmação real.',
          nfseAction: locale === 'en' ? 'NFS-e emitted (paid only)' : 'NFS-e emitida pós-pagamento',
          payloadPreview: `{
  "id": "${eventId}",
  "event": "PAYMENT_CONFIRMED",
  "subscription": "sub_aba_9041",
  "endpoint": "/webhooks/abaplay",
  "action": "renew_seats_and_emit_nfse",
  "http_response": "200 OK"
}`,
        },
        ...prev.slice(0, 4),
      ]);
      return;
    }

    if (kind === 'luminipsi_nfse') {
      const eventId = `evt_lumi_${3100 + nextSeq}`;
      setSeenIds((prev) => [...prev, eventId]);
      setLedger((prev) => [
        {
          seq: nextSeq,
          eventId,
          eventType: 'INVOICE_AUTHORIZED',
          endpoint: '/webhooks/luminipsi',
          lookupKey: 'cus_lumi_318',
          httpStatus: '200 OK',
          outcome: 'applied',
          headline:
            locale === 'en'
              ? 'Official NFS-e PDF & XML attached to LuminiPsi clinic'
              : 'PDF e XML oficiais da NFS-e anexados à clínica LuminiPsi',
          summary:
            locale === 'en'
              ? 'LuminiPsi matched customer_id locally and stored the authorized municipal invoice directly in the clinic billing history.'
              : 'A LuminiPsi localizou o customer_id no próprio banco e vinculou o PDF/XML autorizado direto ao histórico financeiro da clínica.',
          nfseAction: locale === 'en' ? 'PDF + XML stored on tenant' : 'PDF + XML salvos no tenant',
          payloadPreview: `{
  "id": "${eventId}",
  "event": "INVOICE_AUTHORIZED",
  "customer": "cus_lumi_318",
  "endpoint": "/webhooks/luminipsi",
  "action": "attach_nfse_pdf_xml",
  "http_response": "200 OK"
}`,
        },
        ...prev.slice(0, 4),
      ]);
      return;
    }

    if (kind === 'cross_product') {
      const eventId = `evt_xprod_${5500 + nextSeq}`;
      setLedger((prev) => [
        {
          seq: nextSeq,
          eventId,
          eventType: 'PAYMENT_RECEIVED',
          endpoint: '/webhooks/abaplay',
          lookupKey: 'sub_lumi_772 (sibling)',
          httpStatus: '200 OK',
          outcome: 'noop',
          headline:
            locale === 'en'
              ? 'Cross-product event safely ignored with HTTP 200 No-Op'
              : 'Evento do produto irmão ignorado com segurança (HTTP 200 No-Op)',
          summary:
            locale === 'en'
              ? 'Because both SaaS share one PJ account, ABAplay sees an unknown LuminiPsi ID and returns HTTP 200 without modifying anything — so Asaas never pauses the shared webhook queue.'
              : 'Como os dois SaaS dividem a conta PJ, o ABAplay reconhece um ID que não pertence ao seu banco e devolve HTTP 200 limpo — evitando que o Asaas pause a fila compartilhada.',
          nfseAction: locale === 'en' ? 'Zero mutation · Queue healthy' : 'Zero mutação · Fila saudável',
          payloadPreview: `{
  "id": "${eventId}",
  "event": "PAYMENT_RECEIVED",
  "subscription": "sub_lumi_772",
  "endpoint": "/webhooks/abaplay",
  "lookup_rows": 0,
  "action": "SAFE_NO_OP_PROTECT_QUEUE",
  "http_response": "200 OK"
}`,
        },
        ...prev.slice(0, 4),
      ]);
      return;
    }

    const replayId = seenIds[seenIds.length - 1] ?? 'evt_aba_8401';
    setLedger((prev) => [
      {
        seq: nextSeq,
        eventId: replayId,
        eventType: 'PAYMENT_CONFIRMED (RETRY)',
        endpoint: '/webhooks/abaplay',
        lookupKey: 'sub_aba_9041',
        httpStatus: '200 OK',
        outcome: 'deduped',
        headline:
          locale === 'en'
            ? 'Duplicate retry neutralized by 1× idempotency'
            : 'Reenvio duplicado neutralizado pela idempotência 1×',
        summary:
          locale === 'en'
            ? 'Webhooks follow at-least-once delivery. The PostgreSQL unique key on event_id intercepted the duplicate immediately, preventing double credits or duplicate invoices.'
            : 'Webhooks podem chegar mais de uma vez. A trava única por event_id no PostgreSQL bloqueou a reexecução, impedindo duplicação de créditos ou notas fiscais.',
        nfseAction: locale === 'en' ? 'Blocked (1× idempotent)' : 'Bloqueado (idempotência 1×)',
        payloadPreview: `{
  "id": "${replayId}",
  "event": "PAYMENT_CONFIRMED",
  "endpoint": "/webhooks/abaplay",
  "idempotency_check": "CONFLICT ON UNIQUE(event_id) DO NOTHING",
  "action": "SKIPPED_ALREADY_APPLIED",
  "http_response": "200 OK"
}`,
      },
      ...prev.slice(0, 4),
    ]);
  };

  const resetLedger = () => {
    setSelectedKind('abaplay_payment');
    setSeqCounter(1);
    setSeenIds(['evt_aba_8401']);
    setLedger([createInitialEntry(locale)]);
  };

  const latest = ledger[0];

  const triggers: { id: WebhookEventKind; label: string; hint: string }[] = [
    {
      id: 'abaplay_payment',
      label: locale === 'en' ? 'ABAplay Payment' : 'Pagamento ABAplay',
      hint: locale === 'en' ? 'Confirmed seat billing' : 'Pagamento confirmado',
    },
    {
      id: 'luminipsi_nfse',
      label: locale === 'en' ? 'LuminiPsi NFS-e' : 'NFS-e LuminiPsi',
      hint: locale === 'en' ? 'Municipal invoice ready' : 'Nota fiscal autorizada',
    },
    {
      id: 'cross_product',
      label: locale === 'en' ? 'Cross-Product Safe No-Op' : 'Evento Cruzado (No-Op 200)',
      hint: locale === 'en' ? 'Protects shared PJ queue' : 'Protege a fila PJ',
    },
    {
      id: 'duplicate_retry',
      label: locale === 'en' ? 'Duplicate Retry (1×)' : 'Reenvio Duplicado (1×)',
      hint: locale === 'en' ? 'Idempotency guard' : 'Trava de idempotência',
    },
  ];

  const outcomeAccent =
    latest.outcome === 'applied'
      ? 'var(--accent-primary-fg)'
      : latest.outcome === 'noop'
        ? 'var(--accent-warm-fg)'
        : 'var(--case-abaplay)';

  const outcomeSoft =
    latest.outcome === 'applied'
      ? 'var(--accent-primary-soft)'
      : latest.outcome === 'noop'
        ? 'var(--accent-amber-soft)'
        : 'var(--case-abaplay-tint)';

  const routeNodes = [
    {
      step: '1',
      title: locale === 'en' ? 'Shared PJ Gateway' : 'Conta PJ Compartilhada',
      detail: 'Asaas · 1 CNPJ',
      highlight: latest.eventType,
    },
    {
      step: '2',
      title: locale === 'en' ? 'Product Endpoint' : 'Rota Isolada',
      detail: latest.endpoint === '/webhooks/abaplay' ? 'ABAplay' : 'LuminiPsi',
      highlight: locale === 'en' ? 'Token + local lookup' : 'Token + busca local',
    },
    {
      step: '3',
      title: locale === 'en' ? 'Transaction Guard' : 'Trava Transacional',
      detail: 'PostgreSQL · 1×',
      highlight: latest.httpStatus,
    },
    {
      step: '4',
      title: locale === 'en' ? 'Safe Outcome' : 'Resultado Seguro',
      detail:
        latest.outcome === 'applied'
          ? locale === 'en'
            ? 'Applied + NFS-e'
            : 'Aplicado + NFS-e'
          : latest.outcome === 'noop'
            ? 'HTTP 200 No-Op'
            : locale === 'en'
              ? '1× Deduplicated'
              : 'Deduplicado 1×',
      highlight: latest.nfseAction,
    },
  ];

  return (
    <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] md:p-7">
      {/* Studio Widget Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-[var(--accent-amber-soft)] text-[var(--accent-warm-fg)]">
            <Webhook className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-lg">
              {locale === 'en'
                ? 'Live Shared-Account Webhook Simulator'
                : 'Simulador ao Vivo de Webhooks Compartilhados'}
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              {locale === 'en'
                ? 'Trigger real billing scenarios to see how both SaaS share one PJ account with zero queue halts.'
                : 'Dispare cenários reais para ver como os dois SaaS dividem a conta PJ sem travar a fila nem cruzar dados.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="amber">1 CNPJ · 2 SaaS</Badge>
          <button
            type="button"
            onClick={resetLedger}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'en' ? 'Reset' : 'Reiniciar'}</span>
          </button>
        </div>
      </div>

      {/* Scenario Trigger Buttons */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {triggers.map((trigger) => {
          const isSelected = selectedKind === trigger.id;
          return (
            <button
              key={trigger.id}
              type="button"
              onClick={() => fireEvent(trigger.id)}
              className="group flex min-h-[58px] flex-col items-start justify-center rounded-2xl border px-4 py-3 text-left transition-all active:scale-[0.98]"
              style={
                isSelected
                  ? {
                      borderColor: 'var(--accent-warm-fg)',
                      backgroundColor: 'var(--accent-amber-soft)',
                    }
                  : {
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-elevated)',
                    }
              }
            >
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <Play
                  className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                  style={{ color: 'var(--accent-warm-fg)' }}
                  aria-hidden="true"
                />
                {trigger.label}
              </span>
              <span className="mt-0.5 text-[11px] text-[var(--text-muted)]">{trigger.hint}</span>
            </button>
          );
        })}
      </div>

      {/* Stripe-Style Visual Routing Cards + Animated Event Pulse Strip */}
      <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 md:p-5">
        {/* Animated Event Pulse Track */}
        <div
          aria-hidden="true"
          className="relative mb-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
        >
          <motion.div
            key={`pulse-${latest.seq}`}
            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE_OUT }}
            style={{
              transformOrigin: 'left center',
              backgroundColor: outcomeAccent,
            }}
            className="h-full w-full rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {routeNodes.map((node, idx) => {
            const isFinal = idx === routeNodes.length - 1;
            return (
              <div
                key={node.step}
                className="relative flex flex-col justify-between rounded-2xl border p-3.5 transition-colors"
                style={
                  isFinal
                    ? {
                        borderColor: `color-mix(in srgb, ${outcomeAccent} 36%, transparent)`,
                        backgroundColor: outcomeSoft,
                      }
                    : {
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-surface)',
                      }
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bg-elevated)] text-[11px] font-bold tabular-nums text-[var(--text-primary)]">
                    {node.step}
                  </span>
                  {idx < routeNodes.length - 1 && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-[var(--text-muted)] lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="mt-3">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">{node.title}</p>
                  <p className="mt-0.5 text-xs font-medium" style={isFinal ? { color: outcomeAccent } : { color: 'var(--text-secondary)' }}>
                    {node.detail}
                  </p>
                  <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">{node.highlight}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Plain-Language Business Explanation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`explain-${latest.seq}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EASE_OUT }}
            className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[var(--text-primary)]">{latest.headline}</p>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {latest.summary}
              </p>
            </div>
            <Badge
              variant={
                latest.outcome === 'applied'
                  ? 'emerald'
                  : latest.outcome === 'noop'
                    ? 'amber'
                    : 'outline'
              }
              className="shrink-0 self-start sm:self-center"
            >
              {latest.httpStatus} · {latest.nfseAction}
            </Badge>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Collapsible Technical Payload / Log Drawer */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setShowTechDrawer((prev) => !prev)}
          aria-expanded={showTechDrawer}
          className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <Code2 className="h-3.5 w-3.5 text-[var(--accent-primary-fg)]" aria-hidden="true" />
          <span>
            {locale === 'en' ? 'View technical payload / log' : 'Ver payload / log técnico'}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${showTechDrawer ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {showTechDrawer && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-code)] text-[#e5e9f0] lg:col-span-6">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[11px] text-[#9aa5b6]">
                    <span>{latest.endpoint}</span>
                    <span className="text-[#5EEAD4]">{latest.eventId}</span>
                  </div>
                  <pre
                    tabIndex={0}
                    className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#e5e9f0]"
                  >
                    <code>{latest.payloadPreview}</code>
                  </pre>
                </div>

                <div
                  tabIndex={0}
                  role="region"
                  aria-label={locale === 'en' ? 'Recent webhook log' : 'Log recente de webhooks'}
                  className="max-h-56 overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5 lg:col-span-6"
                >
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    {locale === 'en' ? 'Processed event trace' : 'Histórico de eventos processados'} ({ledger.length})
                  </p>
                  <ul className="space-y-2">
                    {ledger.map((entry) => (
                      <li
                        key={entry.seq}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-[11px]"
                      >
                        <span className="text-[var(--text-primary)]">
                          #{String(entry.seq).padStart(2, '0')} · {entry.eventId}
                        </span>
                        <span className="text-[var(--text-muted)]">{entry.lookupKey}</span>
                        <span className="font-semibold text-[var(--accent-primary-fg)]">
                          {entry.httpStatus}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Autonomous B2B Acquisition & 12-Tool MCP Explorer (#ai-agents-mcp)      */
/* -------------------------------------------------------------------------- */

function McpPipelineExplorer({ locale }: { locale: Locale }) {
  const prefersReducedMotion = useReducedMotion();
  const [stageIdx, setStageIdx] = useState(2);
  const [bounceRate, setBounceRate] = useState<'healthy' | 'spike'>('healthy');
  const [showSchemaDrawer, setShowSchemaDrawer] = useState(false);

  const stages =
    locale === 'en'
      ? [
          {
            id: 'etl',
            step: '1',
            label: 'Public Data ETL',
            sub: 'CNES · ANS · Receita',
            title: 'Deterministic Enrichment Before Any AI Call',
            description:
              'Joins official Brazilian healthcare registries (CNES, ANS, Receita Federal, Google Maps), checks email/domain MX deliverability, and normalizes clinics before any LLM ever touches a record.',
            codeSnippet: `SELECT c.cnpj, c.clinic_name, c.specialties, d.mx_valid
FROM cnes_clinics c
JOIN receita_pj r ON r.cnpj = c.cnpj
WHERE d.mx_valid = TRUE AND c.active_professionals >= 3;`,
            chips: ['DuckDB', 'Polars', 'SQLite WAL', 'Public Registries'],
          },
          {
            id: 'ollama',
            step: '2',
            label: 'Local Ollama Scoring',
            sub: '$0 API Cost · 0–100',
            title: 'Zero-API-Cost Local Classification with Strict Schemas',
            description:
              'Rather than burning cloud tokens across thousands of raw rows, local Ollama models classify and score each clinic from 0–100 against strict Pydantic contracts.',
            codeSnippet: `{
  "clinic_id": "cnes_394810",
  "fit_score": 88,
  "segment": "multi_professional_psych",
  "model": "ollama/local-classifier",
  "api_cost_usd": 0.0000
}`,
            chips: ['Ollama Local', 'Pydantic Contracts', 'Score 0–100', '$0 Cloud API'],
          },
          {
            id: 'mcp',
            step: '3',
            label: '12-Tool MCP Server',
            sub: 'Zero Direct SQL',
            title: 'Custom Python MCP Server Enforcing Least-Privilege Tools',
            description:
              'Agents never hold direct database access or SMTP credentials. Every lookup, score update, copy check, and message enqueue flows through 12 typed, auditable MCP tools.',
            codeSnippet: `ALLOWED_MCP_TOOLS (12):
  01. search_clinic_profile     07. log_classification_score
  02. get_lead_context          08. validate_copy_policy
  03. fetch_public_registry     09. enqueue_business_hours
  04. check_domain_mx           10. inspect_bounce_telemetry
  05. list_pending_replies      11. triage_inbound_intent
  06. draft_contextual_note     12. trigger_human_handoff
DENIED: raw_sql_exec | direct_smtp_send | bypass_rate_limit`,
            chips: ['Custom MCP Server', '12 Typed Tools', 'Full Audit Trail', 'No Raw SQL'],
          },
          {
            id: 'agents',
            step: '4',
            label: '4–5 Agents & Breaker',
            sub: 'Claude + Auto-Pause',
            title: 'Tiered Model Routing + Automated Bounce Protection',
            description:
              'Routine turns run on lightweight models (Ollama/DeepSeek); nuanced objections escalate to Anthropic Claude with human handoff. A live circuit breaker pauses outbound automatically on bounce spikes.',
            codeSnippet: `ROUTE:
  routine_turn      -> DeepSeek / Ollama
  complex_objection -> Anthropic Claude + Human Handoff
GUARD:
  send_window = Mon-Fri 08:30-17:30 BRT
  bounce_rate > 3.5% => CIRCUIT_BREAKER_OPEN (auto-pause)`,
            chips: ['4–5 Specialized Agents', '234 pytest tests', 'Claude & DeepSeek', 'Bounce Breaker'],
          },
        ]
      : [
          {
            id: 'etl',
            step: '1',
            label: 'ETL Dados Públicos',
            sub: 'CNES · ANS · Receita',
            title: 'Enriquecimento Determinístico Antes de Chamar IA',
            description:
              'Cruza bases públicas oficiais de saúde (CNES, ANS, Receita Federal, Google Maps), valida entregabilidade MX/domínio e normaliza clínicas antes de qualquer chamada de LLM.',
            codeSnippet: `SELECT c.cnpj, c.clinic_name, c.specialties, d.mx_valid
FROM cnes_clinics c
JOIN receita_pj r ON r.cnpj = c.cnpj
WHERE d.mx_valid = TRUE AND c.active_professionals >= 3;`,
            chips: ['DuckDB', 'Polars', 'SQLite WAL', 'Bases Públicas'],
          },
          {
            id: 'ollama',
            step: '2',
            label: 'Scoring Ollama Local',
            sub: 'Custo $0 API · 0–100',
            title: 'Classificação Local a Custo Zero com Contratos Estritos',
            description:
              'Em vez de queimar tokens pagos classificando milhares de registros brutos, modelos locais via Ollama pontuam cada clínica de 0–100 sob esquemas Pydantic validados.',
            codeSnippet: `{
  "clinic_id": "cnes_394810",
  "fit_score": 88,
  "segment": "psicologia_multidisciplinar",
  "model": "ollama/local-classifier",
  "api_cost_usd": 0.0000
}`,
            chips: ['Ollama Local', 'Pydantic', 'Score 0–100', 'Custo $0 API'],
          },
          {
            id: 'mcp',
            step: '3',
            label: 'Servidor MCP (12 Tools)',
            sub: 'Zero SQL Direto',
            title: 'Servidor MCP Próprio Impondo Privilégio Mínimo',
            description:
              'Os agentes nunca executam SQL direto nem seguram credenciais de envio. Toda leitura, atualização de score, checagem de copy e fila passa por 12 ferramentas tipadas e auditáveis via MCP.',
            codeSnippet: `ALLOWED_MCP_TOOLS (12):
  01. search_clinic_profile     07. log_classification_score
  02. get_lead_context          08. validate_copy_policy
  03. fetch_public_registry     09. enqueue_business_hours
  04. check_domain_mx           10. inspect_bounce_telemetry
  05. list_pending_replies      11. triage_inbound_intent
  06. draft_contextual_note     12. trigger_human_handoff
DENIED: raw_sql_exec | direct_smtp_send | bypass_rate_limit`,
            chips: ['Servidor MCP Próprio', '12 Tools Tipadas', 'Auditoria', 'Zero SQL Direto'],
          },
          {
            id: 'agents',
            step: '4',
            label: '4–5 Agentes & Disjuntor',
            sub: 'Claude + Pausa Automática',
            title: 'Roteamento por Complexidade + Disjuntor de Bounce',
            description:
              'Turnos rotineiros rodam em modelos leves (Ollama/DeepSeek); objeções complexas sobem para Anthropic Claude com handoff humano. O disjuntor pausa campanhas automaticamente se a rejeição subir.',
            codeSnippet: `ROUTE:
  turno_rotina      -> DeepSeek / Ollama
  objecao_complexa  -> Anthropic Claude + Handoff Humano
GUARD:
  janela_envio = Seg-Sex 08:30-17:30 BRT
  bounce_rate > 3.5% => CIRCUIT_BREAKER_OPEN (pausa automática)`,
            chips: ['4–5 Agentes', '234 testes pytest', 'Claude & DeepSeek', 'Disjuntor Bounce'],
          },
        ];

  const active = stages[stageIdx];

  return (
    <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary-fg)]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-lg">
              {locale === 'en'
                ? '4-Stage Acquisition & MCP Security Workflow'
                : 'Fluxo de Aquisição em 4 Etapas & Fronteira MCP'}
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              {locale === 'en'
                ? 'Inspect each stage and test the automated bounce-rate circuit breaker.'
                : 'Explore cada etapa e teste o disjuntor automático que protege a reputação de domínio.'}
            </p>
          </div>
        </div>
        <Badge variant="emerald">12 MCP Tools · 234 pytest</Badge>
      </div>

      {/* 4-Stage Visual Workflow Cards */}
      <div
        role="tablist"
        aria-label={locale === 'en' ? 'MCP Pipeline Stages' : 'Etapas do pipeline MCP'}
        className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stages.map((stage, idx) => {
          const isCurrent = idx === stageIdx;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setStageIdx(idx)}
              className="relative flex min-h-[66px] flex-col items-start justify-center rounded-2xl border px-4 py-3 text-left transition-colors"
              style={{
                borderColor: isCurrent ? 'var(--accent-primary)' : 'var(--border-subtle)',
                backgroundColor: isCurrent ? 'var(--accent-primary-soft)' : 'var(--bg-elevated)',
              }}
            >
              {isCurrent && (
                <motion.span
                  layoutId="mcp-stage-bar"
                  transition={SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-x-4 top-0 h-[2.5px] rounded-full bg-[var(--accent-primary)]"
                />
              )}
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[11px] font-bold tabular-nums text-[var(--accent-primary-fg)]">
                  {stage.step}
                </span>
                <span className="text-[11px] font-medium text-[var(--text-muted)]">{stage.sub}</span>
              </div>
              <span className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                {stage.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stage Narrative + Interactive Bounce Circuit Breaker */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-5 lg:col-span-7">
          <div>
            <h4 className="font-display text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {active.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {active.description}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {active.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Bounce Circuit Breaker Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-5 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                {locale === 'en' ? 'Bounce Circuit Breaker' : 'Disjuntor de Bounce'}
              </span>
              <Badge variant={bounceRate === 'healthy' ? 'emerald' : 'danger'}>
                {bounceRate === 'healthy'
                  ? locale === 'en'
                    ? '1.2% · Active'
                    : '1,2% · Ativo'
                  : locale === 'en'
                    ? '5.8% · Auto-Paused'
                    : '5,8% · Pausado'}
              </Badge>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setBounceRate('healthy')}
                className="min-h-[40px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
                style={
                  bounceRate === 'healthy'
                    ? {
                        borderColor: 'var(--accent-primary)',
                        backgroundColor: 'var(--accent-primary-soft)',
                        color: 'var(--accent-primary-fg)',
                      }
                    : {
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-secondary)',
                      }
                }
              >
                {locale === 'en' ? 'Normal (1.2%)' : 'Normal (1,2%)'}
              </button>
              <button
                type="button"
                onClick={() => setBounceRate('spike')}
                className="min-h-[40px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
                style={
                  bounceRate === 'spike'
                    ? {
                        borderColor: 'var(--accent-danger)',
                        backgroundColor: 'var(--accent-danger-soft)',
                        color: 'var(--accent-danger)',
                      }
                    : {
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-secondary)',
                      }
                }
              >
                {locale === 'en' ? 'Bounce Spike (5.8%)' : 'Pico de Bounce (5,8%)'}
              </button>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
            {bounceRate === 'spike' ? (
              <p className="flex items-start gap-2 text-xs leading-relaxed text-[var(--accent-danger)]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {locale === 'en'
                    ? 'Threshold (>3.5%) exceeded: outbound campaign paused automatically to protect domain reputation.'
                    : 'Limite (>3,5%) excedido: envios pausados automaticamente para proteger a reputação do domínio.'}
                </span>
              </p>
            ) : (
              <p className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary-fg)]"
                  aria-hidden="true"
                />
                <span>
                  {locale === 'en'
                    ? 'Healthy deliverability inside business-hours window (Mon–Fri, 08:30–17:30 BRT).'
                    : 'Entregabilidade saudável dentro da janela comercial (Seg–Sex, 08h30–17h30 BRT).'}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Collapsible Tool Schema & Spec Drawer */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setShowSchemaDrawer((prev) => !prev)}
          aria-expanded={showSchemaDrawer}
          className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <Code2 className="h-3.5 w-3.5 text-[var(--accent-primary-fg)]" aria-hidden="true" />
          <span>
            {locale === 'en'
              ? 'View tool schema & stage contract'
              : 'Ver contrato técnico & lista de tools MCP'}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${showSchemaDrawer ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {showSchemaDrawer && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              <div className="mt-3 overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-code)] text-[#e5e9f0]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[11px] text-[#9aa5b6]">
                  <span>
                    stage_{active.step}_{active.id}.spec
                  </span>
                  <span className="text-[#5EEAD4]">VERIFIED CONTRACT</span>
                </div>
                <pre
                  tabIndex={0}
                  className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#e5e9f0]"
                >
                  <code>{active.codeSnippet}</code>
                </pre>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Programmatic 2D/3D Video Studio Visualizer (#studio-video)              */
/* -------------------------------------------------------------------------- */

function StudioVideoVisualizer({ locale }: { locale: Locale }) {
  const prefersReducedMotion = useReducedMotion();
  const [briefKey, setBriefKey] = useState<'autism' | 'adhd'>('autism');
  const [activeStage, setActiveStage] = useState(1);
  const [showBriefDrawer, setShowBriefDrawer] = useState(false);

  const stages =
    locale === 'en'
      ? [
          { step: '1', name: '~40 Health Dossiers', detail: 'Source-linked pediatric syntheses' },
          { step: '2', name: 'Declarative Brief', detail: 'Structured scene graph & pacing' },
          { step: '3', name: 'Voice, Music & 3D', detail: 'Gemini · ElevenLabs · Lyria · Three.js' },
          { step: '4', name: '4× GPU Render', detail: 'Parallel Playwright + FFmpeg' },
          { step: '5', name: 'Visual QA Gate', detail: 'Automated defect check (~600 tests)' },
        ]
      : [
          { step: '1', name: '~40 Dossiês Saúde', detail: 'Sínteses pediátricas com fontes' },
          { step: '2', name: 'Brief Declarativo', detail: 'Grafo estruturado de cenas' },
          { step: '3', name: 'Voz, Trilha & 3D', detail: 'Gemini · ElevenLabs · Lyria · Three.js' },
          { step: '4', name: 'Render 4× GPU', detail: 'Playwright paralelo + FFmpeg' },
          { step: '5', name: 'Gate QA Visual', detail: 'Checagem automática (~600 testes)' },
        ];

  const briefs = {
    autism: {
      label:
        locale === 'en'
          ? 'Dossier #14 · Early Communication'
          : 'Dossiê #14 · Comunicação Precoce',
      summary:
        locale === 'en'
          ? 'Turns verified SBP & CDC developmental milestones into a 60fps Three.js + data-overlay educational video with warm PT-BR narration.'
          : 'Transforma diretrizes verificadas da SBP e do CDC em vídeo educativo a 60fps combinando Three.js, gráficos 2D e narração natural em PT-BR.',
      sources: ['SBP-2024', 'CDC-Milestones'],
      json: `{
  "dossier_ref": "pediatrics/dossier-14-early-comm.md",
  "sources_verified": ["SBP-2024", "CDC-Milestones"],
  "narration": { "engine": "gemini-tts", "voice": "warm-ptbr" },
  "soundtrack": { "engine": "lyria", "mood": "calm-editorial" },
  "scenes": [
    { "type": "threejs-3d", "duration_s": 6.5, "camera": "dolly-in" },
    { "type": "data-overlay-2d", "duration_s": 8.0, "fps": 60 }
  ],
  "render": { "workers": 4, "playwright_gpu": true, "codec": "h264" }
}`,
      qaChecks:
        locale === 'en'
          ? [
              '0 blank or frozen frames detected',
              'Caption safe-area and contrast verified',
              'A/V sync drift 4ms (within <16ms budget)',
              'Source citations attached to video metadata',
            ]
          : [
              '0 frames em branco ou congelados detectados',
              'Área segura e contraste de legendas validados',
              'Desvio A/V de 4ms (dentro do limite <16ms)',
              'Referências de fonte anexadas aos metadados',
            ],
    },
    adhd: {
      label:
        locale === 'en'
          ? 'Dossier #29 · Visual Routines (ADHD)'
          : 'Dossiê #29 · Rotinas Visuais (TDAH)',
      summary:
        locale === 'en'
          ? 'Combines AAP & ABDA clinical guidance into a structured 3D checklist animation rendered across 4 parallel GPU browser instances.'
          : 'Converte orientações clínicas da AAP e ABDA em animação 3D de rotina visual renderizada em paralelo por 4 workers GPU.',
      sources: ['AAP-Clinical-Guide', 'ABDA-Notes'],
      json: `{
  "dossier_ref": "pediatrics/dossier-29-adhd-routines.md",
  "sources_verified": ["AAP-Clinical-Guide", "ABDA-Notes"],
  "narration": { "engine": "elevenlabs", "pacing": 0.96 },
  "visuals": { "stills": "gemini-image", "motion": "threejs-cards" },
  "scenes": [
    { "type": "split-timeline", "duration_s": 7.0, "fps": 60 },
    { "type": "checklist-3d", "duration_s": 9.5, "camera": "orbit" }
  ],
  "render": { "workers": 4, "playwright_gpu": true, "qa_gate": "strict" }
}`,
      qaChecks:
        locale === 'en'
          ? [
              '0 frame-drop artifacts across 4 GPU workers',
              'Three.js shader warm-up confirmed',
              'Audio loudness normalized (-14 LUFS)',
              'All ~600 contract & regression tests passing',
            ]
          : [
              '0 artefatos de queda de frame nos 4 workers GPU',
              'Aquecimento de shader Three.js confirmado',
              'Áudio normalizado (-14 LUFS)',
              'Suíte de ~600 testes de contrato aprovada',
            ],
    },
  };

  const selectedBrief = briefs[briefKey];
  const gpuWorkers = [
    { name: 'Worker 1', range: 'Frames 000–240' },
    { name: 'Worker 2', range: 'Frames 241–480' },
    { name: 'Worker 3', range: 'Frames 481–720' },
    { name: 'Worker 4', range: 'Frames 721–960' },
  ];

  return (
    <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-[var(--accent-amber-soft)] text-[var(--accent-warm-fg)]">
            <Film className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-lg">
              {locale === 'en'
                ? 'Programmatic 2D/3D Video Pipeline'
                : 'Pipeline Programático de Vídeo 2D/3D'}
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              {locale === 'en'
                ? 'Switch between pediatric dossiers and inspect the 5-stage render and QA workflow.'
                : 'Alterne entre dois dossiês pediátricos e explore as 5 etapas de renderização e QA.'}
            </p>
          </div>
        </div>

        {/* 2 Pediatric Dossier Pills */}
        <div className="flex flex-wrap gap-2">
          {(['autism', 'adhd'] as const).map((key) => {
            const isSelected = briefKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setBriefKey(key)}
                className="min-h-[36px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
                style={
                  isSelected
                    ? {
                        borderColor: 'var(--accent-warm-fg)',
                        backgroundColor: 'var(--accent-amber-soft)',
                        color: 'var(--text-primary)',
                      }
                    : {
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-secondary)',
                      }
                }
              >
                {briefs[key].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 5-Stage Visual Pipeline Switcher */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {stages.map((st, idx) => {
          const isActive = idx === activeStage;
          return (
            <button
              key={st.step}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveStage(idx)}
              className="flex flex-col items-start rounded-2xl border p-3.5 text-left transition-colors"
              style={
                isActive
                  ? {
                      borderColor: 'var(--accent-warm-fg)',
                      backgroundColor: 'var(--accent-amber-soft)',
                    }
                  : {
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-elevated)',
                    }
              }
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[11px] font-bold tabular-nums text-[var(--accent-warm-fg)]">
                {st.step}
              </span>
              <span className="mt-2 text-xs font-semibold text-[var(--text-primary)]">{st.name}</span>
              <span className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                {st.detail}
              </span>
            </button>
          );
        })}
      </div>

      {/* Executive Summary + 4 Parallel GPU Workers + ~600-Test Visual QA */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-5 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="amber">{stages[activeStage].name}</Badge>
              {selectedBrief.sources.map((src) => (
                <span
                  key={src}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                >
                  {src}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedBrief.summary}
            </p>
          </div>

          {/* 4 Parallel GPU Workers */}
          <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
            <div className="mb-2.5 flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
              <span className="flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-[var(--accent-warm-fg)]" aria-hidden="true" />
                {locale === 'en' ? 'Parallel GPU Render' : 'Renderização Paralela GPU'}
              </span>
              <span className="text-[var(--accent-primary-fg)]">4× Playwright</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {gpuWorkers.map((worker) => (
                <div
                  key={worker.name}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
                    <span>{worker.name}</span>
                    <span
                      className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-0.5 text-[11px] tabular-nums text-[var(--text-muted)]">
                    {worker.range}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visual QA Gate (~600 Tests) */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-5 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                {locale === 'en'
                  ? 'Automated Visual QA Gate'
                  : 'Gate de QA Visual Automatizado'}
              </h4>
              <Badge variant="emerald">
                {locale === 'en' ? '~600 automated tests' : '~600 testes automatizados'}
              </Badge>
            </div>

            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {selectedBrief.qaChecks.map((check) => (
                <li
                  key={check}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--text-primary)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary-fg)]"
                    aria-hidden="true"
                  />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
            <button
              type="button"
              onClick={() => setShowBriefDrawer((prev) => !prev)}
              aria-expanded={showBriefDrawer}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Code2 className="h-3.5 w-3.5 text-[var(--accent-warm-fg)]" aria-hidden="true" />
              <span>
                {locale === 'en'
                  ? 'View declarative JSON brief'
                  : 'Ver brief JSON declarativo'}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${showBriefDrawer ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible JSON Brief Drawer */}
      <AnimatePresence initial={false}>
        {showBriefDrawer && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-code)] text-[#e5e9f0]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[11px] text-[#9aa5b6]">
                <span>brief.{briefKey}.json</span>
                <span className="text-[#FDBA74]">DECLARATIVE SPEC</span>
              </div>
              <pre
                tabIndex={0}
                className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#e5e9f0]"
              >
                <code>{selectedBrief.json}</code>
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Deep Systems Composer                                                 */
/* -------------------------------------------------------------------------- */

function DeepSystemBlock({ sys, locale }: { sys: DeepSystemCase; locale: Locale }) {
  const { content } = useApp();
  const labels = content.systemsPage;
  const cleanCategory = formatEditorialKicker(sys.category);

  return (
    <article
      id={sys.id}
      className="scroll-mt-24 border-b border-[var(--border-subtle)] bg-[var(--bg-base)] py-14 odd:bg-[var(--bg-surface)] md:py-20"
    >
      <div className="container-arch space-y-8">
        {/* Editorial Header — Zero SYS // Jargon */}
        <Reveal>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-full border border-[var(--border-default)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-semibold text-[var(--accent-warm-fg)]">
              {cleanCategory}
            </span>
            <Badge variant="emerald">{sys.statusBadge}</Badge>
            <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
              {sys.period}
            </span>
          </div>

          <h2 className="mt-4 max-w-4xl font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] text-balance md:text-4xl">
            {sys.name}
          </h2>
          <p className="mt-2.5 max-w-3xl text-base font-medium leading-relaxed text-[var(--text-secondary)] md:text-lg">
            {sys.tagline}
          </p>
        </Reveal>

        {/* Verified KPI Strip */}
        <Reveal delay={0.04}>
          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4">
            {sys.metrics.map((metric) => {
              const isSimpleCount = /^[~]?\d[\d.,]*[%+k×]?$/i.test(metric.value.trim());
              return (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]"
                >
                  {isSimpleCount ? (
                    <CountUpValue
                      value={metric.value}
                      className="font-display text-2xl font-bold tracking-[-0.03em] tabular-nums text-[var(--text-primary)] md:text-3xl"
                    />
                  ) : (
                    <div className="font-display text-2xl font-bold tracking-[-0.03em] tabular-nums text-[var(--text-primary)] md:text-3xl">
                      {metric.value}
                    </div>
                  )}
                  <div className="mt-1.5 text-xs leading-snug text-[var(--text-secondary)]">
                    {metric.label}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Problem & Architecture Summary */}
        <Reveal delay={0.07}>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <SpotlightCard accent="amber" className="rounded-3xl p-6 shadow-[var(--shadow-card)]">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-warm-fg)]">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <span>{labels.problemLabel}</span>
              </div>
              <p className="text-sm leading-[1.65] text-[var(--text-secondary)] md:text-base">
                {sys.problem}
              </p>
            </SpotlightCard>

            <SpotlightCard accent="emerald" className="rounded-3xl p-6 shadow-[var(--shadow-card)]">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-primary-fg)]">
                <Database className="h-4 w-4" aria-hidden="true" />
                <span>{labels.architectureLabel}</span>
              </div>
              <p className="text-sm leading-[1.65] text-[var(--text-primary)] md:text-base">
                {sys.architectureSummary}
              </p>
            </SpotlightCard>
          </div>
        </Reveal>

        {/* Interactive Visual Workflow Module */}
        <Reveal delay={0.1}>
          {sys.id === 'asaas-billing' && <AsaasWebhookSimulator key={locale} locale={locale} />}
          {sys.id === 'ai-agents-mcp' && <McpPipelineExplorer locale={locale} />}
          {sys.id === 'studio-video' && <StudioVideoVisualizer locale={locale} />}
        </Reveal>

        {/* Execution Steps */}
        <Reveal delay={0.12}>
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
              {labels.pipelineLabel}
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {sys.pipelineSteps.map((step) => (
                <div
                  key={step.step}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]"
                >
                  <div>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-primary-soft)] text-xs font-bold tabular-nums text-[var(--accent-primary-fg)]">
                      {step.step}
                    </span>
                    <h4 className="mt-3 font-display text-base font-semibold leading-snug text-[var(--text-primary)]">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Decisions & Trade-offs + Stack + Guardrail Note */}
        <Reveal delay={0.14}>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                {labels.decisionsLabel}
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {sys.decisions.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]"
                  >
                    <h4 className="flex items-start gap-2 font-display text-sm font-semibold text-[var(--text-primary)]">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary-fg)]"
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </h4>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
                      {item.decision}
                    </p>
                    <p className="mt-3 border-t border-[var(--border-subtle)] pt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--accent-warm-fg)]">
                        {labels.tradeoffLabel}:{' '}
                      </span>
                      {item.tradeoff}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  <Cpu className="h-3.5 w-3.5 text-[var(--accent-primary-fg)]" aria-hidden="true" />
                  <span>{labels.stackLabel}</span>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {sys.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[var(--border-default)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[color-mix(in_srgb,var(--accent-warm-fg)_25%,transparent)] bg-[var(--accent-amber-soft)] p-5">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-warm-fg)]">
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{labels.guardrailLabel}</span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                  {sys.guardrailNote}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export function SystemsDeepDive() {
  const { content, locale } = useApp();

  return (
    <div>
      {content.deepSystems.map((sys) => (
        <DeepSystemBlock key={sys.id} sys={sys} locale={locale} />
      ))}
    </div>
  );
}
