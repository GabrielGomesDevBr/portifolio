import type { ArchitectureDomain, TopologyEdge, TopologyNode } from '@/types/portfolio';

export const HERO_TOPOLOGY: {
  viewBox: string;
  nodes: TopologyNode[];
  edges: TopologyEdge[];
} = {
  viewBox: '0 0 640 400',
  nodes: [
    {
      id: 'abaplay',
      x: 118,
      y: 96,
      accent: 'abaplay',
      label: 'ABAplay',
      subtitle: {
        pt: 'SaaS B2B · Terapia infantil (ABA)',
        en: 'B2B SaaS · Pediatric therapy (ABA)',
      },
      stats: {
        pt: ['130+ cadastros · ~20 assinantes', '452 migrations SQL · ~4.400 testes'],
        en: ['130+ registered · ~20 subscribers', '452 SQL migrations · ~4,400 tests'],
      },
      stack: ['JavaScript', 'Node.js', 'React', 'PostgreSQL 18', 'Socket.IO', 'Docker/VPS'],
      invariant: {
        pt: 'Isolamento multi-tenant por clínica em toda query SQL, storage R2, chat Socket.IO e contexto de IA.',
        en: 'Clinic-level multi-tenant isolation enforced on every SQL query, R2 upload, Socket.IO room, and AI context.',
      },
      route: '/work/abaplay',
      connections: ['ada-rag', 'asaas-nfse', 'mcp-sales'],
    },
    {
      id: 'luminipsi',
      x: 118,
      y: 288,
      accent: 'luminipsi',
      label: 'LuminiPsi',
      subtitle: {
        pt: 'SaaS B2B · Psicologia clínica (CFP/LGPD)',
        en: 'B2B SaaS · Clinical psychology (CFP/LGPD)',
      },
      stats: {
        pt: ['Em uso clínico: ~12 prof. · 60+ pacientes', '~100k LOC TS · 85 models · ~1.500 testes'],
        en: ['Live in clinic: ~12 clinicians · 60+ patients', '~100k LOC TS · 85 models · ~1,500 tests'],
      },
      stack: ['TypeScript', 'React 19', 'Prisma', 'PostgreSQL 18', 'Zod', 'Whisper'],
      invariant: {
        pt: 'Zero double-booking garantido por exclusion constraint no PostgreSQL + zero IA generativa em prontuário clínico.',
        en: 'Zero double-booking enforced by PostgreSQL exclusion constraints + zero generative AI in clinical records.',
      },
      route: '/work/luminipsi',
      connections: ['ada-rag', 'asaas-nfse', 'mcp-sales'],
    },
    {
      id: 'ada-rag',
      x: 332,
      y: 96,
      accent: 'emerald',
      label: 'Ada RAG',
      subtitle: {
        pt: 'RAG Markdown estruturado + Eval 161Q',
        en: 'Structured Markdown RAG + 161Q Eval',
      },
      stats: {
        pt: ['58 verbetes Markdown (sem vector DB)', '161 perguntas LLM-as-a-Judge (adaEval.js)'],
        en: ['58 Markdown KB articles (no vector DB)', '161-question LLM-as-a-Judge (adaEval.js)'],
      },
      stack: ['OpenAI', 'DeepSeek', 'Markdown KB', 'Role/Screen Scoping', 'adaEval.js'],
      invariant: {
        pt: 'Recuperação determinística por palavra-chave, tela ativa e perfil — resposta restrita à fonte ou recusa explícita.',
        en: 'Deterministic keyword + active-screen + user-role retrieval — source-restricted output or explicit refusal.',
      },
      route: '/work/abaplay',
      connections: ['abaplay', 'luminipsi'],
    },
    {
      id: 'asaas-nfse',
      x: 332,
      y: 288,
      accent: 'systems',
      label: 'Asaas / NFS-e',
      subtitle: {
        pt: 'Cobrança × 2 produtos + NFS-e pós-pagamento',
        en: 'Dual-product billing + post-payment NFS-e',
      },
      stats: {
        pt: ['Migração ao vivo Stripe → Asaas (jul/2026)', 'Idempotência 1× por event_id · 200 no-op'],
        en: ['Live Stripe → Asaas migration (Jul/2026)', '1× event_id idempotency · 200 no-op isolation'],
      },
      stack: ['Asaas API', 'PostgreSQL', 'Idempotent Webhooks', 'NFS-e', 'node-cron', 'Resend'],
      invariant: {
        pt: 'Eventos desconhecidos retornam HTTP 200 no-op para jamais pausar a fila compartilhada; NFS-e só emite após pagamento.',
        en: 'Foreign events return HTTP 200 no-op so shared webhook queues never pause; NFS-e emits strictly after payment.',
      },
      route: '/systems/billing-and-ai#asaas-billing',
      connections: ['abaplay', 'luminipsi'],
    },
    {
      id: 'mcp-sales',
      x: 526,
      y: 136,
      accent: 'emerald',
      label: 'MCP Sales',
      subtitle: {
        pt: 'Aquisição B2B + MCP server (12 tools)',
        en: 'B2B acquisition + custom 12-tool MCP server',
      },
      stats: {
        pt: ['4–5 agentes especializados · 234 testes', 'ETL DuckDB (CNES/ANS/Receita) · circuit breaker'],
        en: ['4–5 specialized agents · 234 tests', 'DuckDB ETL (CNES/ANS/Receita) · circuit breaker'],
      },
      stack: ['Python', 'FastAPI', 'MCP (12 tools)', 'Claude', 'Ollama', 'DuckDB'],
      invariant: {
        pt: 'Agentes nunca acessam SQL direto: toda ação passa por 12 ferramentas tipadas via MCP com disjuntor de bounce.',
        en: 'Agents never touch raw SQL: every action passes through 12 typed MCP tools guarded by a bounce circuit breaker.',
      },
      route: '/systems/billing-and-ai#ai-agents-mcp',
      connections: ['abaplay', 'luminipsi', 'studio-video'],
    },
    {
      id: 'studio-video',
      x: 526,
      y: 288,
      accent: 'systems',
      label: 'Studio-Video',
      subtitle: {
        pt: 'Motor JSON → Vídeo 2D/3D + Dossiês',
        en: 'JSON → 2D/3D Video Engine + Dossiers',
      },
      stats: {
        pt: ['~600 testes automatizados · QA visual', '~40 dossiês de literatura pediátrica'],
        en: ['~600 automated tests · automated visual QA', '~40 sourced pediatric health dossiers'],
      },
      stack: ['TypeScript', 'Three.js', 'Playwright GPU', 'FFmpeg', 'Gemini TTS', 'ElevenLabs'],
      invariant: {
        pt: 'Renderização paralela em múltiplos navegadores GPU com inspeção automática de defeitos de frame antes do export.',
        en: 'Parallel multi-browser GPU rendering with automated frame-defect inspection before final export.',
      },
      route: '/systems/billing-and-ai#studio-video',
      connections: ['mcp-sales'],
    },
  ],
  edges: [
    {
      id: 'abaplay-ada',
      from: 'abaplay',
      to: 'ada-rag',
      label: { pt: 'Contexto + KB 58', en: 'Context + 58 KB' },
      animated: true,
    },
    {
      id: 'luminipsi-ada',
      from: 'luminipsi',
      to: 'ada-rag',
      label: { pt: 'Guardrail não-clínico', en: 'Non-clinical guardrail' },
      animated: false,
    },
    {
      id: 'abaplay-asaas',
      from: 'abaplay',
      to: 'asaas-nfse',
      label: { pt: 'Assinaturas por assento', en: 'Seat billing' },
      animated: true,
    },
    {
      id: 'luminipsi-asaas',
      from: 'luminipsi',
      to: 'asaas-nfse',
      label: { pt: 'Planos + add-ons', en: 'Plans + add-ons' },
      animated: true,
    },
    {
      id: 'abaplay-mcp',
      from: 'abaplay',
      to: 'mcp-sales',
      label: { pt: 'Funil B2B validado', en: 'Validated B2B funnel' },
      animated: false,
    },
    {
      id: 'luminipsi-mcp',
      from: 'luminipsi',
      to: 'mcp-sales',
      label: { pt: 'MCP 12 tools', en: '12-tool MCP' },
      animated: true,
    },
    {
      id: 'mcp-studio',
      from: 'mcp-sales',
      to: 'studio-video',
      label: { pt: 'Conteúdo educativo', en: 'Educational media' },
      animated: false,
    },
  ],
};

