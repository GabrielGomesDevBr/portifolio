export type Theme = 'dark' | 'light';
export type Locale = 'pt' | 'en';
export type FlagshipSlug = 'abaplay' | 'luminipsi';
export type DeepSystemId = 'asaas-billing' | 'ai-agents-mcp' | 'studio-video';
export type ResumeLensId = 'fullstack' | 'ai';
export type LabId = 'concurrency' | 'tenant' | 'rag' | 'session';
export type ArchitectureDomainId = 'abaplay' | 'luminipsi' | 'billing' | 'ai-mcp';

export interface Localized<T = string> {
  pt: T;
  en: T;
}

export interface SiteMeta {
  title: string;
  description: string;
  ogImage: string;
  canonicalUrl: string;
  siteName: string;
  authorName: string;
  role: string;
  location: string;
  workModel: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  resumePdfPath: string;
  profileImage: string;
}

export interface NavItem {
  id: string;
  label: string;
  to: string;
  exact?: boolean;
}

export interface NavContent {
  skipToContent: string;
  brandTagline: string;
  items: NavItem[];
  commandTrigger: string;
  commandShortcut: string;
  themeToLightLabel: string;
  themeToDarkLabel: string;
  localeToggleLabel: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  mobileFooterNote: string;
}

export interface HeroContent {
  status: string;
  eyebrow: string;
  headlineLines: string[];
  headline: string;
  subheadline: string;
  primaryCta: {
    label: string;
    to: string;
  };
  secondaryCta: {
    label: string;
    to: string;
  };
  commandHint: string;
  topology: {
    index: string;
    title: string;
    subtitle: string;
    liveBadge: string;
    hint: string;
    invariantLabel: string;
    stackLabel: string;
    inspectCta: string;
  };
}

export interface MetricItem {
  value: string;
  label: string;
  subtext: string;
  detail?: string;
}

export interface CaseScreenshot {
  src: string;
  title: string;
  alt: string;
  caption: string;
  orientation: 'desktop' | 'mobile';
  group: 'hero' | 'desktop' | 'mobile';
  urlLabel?: string;
}

export interface CaseMetric {
  value: string;
  label: string;
  kind: 'business' | 'engineering';
}

export interface CaseDecision {
  id: string;
  title: string;
  context: string;
  decision: string;
  tradeoff: string;
  proof: string;
}

export interface FlagshipCase {
  slug: FlagshipSlug;
  index: string;
  name: string;
  tagline: string;
  shortDescription: string;
  category: string;
  period: string;
  statusBadge: string;
  liveUrl: string;
  route: string;
  accentToken: 'abaplay' | 'luminipsi';
  role: string;
  heroMedia: CaseScreenshot;
  screenshots: CaseScreenshot[];
  highlights: string[];
  metrics: CaseMetric[];
  problem: {
    title: string;
    paragraphs: string[];
  };
  architecture: {
    title: string;
    summary: string;
    layers: {
      name: string;
      detail: string;
    }[];
  };
  decisions: CaseDecision[];
  stack: string[];
  labIds: LabId[];
  nextSlug: FlagshipSlug;
  labels: {
    overviewEyebrow: string;
    problemEyebrow: string;
    architectureEyebrow: string;
    decisionsEyebrow: string;
    galleryEyebrow: string;
    desktopGalleryLabel: string;
    mobileGalleryLabel: string;
    proofEyebrow: string;
    proofTitle: string;
    proofSubtitle: string;
    stackEyebrow: string;
    visitLiveCta: string;
    backToHomeCta: string;
    nextCaseLabel: string;
    systemsBridgeLabel: string;
    systemsBridgeCta: string;
    contextLabel: string;
    decisionLabel: string;
    tradeoffLabel: string;
    proofLabel: string;
  };
}

export interface DeepSystemStep {
  step: string;
  title: string;
  detail: string;
  badge?: string;
}

export interface DeepSystemDecision {
  title: string;
  decision: string;
  tradeoff: string;
}

