import { getRegion } from "@/lib/get-region";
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

export default async function HomePage() {
  const region = await getRegion();
  return (
    <>
      <Hero region={region} />
      <Philosophy />
      <Pillars region={region} />
      <ShowcaseSection region={region} />
      <NutritionSection region={region} />
      <VisionSection />
      <ProgressSection />
      <OfflineSection />
      <PrivacySection />
      <PlatformsSection />
      <FaqSection region={region} />
      <FinalCta />
    </>
  );
}
