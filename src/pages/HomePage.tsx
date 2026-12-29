import { useApp } from '@/context/AppContext';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ArchitectureExplorerSection } from '@/sections/home/ArchitectureExplorerSection';
import { CapabilitiesSection } from '@/sections/home/CapabilitiesSection';
import { ContactCtaSection } from '@/sections/home/ContactCtaSection';
import { FlagshipWorkSection } from '@/sections/home/FlagshipWorkSection';
import { HeroSection } from '@/sections/home/HeroSection';
import { MetricsBar } from '@/sections/home/MetricsBar';
import { ProofLabSection } from '@/sections/home/ProofLabSection';
import { StoryTimelineSection } from '@/sections/home/StoryTimelineSection';

export default function HomePage() {
  const { content } = useApp();

  usePageMeta(content.meta.title, content.meta.description, content.meta.ogImage);

  return (
    <div className="flex flex-col">
      <HeroSection />
      <MetricsBar />
      <FlagshipWorkSection />
      <ProofLabSection />
      <StoryTimelineSection />
      <ArchitectureExplorerSection />
      <CapabilitiesSection />
      <ContactCtaSection />
    </div>
  );
}
