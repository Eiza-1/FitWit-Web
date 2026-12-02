import Image from "next/image";
import { HeroVideo } from "@/components/sections/hero-video";
import { ButtonLink } from "@/components/ui/button";
import { WaitlistLink } from "@/components/ui/waitlist-link";
import type { Region } from "@/lib/region";
import deadlift from "@/public/images/hero-global.jpg";
import pullUp from "@/public/images/pull-up.jpg";

// Files in public/ are not prefixed by Next, so the GitHub Pages copy passes its base path.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Hero({ region }: { region: Region }) {
  return (
    <section className="relative isolate flex min-h-[max(40rem,calc(100svh-4rem))] flex-col justify-end overflow-hidden nav:min-h-[max(42rem,calc(100svh-4.5rem))]">
      {region === "global" ? (
        <HeroVideo
          poster={deadlift}
          alt="An athlete deadlifting a loaded barbell in a dim gym"
          sources={{ webm: `${basePath}/videos/hero.webm`, mp4: `${basePath}/videos/hero.mp4` }}
          className="slant-left absolute inset-0 -z-10 overflow-hidden bg-surface lg:left-[46%]"
          mediaClassName="origin-top object-cover object-[35%_50%]"
        />
      ) : (
        <div className="slant-left absolute inset-0 -z-10 overflow-hidden bg-surface lg:left-[46%]">
          <Image
            src={pullUp}
            alt="Seen from behind, an athlete pulls up to a bar in a dark gym"
            fill
            preload
            fetchPriority="high"
            quality={60}
            sizes="(min-width: 64rem) 56vw, 100vw"
            className="hero-photo origin-top object-cover object-[50%_8%] lg:object-[50%_12%]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink from-30% via-ink/80 via-58% to-transparent to-85% lg:hidden" />
        </div>
      )}
      <div className="shell flex flex-1 flex-col justify-end pt-24 pb-10 lg:justify-center lg:pt-12 lg:pb-12">
        <p className="label text-fg lg:text-fg-2">The next generation of fitness</p>
        <h1 className="display mt-5 text-[clamp(2.4rem,11.4vw,4.5rem)] lg:text-[clamp(4rem,6.5vw,6.5rem)]">
          Train smarter.
          <br />
          Live stronger.
        </h1>
        <p className="lede mt-7 max-w-[30rem] text-fg lg:mt-9">
          Your training. Your nutrition. Your progress. One intelligent fitness experience.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-10">
          <WaitlistLink location="hero">Get Early Access</WaitlistLink>
          <ButtonLink href="/#philosophy" variant="secondary">
            Explore FitWit
          </ButtonLink>
        </div>
        <p className="mt-8 text-[0.9375rem] text-fg-2 lg:mt-14">
          A mobile app in development. <span className="text-fg">Coming to iOS and Android.</span>
        </p>
      </div>
    </section>
  );
}