export interface DeepSystemCase {
  id: DeepSystemId;
  index: string;
  name: string;
  tagline: string;
  category: string;
  period: string;
  role: string;
  statusBadge: string;
  problem: string;
  architectureSummary: string;
  pipelineSteps: DeepSystemStep[];
  decisions: DeepSystemDecision[];
  metrics: {
    value: string;
    label: string;
  }[];
  stack: string[];
  guardrailNote: string;
}

export interface SecondaryProject {
  id: string;
  name: string;
  period: string;
  level: string;
  description: string;
  highlight: string;
  stack: string[];
}

export interface StoryAct {
  id: string;
  index: string;
  period: string;
  title: string;
  subtitle: string;
  summary: string;
  proofPoint: string;
  tags: string[];
}

export interface StorySectionContent {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  spineQuote: string;
  acts: StoryAct[];
}

export interface CapabilityDomain {
  id: string;
  index: string;
  title: string;
  summary: string;
  groups: {
    label: string;
    items: string[];
  }[];
}

export interface CapabilitiesSectionContent {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  domains: CapabilityDomain[];
}

export interface MethodPillar {
  id: string;
  index: string;
  title: string;
  description: string;
  proof: string;
}

export interface MethodSectionContent {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  lead: string;
  pillars: MethodPillar[];
  guardrailsTitle: string;
  guardrails: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  organizationContext: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  status: string;
  note: string;
}

export interface CertificateEntry {
  title: string;
  provider: string;
  issued: string;
  category: string;
  url: string;
  note?: string;
}

export interface AboutContent {
  metaTitle: string;
  metaDescription: string;
  index: string;
  eyebrow: string;
  title: string;
  lead: string;
  portraitAlt: string;
  portraitCaption: string;
  narrativeParagraphs: string[];
  teamReadiness: {
    title: string;
    body: string;
    highlights: string[];
  };
  timelineTitle: string;
  timelineEyebrow: string;
  timeline: TimelineEntry[];
  educationTitle: string;
  educationEyebrow: string;
  education: EducationEntry[];
  certificatesTitle: string;
  certificatesEyebrow: string;
  certificatesNote: string;
  verifyLabel: string;
  certificates: CertificateEntry[];
  languagesTitle: string;
  languages: {
    name: string;
    level: string;
    note?: string;
  }[];
}

export interface ResumeLens {
  id: ResumeLensId;
  label: string;
  headline: string;
  summary: string;
  featuredSkills: {
    category: string;
    items: string[];
  }[];
  highlightedSystems: {
    name: string;
    period: string;
    role: string;
    impact: string;
    bullets: string[];
    stack: string[];
  }[];
}

export interface ResumeExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
}

export interface ResumeContent {
  metaTitle: string;
  metaDescription: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  downloadPdfLabel: string;
  printLabel: string;
  lensLabel: string;
  lenses: Record<ResumeLensId, ResumeLens>;
  experienceTitle: string;
  experience: ResumeExperienceItem[];
  systemsTitle: string;
  skillsTitle: string;
  educationTitle: string;
  certificationsTitle: string;
  languagesTitle: string;
  contactTitle: string;
  verificationFootnote: string;
}

export interface ConcurrencyLabContent {
  title: string;
  subtitle: string;
  productBadge: string;
  professionals: {
    id: string;
    name: string;
    specialty: string;
  }[];
  slots: string[];
  occupiedSlotLabel: string;
  openSlotLabel: string;
  selectedSlotLabel: string;
  simulateButton: string;
  simulatingLabel: string;
  resetButton: string;
  committedLabel: string;
  rejectedLabel: string;
  sqlTitle: string;
  sqlCode: string;
  statusIdle: string;
  statusComplete: string;
  explanation: string;
}

export interface TenantRecordItem {
  id: string;
  clinicId: 'clinic-a' | 'clinic-b' | 'clinic-c';
  clinicLabel: string;
  resource: 'sessions' | 'pei' | 'chat' | 'ada';
  title: string;
  meta: string;
}

