import { regional } from "@/content/regional";
import { getRegion } from "@/lib/get-region";
import type { Region } from "@/lib/region";
import { FinalCta } from "@/components/sections/final-cta";
import { Photo } from "@/components/ui/photo";
import { pageMetadata } from "@/lib/metadata";
import blocks from "@/public/images/blocks.jpg";

export const metadata = pageMetadata({
  title: "About",
  description:
    "FitWit is developed by Synapses Technology, with the mission of making intelligent fitness accessible to everyone.",
  path: "/about",
});

const beliefsFor = (region: Region): [string, string][] => [
  ["Accessibility", "A good tool should work on an ordinary phone, on an ordinary connection."],
  ["Personal improvement", "The measure is you, over time. Not a leaderboard of strangers."],
  regional[region].aboutValue,
  ["Global ambition", "Starting somewhere specific is how you build something for everyone."],
  [
    "Responsible intelligence",
    "AI should show its reasons, admit doubt and leave the choice to you.",
  ],
  ["Privacy", "A training record is personal. It should be treated that way by default."],
];

export default async function AboutPage() {
  const beliefs = beliefsFor(await getRegion());
  return (
    <>
      <section className="shell pt-20 pb-20 lg:pt-32 lg:pb-28">
        <h1 className="display text-[clamp(2.6rem,10vw,4.5rem)] lg:text-[clamp(4rem,6.5vw,6.5rem)]">
          Fitness that
          <br />
          meets you.
        </h1>
        <p className="lede mt-8">
          FitWit is developed by Synapses Technology, with the mission of making intelligent fitness
          accessible to everyone.
        </p>
      </section>
      <Photo
        src={blocks}
        alt="A sprinter set in the starting blocks, one hand on the track"
        priority
        sizes="100vw"
        position="40% 50%"
        className="aspect-[4/3] md:aspect-[21/9]"
      />
      <section className="section-y" aria-label="Mission and vision">
        <div className="shell space-y-24 lg:space-y-36">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 className="text-xl font-semibold tracking-tight text-fg-2 lg:col-span-3">
              Mission
            </h2>
            <p className="headline text-[clamp(1.75rem,3.8vw,3.5rem)] lg:col-span-9">
              To make intelligent fitness accessible to everyone, regardless of where they train,
              what they eat or where they begin.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 className="text-xl font-semibold tracking-tight text-fg-2 lg:col-span-3">Vision</h2>
            <p className="headline text-[clamp(1.75rem,3.8vw,3.5rem)] lg:col-span-9">
              A world where every individual has the tools, intelligence and confidence to take
              ownership of their fitness journey.
            </p>
          </div>
        </div>
      </section>
      <section className="section-y bg-surface" aria-labelledby="beliefs-title">
        <div className="shell">
          <h2 id="beliefs-title" className="headline">
            What we hold to.
          </h2>
          <dl className="mt-14 grid gap-x-16 md:grid-cols-2">
            {beliefs.map(([term, detail]) => (
              <div key={term} className="border-t border-line py-8">
                <dt className="headline-sm">{term}</dt>
                <dd className="mt-3 max-w-md text-fg-2">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="shell section-y" aria-labelledby="company-title">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="company-title" className="headline-sm lg:col-span-4">
            Who makes it
          </h2>
          <p className="lede lg:col-span-8">
            FitWit is a fitness technology product of Synapses Technology, a subsidiary of Synapses
            Group. It is in development for iOS and Android and has not been released.
          </p>
        </div>
      </section>
      <FinalCta location="about" />
    </>
  );
}
