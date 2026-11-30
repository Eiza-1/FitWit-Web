import { SetLogger } from "@/components/product/set-logger";
import { WhereItStands } from "@/components/sections/capability-list";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { Photo } from "@/components/ui/photo";
import { WaitlistLink } from "@/components/ui/waitlist-link";
import { roadmap } from "@/content/capabilities";
import { pageMetadata } from "@/lib/metadata";
import back from "@/public/images/barbell-back.jpg";
import floor from "@/public/images/barbell-floor.jpg";

export const metadata = pageMetadata({
  title: "Train",
  description:
    "Workout logging, exercise discovery, custom routines, progressive overload and training history, in development for FitWit.",
  path: "/train",
});

const overload = [
  { week: "Week 1", load: 60, height: 52 },
  { week: "Week 2", load: 60, height: 52 },
  { week: "Week 3", load: 62.5, height: 64 },
  { week: "Week 4", load: 62.5, height: 64 },
  { week: "Week 5", load: 65, height: 78 },
  { week: "Week 6", load: 67.5, height: 94 },
];

export default function TrainPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Make every
            <br />
            rep count.
          </>
        }
        lede="A training log should be quicker than the rest between sets. That is the standard FitWit is being built to."
        image={floor}
        alt="Hands gripping a loaded barbell on a gym floor"
        position="40% 50%"
      >
        <WaitlistLink location="train">Get Early Access</WaitlistLink>
      </PageHero>

      <section className="section-y bg-surface" aria-labelledby="log-title">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 id="log-title" className="headline-sm">
              Log it in two taps.
            </h2>
            <p className="lede mt-5">
              Last session&apos;s numbers are already there. Change what changed, mark it done, put
              the phone down.
            </p>
          </div>
          <div className="lg:col-span-8">
            <SetLogger />
          </div>
        </div>
      </section>

      <section className="section-y" aria-labelledby="overload-title">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="overload-title" className="headline lg:col-span-7">
              A little more than last time.
            </h2>
            <p className="lede self-end lg:col-span-5">
              Progressive overload means asking slightly more of your body over time. FitWit is
              designed to show what you did before you decide what to do next.
            </p>
          </div>
          <div
            role="img"
            aria-label="Illustrative chart: working weight rising from 60 to 67.5 kilograms over six weeks"
            className="mt-16"
          >
            <div aria-hidden="true" className="flex h-72 items-end gap-2 sm:gap-4">
              {overload.map((step, index) => (
                <div
                  key={step.week}
                  style={{ height: `${step.height}%` }}
                  className={`flex flex-1 flex-col justify-between p-2 sm:p-4 ${index === overload.length - 1 ? "bg-fg text-ink" : "bg-raised"}`}
                >
                  <span className="text-sm font-semibold sm:text-xl">{step.load}</span>
                  <span className="hidden text-sm sm:block">{step.week}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 text-sm text-fg-2">
            Illustrative working weight in kilograms over six weeks. Not a predicted result.
          </p>
        </div>
      </section>

      <section
        className="border-t border-line lg:grid lg:grid-cols-2"
        aria-label="Library, routines and history"
      >
        <Photo
          src={back}
          alt="An athlete seen from behind with a barbell across their shoulders"
          sizes="(min-width: 64rem) 50vw, 100vw"
          position="65% 50%"
          className="aspect-[4/3] lg:aspect-auto"
        />
        <div className="space-y-14 px-[clamp(1.25rem,4.5vw,4rem)] py-20 lg:py-32 lg:pl-20">
          <div>
            <h2 className="headline-sm">Find the movement</h2>
            <p className="mt-4 max-w-md text-fg-2">
              Search by muscle, by equipment or by what the gym has free. Exercise discovery is
              meant for the hotel room and the home corner as much as the weights floor.
            </p>
          </div>
          <div>
            <h2 className="headline-sm">Build it once</h2>
            <p className="mt-4 max-w-md text-fg-2">
              Put your exercises in order, set your targets and reuse the routine. Swap something
              out without losing what came before.
            </p>
          </div>
          <div>
            <h2 className="headline-sm">Look back properly</h2>
            <p className="mt-4 max-w-md text-fg-2">
              Every session stays readable: what you planned, what you did, and how it compares with
              the same day last month.
            </p>
          </div>
        </div>
      </section>

      <WhereItStands items={roadmap[0].items} />
      <FinalCta location="train" />
    </>
  );
}
