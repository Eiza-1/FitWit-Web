import { ConsistencyGrid, RecordChart, SampleTag, VolumeChart } from "@/components/product/charts";
import { WhereItStands } from "@/components/sections/capability-list";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { WaitlistLink } from "@/components/ui/waitlist-link";
import { roadmap } from "@/content/capabilities";
import { pageMetadata } from "@/lib/metadata";
import pullUp from "@/public/images/pull-up.jpg";

export const metadata = pageMetadata({
  title: "Progress",
  description:
    "Performance analytics, consistency, personal records and long-term improvement, in development for FitWit.",
  path: "/progress",
});

const questions = [
  {
    q: "Am I showing up?",
    a: "Consistency comes first because everything else depends on it. Weeks are easier to judge than days, so that is how it is drawn.",
    chart: <ConsistencyGrid />,
  },
  {
    q: "Am I doing more?",
    a: "Volume is sets times reps times load. Seen across weeks, it separates a hard session from a rising trend.",
    chart: <VolumeChart />,
  },
  {
    q: "Am I getting stronger?",
    a: "Records are steps, not slopes. Each one stays on the line with the date you earned it.",
    chart: <RecordChart />,
  },
];

export default function ProgressPage() {
  return (
    <>
      <PageHero
        title={
          <>
            You versus
            <br />
            last month.
          </>
        }
        lede="Progress is slow and easy to miss. FitWit is being built to notice it with you."
        image={pullUp}
        alt="Seen from behind, an athlete pulls up to a bar"
        position="50% 15%"
      >
        <WaitlistLink location="progress">Get Early Access</WaitlistLink>
      </PageHero>

      <section className="section-y" aria-labelledby="questions-title">
        <div className="shell">
          <h2 id="questions-title" className="headline max-w-4xl">
            Three questions worth answering.
          </h2>
          <div className="mt-16">
            {questions.map((item) => (
              <div
                key={item.q}
                className="grid gap-10 border-t border-line py-14 lg:grid-cols-12 lg:gap-16 lg:py-20"
              >
                <div className="lg:col-span-5">
                  <h3 className="headline-sm">{item.q}</h3>
                  <p className="mt-4 max-w-md text-fg-2">{item.a}</p>
                </div>
                <div className="lg:col-span-7">
                  <div className="mb-8 text-right">
                    <SampleTag />
                  </div>
                  {item.chart}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface section-y" aria-labelledby="long-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <h2 id="long-title" className="headline lg:col-span-6">
            Built for years, not streaks.
          </h2>
          <div className="space-y-6 lg:col-span-6">
            <p className="lede">
              Streaks and milestones are planned, and they should encourage rather than punish. A
              week off is part of a training life. Your history does not reset because you rested.
            </p>
            <p className="lede">
              Connections to wearables and health platforms are also planned, so activity you
              already record can sit next to what you log here. No device has been confirmed.
            </p>
          </div>
        </div>
      </section>

      <WhereItStands items={roadmap[3].items} />
      <FinalCta location="progress" />
    </>
  );
}
