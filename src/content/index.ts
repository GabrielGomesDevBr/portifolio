import { enContent } from './en';
import { ptContent } from './pt';
import type { FlagshipCase, FlagshipSlug, Locale, PortfolioContent } from '@/types/portfolio';

export { ptContent } from './pt';
export { enContent } from './en';
export { HERO_TOPOLOGY, ARCHITECTURE_DOMAINS } from './architecture';

export const PORTFOLIO_CONTENT: Record<Locale, PortfolioContent> = {
  pt: ptContent,
  en: enContent,
};

export function getPortfolioContent(locale: Locale): PortfolioContent {
  return PORTFOLIO_CONTENT[locale];
}

export function getFlagshipCase(locale: Locale, slug: string): FlagshipCase | undefined {
  return PORTFOLIO_CONTENT[locale].flagshipCases.find((item) => item.slug === (slug as FlagshipSlug));
}