export interface TenantLabContent {
  title: string;
  subtitle: string;
  productBadge: string;
  contextLabel: string;
  allTenantsLabel: string;
  allTenantsWarning: string;
  clinics: {
    id: 'clinic-a' | 'clinic-b' | 'clinic-c';
    name: string;
    jwtSub: string;
  }[];
  resources: {
    id: 'sessions' | 'pei' | 'chat' | 'ada';
    label: string;
  }[];
  searchPlaceholder: string;
  crossTenantProbeButton: string;
  crossTenantProbeTitle: string;
  crossTenantProbeResult: string;
  rowsLabel: string;
  isolatedBadge: string;
  leakedZeroLabel: string;
  explanation: string;
  records: TenantRecordItem[];
}

export interface RagScenario {
  id: string;
  product: 'ABAplay · Ada' | 'LuminiPsi · Policy';
  role: string;
  screen: string;
  prompt: string;
  verdict: 'grounded' | 'admit_unknown' | 'blocked_policy';
  verdictLabel: string;
  stages: {
    stage: string;
    status: 'pass' | 'warn' | 'block';
    detail: string;
  }[];
  sources: string[];
  response: string;
  ruleJustification: string;
}

export interface RagLabContent {
  title: string;
  subtitle: string;
  productBadge: string;
  noVectorBadge: string;
  evalBadge: string;
  promptLabel: string;
  pipelineTitle: string;
  responseTitle: string;
  sourcesTitle: string;
  ruleTitle: string;
  scenarios: RagScenario[];
}

export interface SessionPromptLevel {
  code: string;
  label: string;
  shortLabel: string;
  independent: boolean;
}

export interface SessionRecorderLabContent {
  title: string;
  subtitle: string;
  productBadge: string;
  programName: string;
  trialPrefix: string;
  resetButton: string;
  levels: SessionPromptLevel[];
  clinicianChartTitle: string;
  masteryThresholdLabel: string;
  masteryReachedLabel: string;
  masteryInProgressLabel: string;
  familySummaryTitle: string;
  familySummaryTemplates: {
    empty: string;
    mastered: string;
    progressing: string;
    supported: string;
  };
  reportLineTitle: string;
  emptyPromptHint: string;
}

export interface LabsContent {
  section: {
    index: string;
    eyebrow: string;
    title: string;
    description: string;
    tabs: {
      id: 'concurrency' | 'tenant' | 'rag';
      label: string;
      shortLabel: string;
      product: string;
    }[];
  };
  concurrency: ConcurrencyLabContent;
  tenant: TenantLabContent;
  rag: RagLabContent;
  session: SessionRecorderLabContent;
}

export interface HomeSectionsContent {
  flagship: {
    index: string;
    eyebrow: string;
    title: string;
    description: string;
    exploreCta: string;
    liveCta: string;
    systemsTeaserBadge: string;
    systemsTeaserTitle: string;
    systemsTeaserBody: string;
    systemsCta: string;
  };
  architecture: {
    index: string;
    eyebrow: string;
    title: string;
    description: string;
    problemLabel: string;
    decisionLabel: string;
    tradeoffLabel: string;
    proofLabel: string;
    selectNodeHint: string;
    inspectSystemCta: string;
  };
  secondaryProjects: {
    index: string;
    eyebrow: string;
    title: string;
    description: string;
  };
}

export interface SystemsPageContent {
  metaTitle: string;
  metaDescription: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  tocLabel: string;
  problemLabel: string;
  architectureLabel: string;
  pipelineLabel: string;
  decisionsLabel: string;
  tradeoffLabel: string;
  guardrailLabel: string;
  stackLabel: string;
  backToCasesLabel: string;
  secondarySectionIndex: string;
  secondarySectionTitle: string;
  secondarySectionSubtitle: string;
}

