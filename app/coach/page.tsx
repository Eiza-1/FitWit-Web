import { ConceptNote, Phone } from "@/components/product/phone";
import { RepScrubber } from "@/components/product/rep-scrubber";
import { CoachScreen } from "@/components/product/screens";
import { WhereItStands } from "@/components/sections/capability-list";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { WaitlistLink } from "@/components/ui/waitlist-link";
import { roadmap } from "@/content/capabilities";
import { pageMetadata } from "@/lib/metadata";
import focus from "@/public/images/focus.jpg";

export const metadata = pageMetadata({
  title: "AI Coach",
  description:
    "The planned FitWit coach: personalised guidance, exercise form analysis, and a clear statement of what it will not do.",
  path: "/coach",
});

const should = [
  "Adjust a session to the time you have",
  "Explain why it suggested something",
  "Notice what you have been skipping",
  "Say when it does not have enough to go on",
];
const shouldNot = [
  "Diagnose pain or injury",
  "Promise to prevent injury",
  "Replace a doctor, dietitian or qualified trainer",
  "Judge every fault in a movement",
];

export default function CoachPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Guidance
            <br />
            with reasons.
          </>
        }
        lede="A planned coach that reads what you log, tells you what it noticed and shows you why."
        image={focus}
        alt="An athlete concentrating under a barbell"
        position="45% 28%"
      >
        <WaitlistLink location="coach">Get Early Access</WaitlistLink>
      </PageHero>

      <section className="section-y bg-surface" aria-labelledby="talk-title">
        <div className="shell grid items-center gap-16 lg:grid-cols-[auto_1fr] lg:gap-28">
          <div className="flex flex-col items-center gap-6">
            <Phone label="a conversation with the coach">
              <CoachScreen />
            </Phone>
            <ConceptNote className="max-w-[18rem] text-center" />
          </div>
          <div>
            <h2 id="talk-title" className="headline">
              Ask it on a bad day.
            </h2>
            <p className="lede mt-7">
              Plans are easy when everything goes right. The intended coach is for the short lunch
              break, the missed week and the gym with no squat rack. It starts from your log and
              works with what you have.
            </p>
            <p className="lede mt-5">
              You choose what it can draw on. Cloud-based guidance will need a connection.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y" aria-labelledby="form-title">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="form-title" className="headline lg:col-span-6">
              A rep has a shape.
            </h2>
            <p className="lede self-end lg:col-span-6">
              Form analysis is planned around joint angles. A squat counts when the knee closes far
              enough and opens again. Move the figure to see the idea.
            </p>
          </div>
          <div className="mt-14 lg:mt-20">
            <RepScrubber />
          </div>
          <p className="mt-6 max-w-3xl text-sm text-fg-2">
            Concept. This drawing uses simple geometry and fixed thresholds in your browser. No
            camera or AI is involved, and the thresholds are not exercise advice.
          </p>
        </div>
      </section>

      <section className="border-t border-line" aria-label="Scope and limits of coaching">
        <div className="lg:grid lg:grid-cols-2">
          <div className="bg-fg px-[clamp(1.25rem,4.5vw,4rem)] py-20 text-ink lg:py-28">
            <h2 className="headline-sm">What it should do</h2>
            <ul className="mt-8 divide-y divide-[#d0d0d0] border-y border-[#d0d0d0]">
              {should.map((item) => (
                <li key={item} className="py-4 text-lg">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-surface px-[clamp(1.25rem,4.5vw,4rem)] py-20 lg:py-28">
            <h2 className="headline-sm">What it will not do</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {shouldNot.map((item) => (
                <li key={item} className="py-4 text-lg">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <WhereItStands items={roadmap[2].items} />
      <FinalCta location="coach" />
    </>
  );
}