export const ARCHITECTURE_DOMAINS: ArchitectureDomain[] = [
  {
    id: 'abaplay',
    accent: 'abaplay',
    label: {
      pt: 'ABAplay Multi-Tenant + Ada RAG',
      en: 'ABAplay Multi-Tenant + Ada RAG',
    },
    shortLabel: {
      pt: 'ABAplay + Ada',
      en: 'ABAplay + Ada',
    },
    summary: {
      pt: 'SaaS B2B em produção (JavaScript, Node.js, Express, React, PostgreSQL 18) com isolamento rígido por clínica, 452 migrations SQL e assistente Ada em RAG Markdown sem banco vetorial.',
      en: 'Production B2B SaaS (JavaScript, Node.js, Express, React, PostgreSQL 18) with strict clinic isolation, 452 SQL migrations, and Ada Markdown RAG without a vector database.',
    },
    route: '/work/abaplay',
    nodes: [
      {
        id: 'aba-tenant',
        x: 90,
        y: 80,
        badge: 'SQL',
        label: { pt: 'Barreira Multi-Tenant', en: 'Multi-Tenant Boundary' },
        role: { pt: 'PostgreSQL 18 + JWT', en: 'PostgreSQL 18 + JWT' },
        adr: {
          title: {
            pt: 'Isolamento por clinic_id em toda fronteira de consulta',
            en: 'Clinic-scoped isolation at every query boundary',
          },
          problem: {
            pt: 'Dezenas de clínicas compartilham o mesmo banco PostgreSQL com prontuários infantis, planos PEI e chat familiar; qualquer consulta sem escopo vazaria dados entre clínicas.',
            en: 'Dozens of clinics share one PostgreSQL cluster holding pediatric records, PEI plans, and family chat; any unscoped query would leak cross-clinic data.',
          },
          decision: {
            pt: 'Todas as queries SQL parametrizadas, salas Socket.IO, uploads presigned no Cloudflare R2 e recuperações de contexto da IA exigem clinic_id derivado do token autenticado.',
            en: 'Every parameterized SQL query, Socket.IO room, Cloudflare R2 presigned upload, and AI retrieval call derives clinic_id strictly from the verified auth token.',
          },
          tradeoff: {
            pt: 'Exige disciplina explícita em cada query e revisão rigorosa de testes de integração, evitando a complexidade operacional de bancos isolados por tenant para ~20 assinantes.',
            en: 'Requires explicit query discipline and thorough integration tests, avoiding the operational overhead of separate databases per tenant for ~20 paying clinics.',
          },
          proof: {
            pt: '130+ clínicas e profissionais cadastrados, ~20 assinantes, ~4.400 testes automatizados e 452 migrations SQL expand/contract sem perda de dados.',
            en: '130+ registered clinics & professionals, ~20 subscribers, ~4,400 automated tests, and 452 expand/contract SQL migrations with zero data loss.',
          },
          codeSnippet: `SELECT s.id, s.prompt_level, s.recorded_at
FROM therapy_sessions s
WHERE s.clinic_id = $1 AND s.patient_id = $2
ORDER BY s.recorded_at DESC;`,
        },
      },
      {
        id: 'aba-clinical',
        x: 290,
        y: 80,
        badge: 'REALTIME',
        label: { pt: 'Sessão ABA & Portal Pais', en: 'ABA Session & Family Portal' },
        role: { pt: 'Socket.IO + R2 Presigned', en: 'Socket.IO + R2 Presigned' },
        adr: {
          title: {
            pt: 'Registro em 6 níveis de ajuda + upload direto para Cloudflare R2',
            en: '6-level prompting recorder + direct Cloudflare R2 uploads',
          },
          problem: {
            pt: 'Terapeutas registram tentativas no celular durante a sessão e enviam anexos pesados; passar binários pelo servidor Node.js degradava latência e memória na VPS.',
            en: 'Therapists log trials on mobile mid-session and upload heavy attachments; proxying binaries through Node.js degraded VPS latency and memory.',
          },
          decision: {
            pt: 'Registro estruturado de tentativas com critério de domínio (≥80% Independente), chat em tempo real via Socket.IO e URLs pré-assinadas no Cloudflare R2 para upload direto.',
            en: 'Structured trial tracking with mastery rules (≥80% Independent), real-time Socket.IO chat, and Cloudflare R2 presigned URLs for direct client-to-storage uploads.',
          },
          tradeoff: {
            pt: 'Requer validação de MIME/tamanho antes da assinatura e limpeza de órfãos, mas mantém o backend leve e responsivo em VPS única.',
            en: 'Requires pre-sign MIME/size validation and orphan cleanup, while keeping the backend lightweight and responsive on a single VPS.',
          },
          proof: {
            pt: 'Operação 24/7 desde 2025 com backups contínuos PITR via pgBackRest e monitoramento Netdata.',
            en: '24/7 production operation since 2025 with continuous pgBackRest PITR backups and Netdata monitoring.',
          },
        },
      },
      {
        id: 'aba-ada',
        x: 190,
        y: 225,
        badge: 'RAG',
        label: { pt: 'Assistente Ada (Markdown RAG)', en: 'Ada Assistant (Markdown RAG)' },
        role: { pt: '58 verbetes · Sem Vector DB', en: '58 articles · No Vector DB' },
        adr: {
          title: {
            pt: 'RAG estruturado em Markdown por palavra-chave, tela e perfil',
            en: 'Structured Markdown RAG scoped by keyword, screen, and role',
          },
          problem: {
            pt: 'Clínicas abriam tickets repetitivos sobre fluxos do sistema; embeddings vetoriais adicionavam custo, infraestrutura extra e retornavam trechos de telas irrelevantes para o perfil do usuário.',
            en: 'Clinics filed repetitive workflow questions; vector embeddings added infra cost and often retrieved chunks belonging to screens outside the user role.',
          },
          decision: {
            pt: 'Base curada de 58 verbetes Markdown (dentro de 546 arquivos .md) com recuperação determinística por palavra-chave, tela ativa e perfil, saída restrita à fonte e fast-path zero-LLM para FAQs.',
            en: 'Curated 58-article Markdown KB (within 546 .md docs) using deterministic keyword + active-screen + user-role retrieval, source-restricted output, and zero-LLM FAQ fast paths.',
          },
          tradeoff: {
            pt: 'Requer curadoria explícita da taxonomia de verbetes, em troca de latência previsível, custo mínimo, auditabilidade total e zero drift de embeddings.',
            en: 'Requires explicit KB curation in exchange for predictable latency, minimal cost, full auditability, and zero embedding drift.',
          },
          proof: {
            pt: 'Validada por bateria automatizada de 161 perguntas com LLM-as-a-Judge (adaEval.js) antes de alterações de prompt.',
            en: 'Verified by a 161-question automated LLM-as-a-Judge evaluation suite (adaEval.js) prior to prompt changes.',
          },
        },
      },
      {
        id: 'aba-guard',
        x: 390,
        y: 225,
        badge: 'OPS',
        label: { pt: 'Orquestrador + Investigador', en: 'Orchestrator + Investigator' },
        role: { pt: 'OpenAI + DeepSeek + Caps', en: 'OpenAI + DeepSeek + Caps' },
        adr: {
          title: {
            pt: 'Roteamento por intenção, teto de custo por clínica e agente read-only',
            en: 'Intent routing, per-clinic cost caps, and read-only investigator',
          },
          problem: {
            pt: 'Chamadas de LLM sem governança geram custo imprevisível e diagnósticos inventados quando usados em triagem técnica.',
            en: 'Ungoverned LLM calls create unpredictable bills and fabricated root causes during technical triage.',
          },
          decision: {
            pt: 'Orquestrador registra tokens/latência/custo com teto por clínica e auditoria LGPD; o agente investigador (platformDigest/guard) é estritamente read-only e só relata causa raiz com evidência confirmada.',
            en: 'Orchestrator logs tokens/latency/cost under per-clinic caps and LGPD audit trails; the investigator agent (platformDigest/guard) is strictly read-only and only reports evidence-backed root causes.',
          },
          tradeoff: {
            pt: 'Mais código de telemetria e políticas de recusa explícita, garantindo previsibilidade financeira e confiança técnica.',
            en: 'More telemetry and refusal plumbing up front, guaranteeing financial predictability and technical trustworthiness.',
          },
          proof: {
            pt: 'CI/CD via GitHub Actions + GHCR + Docker Compose com smoke test pós-deploy e rollback automático.',
            en: 'CI/CD via GitHub Actions + GHCR + Docker Compose with post-deploy smoke verification and automatic rollback.',
          },
        },
      },
    ],
    edges: [
      { id: 'e1', from: 'aba-tenant', to: 'aba-clinical', label: { pt: 'Escopo clinic_id', en: 'clinic_id scope' } },
      { id: 'e2', from: 'aba-tenant', to: 'aba-ada', label: { pt: 'Perfil + tela', en: 'Role + screen' } },
      { id: 'e3', from: 'aba-ada', to: 'aba-guard', label: { pt: 'Eval 161Q + caps', en: '161Q eval + caps' } },
      { id: 'e4', from: 'aba-clinical', to: 'aba-guard', label: { pt: 'Telemetria', en: 'Telemetry' } },
    ],
  },
  {
    id: 'luminipsi',
    accent: 'luminipsi',
    label: {
      pt: 'LuminiPsi Core Clínico & Ética',
      en: 'LuminiPsi Clinical Core & Ethics',
    },
    shortLabel: {
      pt: 'LuminiPsi Core',
      en: 'LuminiPsi Core',
    },
    summary: {
      pt: 'Monorepo TypeScript (~100k LOC, 85 models Prisma, 27 módulos API) desenhado para sigilo CFP/LGPD, exclusão de conflitos de agenda no PostgreSQL e fronteira ética explícita para IA.',
      en: 'TypeScript monorepo (~100k LOC, 85 Prisma models, 27 API modules) engineered for CFP/LGPD privacy, PostgreSQL exclusion-safe scheduling, and an explicit ethical boundary for AI.',
    },
    route: '/work/luminipsi',
    nodes: [
      {
        id: 'lumi-rbac',
        x: 90,
        y: 80,
        badge: 'AUTH',
        label: { pt: 'RBAC 8 Perfis + PIN 15 min', en: '8-Role RBAC + 15-min PIN' },
        role: { pt: 'CFP / LGPD Privacy', en: 'CFP / LGPD Privacy' },
        adr: {
          title: {
            pt: 'Segregação de privilégio + PIN secundário de 15 minutos',
            en: 'Role segregation + short-lived 15-minute secondary PIN',
          },
          problem: {
            pt: 'Recepção, financeiro e coordenação não podem enxergar anotações psicológicas restritas; além disso, sessões abertas em consultório compartilhado exigem segunda barreira rápida.',
            en: 'Reception, finance, and admins must never read restricted clinical notes; shared clinic workstations also need a fast secondary barrier.',
          },
          decision: {
            pt: 'RBAC granular com 8 perfis, PIN secundário com token de 15 minutos para prontuário restrito, e trilhas separadas de AuditLog clínico e SuperAdminLog.',
            en: '8-role granular RBAC, 15-minute secondary PIN token gating restricted clinical records, and separated clinical AuditLog vs. platform SuperAdminLog trails.',
          },
          tradeoff: {
            pt: 'Um passo extra ao abrir prontuário restrito, em troca de aderência real às exigências de sigilo do CFP e LGPD.',
            en: 'One extra prompt when opening restricted clinical notes in exchange for genuine CFP and LGPD confidentiality compliance.',
          },
          proof: {
            pt: 'Em uso clínico real por uma clínica com ~12 profissionais e 60+ pacientes, coberto por testes de integração em PostgreSQL real.',
            en: 'In daily live use by a clinic with ~12 professionals and 60+ patients, verified by real-PostgreSQL integration tests.',
          },
        },
      },
      {
        id: 'lumi-gist',
        x: 295,
        y: 80,
        badge: 'DB LOCK',
        label: { pt: 'Agenda com Exclusion Constraint', en: 'Exclusion-Safe Schedule' },
        role: { pt: 'PostgreSQL GIST', en: 'PostgreSQL GIST' },
        adr: {
          title: {
            pt: 'Impossibilitar double-booking diretamente no PostgreSQL',
            en: 'Prevent double-booking directly inside PostgreSQL',
          },
          problem: {
            pt: 'Validações apenas em aplicação (SELECT antes de INSERT) falham sob requisições concorrentes de recepção e psicólogos no mesmo horário.',
            en: 'Application-only checks (SELECT before INSERT) fail under concurrent booking requests from reception and clinicians for the same time slot.',
          },
          decision: {
            pt: 'Constraint EXCLUDE USING gist sobre (clinic_id, professional_id, tsrange(starts_at, ends_at)) rejeita sobreposições atomicamente com SQLSTATE 23P01.',
            en: 'EXCLUDE USING gist constraint on (clinic_id, professional_id, tsrange(starts_at, ends_at)) atomically rejects overlapping slots with SQLSTATE 23P01.',
          },
          tradeoff: {
            pt: 'Exige extensão btree_gist e tratamento explícito do código 23P01 na camada HTTP, mas garante integridade matemática sem locks distribuídos.',
            en: 'Requires btree_gist extension and explicit 23P01 error mapping in HTTP handlers, guaranteeing mathematical consistency without distributed locks.',
          },
          proof: {
            pt: 'Testável ao vivo no laboratório interativo de concorrência desta página e validado na suíte de integração.',
            en: 'Live-testable in the interactive concurrency proof lab on this site and verified in the integration test suite.',
          },
          codeSnippet: `ALTER TABLE appointments
ADD CONSTRAINT no_overlapping_appointments
EXCLUDE USING gist (
  clinic_id WITH =,
  professional_id WITH =,
  tsrange(starts_at, ends_at) WITH &&
) WHERE (status <> 'CANCELLED');`,
        },
      },
      {
        id: 'lumi-ethics',
        x: 190,
        y: 225,
        badge: 'ETHICS',
        label: { pt: 'Fronteira Ética de IA', en: 'Ethical AI Boundary' },
        role: { pt: 'Zero IA no Prontuário', en: 'Zero Clinical GenAI' },
        adr: {
          title: {
            pt: 'Remoção deliberada de IA generativa do conteúdo clínico',
            en: 'Deliberate removal of generative AI from clinical content',
          },
          problem: {
            pt: 'Um assistente clínico com IA já havia sido construído, mas enviar relatos psicológicos sensíveis para LLMs externos trazia risco ético (CFP) e de privacidade (LGPD).',
            en: 'A clinical AI assistant had already been built, but sending sensitive psychological narratives to external LLMs posed CFP ethical and LGPD privacy risks.',
          },
          decision: {
            pt: 'IA generativa foi removida de evoluções e risco clínico (agora 100% determinísticos e auditáveis). Mantivemos um gateway centralizado apenas para apoio não-clínico com máscara de PII, bloqueio de risco, teto diário, Zod e transcrição de voz via Whisper.',
            en: 'Generative AI was removed from evolutions and clinical risk (now 100% deterministic and auditable). A centralized gateway remains strictly for non-clinical tasks with PII masking, risk blocking, daily caps, Zod validation, and Whisper voice dictation.',
          },
          tradeoff: {
            pt: 'Abriu mão de um argumento de marketing chamativo ("IA que escreve prontuário") em favor de responsabilidade clínica e defensibilidade regulatória.',
            en: 'Gave up flashy "AI writes clinical notes" marketing in favor of clinical responsibility and regulatory defensibility.',
          },
          proof: {
            pt: 'Regras explícitas auditáveis + gateway testado contra prompts de risco clínico e vazamento de PII.',
            en: 'Auditable explicit rules + gateway tested against clinical risk prompts and PII leakage.',
          },
        },
      },
      {
        id: 'lumi-ci',
        x: 390,
        y: 225,
        badge: 'CI/CD',
        label: { pt: 'Pirâmide de ~1.500 Testes', en: '~1,500-Test Quality Gate' },
        role: { pt: 'Unit + DB + Playwright E2E', en: 'Unit + DB + Playwright E2E' },
        adr: {
          title: {
            pt: 'Deploy bloqueado por pirâmide completa e rollback automático',
            en: 'Full-pyramid CI gate with automated post-deploy rollback',
          },
          problem: {
            pt: 'Em software de saúde operado por um engenheiro solo, regressões silenciosas em permissões ou agenda comprometem o atendimento do dia.',
            en: 'In healthcare software operated solo, silent regressions in permissions or scheduling disrupt live patient care.',
          },
          decision: {
            pt: 'GitHub Actions exige lint, typecheck, testes unitários, testes de integração em PostgreSQL real (isolamento/RBAC/quotas) e Playwright E2E antes de publicar imagem imutável no GHCR com smoke test e rollback automático.',
            en: 'GitHub Actions blocks deploy until lint, typecheck, unit, real-PostgreSQL integration (isolation/RBAC/quotas), and Playwright E2E pass, then ships an immutable GHCR container with post-deploy smoke test and rollback.',
          },
          tradeoff: {
            pt: 'Pipelines de CI mais longos que projetos sem testes E2E, compensados por deploys previsíveis e baixa taxa de incidentes.',
            en: 'Longer CI runs than untested apps, paid back through predictable deploys and low incident rates.',
          },
          proof: {
            pt: '~100k LOC TypeScript, 27 módulos de API, 237 arquivos .md de documentação e ~1.500 testes no gate obrigatório.',
            en: '~100k LOC TypeScript, 27 API modules, 237 .md docs, and ~1,500 tests enforced in CI.',
          },
        },
      },
    ],
    edges: [
      { id: 'l1', from: 'lumi-rbac', to: 'lumi-gist', label: { pt: 'Escopo clínico', en: 'Clinic scope' } },
      { id: 'l2', from: 'lumi-rbac', to: 'lumi-ethics', label: { pt: 'PII mask + audit', en: 'PII mask + audit' } },
      { id: 'l3', from: 'lumi-gist', to: 'lumi-ci', label: { pt: 'Testes DB real', en: 'Real DB tests' } },
      { id: 'l4', from: 'lumi-ethics', to: 'lumi-ci', label: { pt: 'Gate obrigatório', en: 'Mandatory gate' } },
    ],
  },
  {
    id: 'billing',
    accent: 'systems',
    label: {
      pt: 'Cobrança Asaas × 2 + NFS-e',
      en: 'Asaas × 2 Billing + NFS-e',
    },
    shortLabel: {
      pt: 'Asaas × 2',
      en: 'Asaas × 2',
    },
    summary: {
      pt: 'Dois SaaS independentes operando sob uma única conta PJ Asaas após migração ao vivo do Stripe em jul/2026 — com isolamento de webhooks, idempotência 1× e emissão automática de NFS-e pós-pagamento.',
      en: 'Two independent SaaS platforms sharing one Brazilian PJ Asaas account after a live Jul/2026 Stripe migration — featuring webhook isolation, 1× idempotency, and automated post-payment NFS-e.',
    },
    route: '/systems/billing-and-ai#asaas-billing',
    nodes: [
      {
        id: 'bill-gateway',
        x: 90,
        y: 150,
        badge: 'PJ × 2',
        label: { pt: 'Conta PJ Asaas Única', en: 'Single PJ Asaas Account' },
        role: { pt: 'Pix · Boleto · Cartão', en: 'Pix · Boleto · Card' },
        adr: {
          title: {
            pt: 'Domínio calcula o preço; gateway apenas cobra',
            en: 'Application owns pricing; gateway only collects',
          },
          problem: {
            pt: 'ABAplay cobra por assento ativo com pro-rata, enquanto LuminiPsi cobra por plano, ciclo e add-ons — ambos sob o mesmo CNPJ.',
            en: 'ABAplay bills per active seat with proration while LuminiPsi bills by plan tier, cycle, and add-ons — both under one Brazilian CNPJ.',
          },
          decision: {
            pt: 'Toda regra de precificação, pro-rata e cota vive na camada de domínio de cada SaaS; o Asaas recebe o valor final calculado e cuida de Pix, boleto, cartão e inadimplência.',
            en: 'All pricing, proration, and quota math lives in each SaaS domain layer; Asaas receives the computed amount and handles Pix, boleto, card, and dunning.',
          },
          tradeoff: {
            pt: 'Cada produto mantém seu próprio ledger de assinatura, evitando acoplamento de regra de negócio ao gateway.',
            en: 'Each product maintains its own subscription ledger, preventing business-rule lock-in to the payment gateway.',
          },
          proof: {
            pt: 'Migração ao vivo de Stripe para Asaas concluída em jul/2026 com clínicas pagantes em produção.',
            en: 'Zero-downtime Stripe → Asaas migration completed in Jul/2026 with active paying clinics.',
          },
        },
      },
      {
        id: 'bill-noop',
        x: 245,
        y: 80,
        badge: '200 OK',
        label: { pt: 'Roteamento & 200 No-Op', en: 'Routing & 200 No-Op' },
        role: { pt: 'Tokens & Endpoints Isolados', en: 'Isolated Tokens & Endpoints' },
        adr: {
          title: {
            pt: 'Retornar HTTP 200 no-op para eventos do outro produto',
            en: 'Return HTTP 200 no-op for events belonging to the sibling product',
          },
          problem: {
            pt: 'Na mesma conta PJ, eventos de assinatura ou NFS-e de um produto podem alcançar o endpoint do outro; retornar 404/500 faz o Asaas pausar toda a fila de webhooks da conta.',
            en: 'Under one PJ account, payment or NFS-e events from one product can hit the other endpoint; returning 404/500 causes Asaas to pause the entire account webhook queue.',
          },
          decision: {
            pt: 'Cada produto valida seu próprio webhook token e busca por subscription_id (pagamentos) ou customer_id (NFS-e) no próprio banco. IDs desconhecidos retornam HTTP 200 (no-op seguro).',
            en: 'Each product verifies its own webhook token and resolves subscription_id (billing) or customer_id (NFS-e) locally. Unknown IDs return HTTP 200 (safe no-op).',
          },
          tradeoff: {
            pt: 'Exige log estruturado para diferenciar no-op legítimo de ID faltante, mas elimina o risco de paralisação cruzada.',
            en: 'Requires structured logging to distinguish benign no-ops from missing IDs, eliminating cross-product queue halts.',
          },
          proof: {
            pt: 'Zero cruzamento de dados entre ABAplay e LuminiPsi e zero pausas de fila por erro cruzado.',
            en: 'Zero cross-product data access between ABAplay and LuminiPsi and zero cross-error queue halts.',
          },
        },
      },
      {
        id: 'bill-idem',
        x: 245,
        y: 225,
        badge: '1× EXACT',
        label: { pt: 'Idempotência por event_id', en: 'event_id Idempotency' },
        role: { pt: 'At-Least-Once Safe', en: 'At-Least-Once Safe' },
        adr: {
          title: {
            pt: 'Persistir e deduplicar todo webhook por event_id',
            en: 'Persist and deduplicate every webhook by event_id',
          },
          problem: {
            pt: 'Webhooks têm entrega at-least-once; reenvios em rajada podem duplicar extensões de período, cobranças ou alertas.',
            en: 'Webhooks are delivered at-least-once; retried bursts can duplicate period extensions, ledger entries, or alerts.',
          },
          decision: {
            pt: 'Chave única em event_id dentro de transação PostgreSQL garante que cada transição de estado seja aplicada exatamente 1×.',
            en: 'Unique constraint on event_id inside a PostgreSQL transaction guarantees every state transition applies exactly 1×.',
          },
          tradeoff: {
            pt: 'Uma tabela adicional de auditoria de webhooks por produto, que também acelera depuração financeira.',
            en: 'One additional webhook ledger table per product, which also accelerates financial debugging.',
          },
          proof: {
            pt: 'Reentrega segura sob retries de rede sem corrupção de estado de assinatura.',
            en: 'Safe replay under network retries without subscription state corruption.',
          },
        },
      },
      {
        id: 'bill-nfse',
        x: 410,
        y: 150,
        badge: 'NFS-e',
        label: { pt: 'NFS-e Pós-Pagamento + Cron', en: 'Post-Payment NFS-e + Cron' },
        role: { pt: 'Resend Alerts · Zero Lockout', en: 'Resend Alerts · Zero Lockout' },
        adr: {
          title: {
            pt: 'Emitir nota fiscal só após pagamento confirmado sem travar a clínica',
            en: 'Emit fiscal invoices only after confirmed payment without locking out care',
          },
          problem: {
            pt: 'Emitir NFS-e na criação do boleto gera imposto sobre cobrança não paga; falhas fiscais nunca podem derrubar o acesso clínico.',
            en: 'Issuing NFS-e at boleto creation creates tax liability on unpaid bills; fiscal errors must never disrupt clinical access.',
          },
          decision: {
            pt: 'NFS-e é armada na assinatura mas emitida somente após pagamento confirmado, vinculando PDF/XML ao tenant. Jobs node-cron detectam chave expirada, fila pausada ou drift e alertam via Resend sem bloquear terapeutas.',
            en: 'NFS-e is armed at signup but emitted strictly after confirmed payment, attaching PDF/XML to the tenant. node-cron monitors detect expired keys, paused queues, or drift and alert via Resend without locking clinicians out.',
          },
          tradeoff: {
            pt: 'Exige reconciliação assíncrona de falhas fiscais, preservando 100% da continuidade clínica.',
            en: 'Requires async reconciliation for fiscal errors while preserving 100% clinical uptime.',
          },
          proof: {
            pt: 'Faturamento Pix/boleto/cartão e NFS-e automatizados em ambos os produtos com alertas proativos.',
            en: 'Automated Pix/boleto/card billing and NFS-e across both products with proactive health alerts.',
          },
        },
      },
    ],
    edges: [
      { id: 'b1', from: 'bill-gateway', to: 'bill-noop', label: { pt: 'Webhook', en: 'Webhook' } },
      { id: 'b2', from: 'bill-gateway', to: 'bill-idem', label: { pt: 'Retry safe', en: 'Retry safe' } },
      { id: 'b3', from: 'bill-noop', to: 'bill-nfse', label: { pt: 'Match local', en: 'Local match' } },
      { id: 'b4', from: 'bill-idem', to: 'bill-nfse', label: { pt: 'Pago → NFS-e', en: 'Paid → NFS-e' } },
    ],
  },
  {
    id: 'ai-mcp',
    accent: 'emerald',
    label: {
      pt: 'Agentes B2B & Servidor MCP (12 Tools)',
      en: 'B2B Agents & 12-Tool MCP Server',
    },
    shortLabel: {
      pt: 'Agentes & MCP',
      en: 'Agents & MCP',
    },
    summary: {
      pt: 'Duas gerações de aquisição B2B autônoma em Python/FastAPI/DuckDB: funil do ABAplay (gerou clientes pagantes, 234 testes) evoluído no Vendas LuminiPsi com servidor MCP próprio de 12 ferramentas e disjuntor de bounce.',
      en: 'Two generations of autonomous B2B acquisition in Python/FastAPI/DuckDB: ABAplay funnel (originated paying clinics, 234 tests) evolved in Vendas LuminiPsi with a custom 12-tool MCP server and bounce circuit breaker.',
    },
    route: '/systems/billing-and-ai#ai-agents-mcp',
    nodes: [
      {
        id: 'mcp-etl',
        x: 85,
        y: 150,
        badge: 'ETL',
        label: { pt: 'Dados Públicos + Ollama Local', en: 'Public Data + Local Ollama' },
        role: { pt: 'CNES · ANS · Receita · DuckDB', en: 'CNES · ANS · Receita · DuckDB' },
        adr: {
          title: {
            pt: 'Enriquecimento em DuckDB e classificação local a custo zero de API',
            en: 'DuckDB enrichment and zero-API-cost local Ollama classification',
          },
          problem: {
            pt: 'Classificar milhares de clínicas em APIs pagas de LLM inviabilizava o custo de aquisição de um SaaS bootstrapped.',
            en: 'Classifying thousands of clinics through paid cloud LLM APIs broke unit economics for a bootstrapped SaaS.',
          },
          decision: {
            pt: 'Pipeline em Python + DuckDB/Polars/SQLite WAL cruza bases públicas (CNES, ANS, Receita Federal, Google Maps), verifica entregabilidade e usa Ollama local com Pydantic para pontuação determinística 0–100.',
            en: 'Python + DuckDB/Polars/SQLite WAL pipeline joins public records (CNES, ANS, Receita Federal, Google Maps), verifies deliverability, and runs local Ollama + Pydantic for deterministic 0–100 scoring.',
          },
          tradeoff: {
            pt: 'Menor throughput que GPUs em nuvem, mas custo marginal de classificação igual a zero e privacidade total dos dados.',
            en: 'Lower throughput than cloud GPUs, offset by zero marginal classification cost and full local data control.',
          },
          proof: {
            pt: 'Gerou clientes pagantes reais no ABAplay e foi validado ponta a ponta no pipeline da LuminiPsi.',
            en: 'Originated real paying ABAplay customers and passed end-to-end validation in the LuminiPsi pipeline.',
          },
        },
      },
      {
        id: 'mcp-server',
        x: 245,
        y: 80,
        badge: 'MCP × 12',
        label: { pt: 'Servidor MCP Próprio', en: 'Custom MCP Server' },
        role: { pt: '12 Ferramentas Tipadas', en: '12 Typed Tools' },
        adr: {
          title: {
            pt: 'Model Context Protocol como fronteira de segurança dos agentes',
            en: 'Model Context Protocol as the agent security boundary',
          },
          problem: {
            pt: 'Dar acesso direto a SQL ou credenciais de envio para agentes multi-etapa aumenta drasticamente a superfície de erro.',
            en: 'Giving multi-step agents raw SQL access or outbound credentials dramatically widens the blast radius.',
          },
          decision: {
            pt: 'Servidor MCP próprio em Python expõe exatamente 12 ferramentas tipadas e auditáveis (pesquisa, leitura de lead, registro de classificação, fila controlada), isolando o banco dos prompts.',
            en: 'A custom Python MCP server exposes exactly 12 typed, audited tools (research, lead lookup, classification writes, controlled queuing), isolating the database from raw prompts.',
          },
          tradeoff: {
            pt: 'Exige manutenção explícita dos contratos de ferramenta, garantindo contratos testáveis e zero mutação fora do esquema.',
            en: 'Requires maintaining explicit tool contracts in return for testable boundaries and zero out-of-schema writes.',
          },
          proof: {
            pt: '4 agentes especializados (pesquisa, classificação, copy, triagem de resposta) operando exclusivamente via MCP.',
            en: '4 specialized agents (research, classification, copywriting, reply triage) operating strictly through MCP.',
          },
        },
      },
      {
        id: 'mcp-router',
        x: 245,
        y: 225,
        badge: 'AGENTS',
        label: { pt: 'Roteamento por Modelo', en: 'Tiered Model Routing' },
        role: { pt: 'Claude · DeepSeek · Handoff', en: 'Claude · DeepSeek · Handoff' },
        adr: {
          title: {
            pt: 'Modelos leves em turnos de rotina, modelos fortes em objeções',
            en: 'Lightweight models for routine turns, frontier models for objections',
          },
          problem: {
            pt: 'Usar o modelo mais caro em toda mensagem encarece a operação; usar modelos fracos em objeções derruba a qualidade da conversa.',
            en: 'Running frontier models on every turn inflates cost; running weak models on complex objections hurts conversation quality.',
          },
          decision: {
            pt: 'Cadência de 4–5 agentes especializados com roteamento baseado em regras (DeepSeek/Ollama em classificação e rotina; Anthropic Claude em objeções complexas) e handoff automático para humano quando há incerteza.',
            en: '4–5 specialized agent cadence using rule-based routing (DeepSeek/Ollama for routine turns; Anthropic Claude for complex objections) plus automatic human handoff on low confidence.',
          },
          tradeoff: {
            pt: 'Requer testes de contrato para cada transição de estado entre agentes.',
            en: 'Requires contract tests for each inter-agent state transition.',
          },
          proof: {
            pt: '234 testes automatizados (pytest) cobrindo roteamento, cadência WhatsApp Cloud API e regras de handoff no ABAplay.',
            en: '234 automated tests (pytest) covering routing, WhatsApp Cloud API cadence, and handoff rules in ABAplay.',
          },
        },
      },
      {
        id: 'mcp-breaker',
        x: 410,
        y: 150,
        badge: 'SAFETY',
        label: { pt: 'Disjuntor de Bounce & Janela', en: 'Bounce Circuit Breaker' },
        role: { pt: 'Verificador de Copy + Limites', en: 'Copy QA + Daily Caps' },
        adr: {
          title: {
            pt: 'Travas operacionais antes e durante cada disparo outbound',
            en: 'Operational safety rails before and during outbound execution',
          },
          problem: {
            pt: 'Automação de prospecção sem controle de reputação queima domínio, dispara fora de horário comercial ou envia texto fora do tom.',
            en: 'Unchecked outbound automation burns domain reputation, sends outside business hours, or ships off-tone copy.',
          },
          decision: {
            pt: 'Verificação automática de copy antes do envio, janelas rígidas de horário comercial, tetos diários de volume e circuit breaker que pausa campanhas automaticamente se a taxa de bounce subir.',
            en: 'Automated pre-send copy verification, strict business-hours sending windows, daily volume caps, and a circuit breaker that halts campaigns automatically if bounce rates spike.',
          },
          tradeoff: {
            pt: 'Menor velocidade bruta de disparo em troca de entregabilidade sustentável e zero spam.',
            en: 'Lower raw send velocity in exchange for sustainable deliverability and zero spam.',
          },
          proof: {
            pt: 'Pipeline validado ponta a ponta em dez/2026 com auditoria de cada etapa.',
            en: 'End-to-end validated pipeline in Dec/2026 with full per-stage auditability.',
          },
        },
      },
    ],
    edges: [
      { id: 'm1', from: 'mcp-etl', to: 'mcp-server', label: { pt: 'Score 0–100', en: '0–100 score' } },
      { id: 'm2', from: 'mcp-server', to: 'mcp-router', label: { pt: '12 tools', en: '12 tools' } },
      { id: 'm3', from: 'mcp-router', to: 'mcp-breaker', label: { pt: 'Copy QA', en: 'Copy QA' } },
      { id: 'm4', from: 'mcp-etl', to: 'mcp-router', label: { pt: 'Contexto lead', en: 'Lead context' } },
    ],
  },
];