export interface CommandPaletteContent {
  placeholder: string;
  empty: string;
  dialogLabel: string;
  groups: {
    navigation: string;
    systems: string;
    labs: string;
    actions: string;
  };
  items: {
    home: string;
    abaplay: string;
    luminipsi: string;
    systems: string;
    asaasBilling: string;
    aiAgentsMcp: string;
    studioVideo: string;
    about: string;
    resume: string;
    labConcurrency: string;
    labTenant: string;
    labRag: string;
    toggleTheme: string;
    toggleLocale: string;
    copyEmail: string;
    downloadResume: string;
    toggleInspector: string;
    openGithub: string;
    openLinkedin: string;
  };
  copiedEmailToast: string;
  footerHints: {
    navigate: string;
    select: string;
    close: string;
  };
}

export interface ContactContent {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  availabilityNote: string;
  copyEmailLabel: string;
  copiedLabel: string;
  whatsappLabel: string;
  linkedinLabel: string;
  githubLabel: string;
  resumeLabel: string;
}

export interface FooterContent {
  verificationNote: string;
  copyright: string;
  telemetryToggleLabel: string;
  telemetryActiveLabel: string;
  backToTopLabel: string;
  linksHeading: string;
  connectHeading: string;
}

export interface NotFoundContent {
  code: string;
  title: string;
  description: string;
  homeCta: string;
  casesCta: string;
  commandHint: string;
}

export interface PortfolioContent {
  locale: Locale;
  meta: SiteMeta;
  nav: NavContent;
  hero: HeroContent;
  metrics: MetricItem[];
  homeSections: HomeSectionsContent;
  flagshipCases: FlagshipCase[];
  deepSystems: DeepSystemCase[];
  systemsPage: SystemsPageContent;
  secondaryProjects: SecondaryProject[];
  storyActs: StorySectionContent;
  capabilities: CapabilitiesSectionContent;
  method: MethodSectionContent;
  about: AboutContent;
  resume: ResumeContent;
  labs: LabsContent;
  commandPalette: CommandPaletteContent;
  contact: ContactContent;
  footer: FooterContent;
  notFound: NotFoundContent;
}

export interface AppContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggleLocale: () => void;
  content: PortfolioContent;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  inspectorOpen: boolean;
  setInspectorOpen: (open: boolean) => void;
}

/* Architecture Topology & Explorer Contracts */
export interface TopologyNode {
  id: 'abaplay' | 'luminipsi' | 'ada-rag' | 'asaas-nfse' | 'mcp-sales' | 'studio-video';
  x: number;
  y: number;
  accent: 'abaplay' | 'luminipsi' | 'systems' | 'emerald';
  label: string;
  subtitle: Localized<string>;
  stats: Localized<string[]>;
  stack: string[];
  invariant: Localized<string>;
  route: string;
  connections: TopologyNode['id'][];
}

export interface TopologyEdge {
  id: string;
  from: TopologyNode['id'];
  to: TopologyNode['id'];
  label: Localized<string>;
  animated?: boolean;
}

export interface ArchAdrRecord {
  title: Localized<string>;
  problem: Localized<string>;
  decision: Localized<string>;
  tradeoff: Localized<string>;
  proof: Localized<string>;
  codeSnippet?: string;
}

export interface ArchDomainNode {
  id: string;
  x: number;
  y: number;
  badge: string;
  label: Localized<string>;
  role: Localized<string>;
  adr: ArchAdrRecord;
}

export interface ArchDomainEdge {
  id: string;
  from: string;
  to: string;
  label?: Localized<string>;
}

export interface ArchitectureDomain {
  id: ArchitectureDomainId;
  accent: 'abaplay' | 'luminipsi' | 'systems' | 'emerald';
  label: Localized<string>;
  shortLabel: Localized<string>;
  summary: Localized<string>;
  route: string;
  nodes: ArchDomainNode[];
  edges: ArchDomainEdge[];
}
