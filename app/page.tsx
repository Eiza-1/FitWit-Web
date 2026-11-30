import { FaqSection } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { NutritionSection } from "@/components/sections/nutrition";
import { OfflineSection } from "@/components/sections/offline";
import { Philosophy } from "@/components/sections/philosophy";
import { Pillars } from "@/components/sections/pillars";
import { PlatformsSection } from "@/components/sections/platforms";
import { PrivacySection } from "@/components/sections/privacy";
import { ProgressSection } from "@/components/sections/progress";
import { ShowcaseSection } from "@/components/sections/showcase-section";
import { VisionSection } from "@/components/sections/vision";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Philosophy />
      <Pillars />
      <ShowcaseSection />
      <NutritionSection />
      <VisionSection />
      <ProgressSection />
      <OfflineSection />
      <PrivacySection />
      <PlatformsSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
