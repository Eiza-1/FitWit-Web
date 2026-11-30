import { WhereItStands } from "@/components/sections/capability-list";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { Photo } from "@/components/ui/photo";
import { StatusBadge } from "@/components/ui/status";
import { WaitlistLink } from "@/components/ui/waitlist-link";
import { capabilities, roadmap } from "@/content/capabilities";
import { pageMetadata } from "@/lib/metadata";
import group from "@/public/images/group-lift.jpg";
import studio from "@/public/images/studio.jpg";

export const metadata = pageMetadata({
  title: "Community",
  description:
    "Planned accountability, Buddy communication and challenges in FitWit, and how each kind of messaging differs.",
  path: "/community",
});

const channels = [
  {
    name: "Messages over HTTP",
    status: capabilities.buddyMessaging.status,
    use: "Sending a buddy a note or a completed session.",
    needs: "An internet connection. Messages arrive when the app next checks for them.",
  },
  {
    name: "Live messages over WebSockets",
    status: capabilities.realtimeMessaging.status,
    use: "A later step, for conversation that updates as you train.",
    needs: "A steady internet connection at both ends.",
  },
  {
    name: "Nearby over Bluetooth",
    status: capabilities.bluetooth.status,
    use: "A separate experiment in communicating with someone in the same room.",
    needs: "Two devices close together. It is not a substitute for remote messaging.",
  },
];

const ideas = [
  ["Buddies", "One or two people who know whether you trained. Small on purpose."],
  ["Challenges", "A shared goal with a clear start and end, for a pair or a group."],
  ["Accountability", "A nudge you agreed to, from someone you picked."],
];

export default function CommunityPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Stronger
            <br />
            with company.
          </>
        }
        lede="The people who keep you going are usually the ones you already know. Community in FitWit is planned around them."
        image={studio}
        alt="An athlete raising a phone during a bright studio session"
        position="40% 50%"
      >
        <WaitlistLink location="community">Get Early Access</WaitlistLink>
      </PageHero>

      <section className="section-y" aria-labelledby="ideas-title">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <h2 id="ideas-title" className="headline lg:col-span-5">
            Close ties, not big numbers.
          </h2>
          <dl className="lg:col-span-7">
            {ideas.map(([term, detail]) => (
              <div
                key={term}
                className="grid gap-2 border-t border-line py-8 last:border-b sm:grid-cols-[17.5rem_1fr] sm:items-baseline"
              >
                <dt className="headline-sm">{term}</dt>
                <dd className="text-lg text-fg-2">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Photo
        src={group}
        alt="Three people lifting barbells together in a dark studio"
        sizes="100vw"
        className="aspect-[4/3] md:aspect-[21/9]"
        drift
      />

      <section className="section-y" aria-labelledby="channels-title">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="channels-title" className="headline lg:col-span-7">
              Three kinds of contact.
            </h2>
            <p className="lede self-end lg:col-span-5">
              They work differently and depend on different things, so we keep them apart.
            </p>
          </div>
          <div className="mt-14 divide-y divide-line border-y border-line lg:mt-20">
            {channels.map((channel) => (
              <div key={channel.name} className="grid gap-x-12 gap-y-5 py-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h3 className="headline-sm">{channel.name}</h3>
                  <StatusBadge status={channel.status} className="mt-4 text-fg-2" />
                </div>
                <div className="lg:col-span-4">
                  <p className="font-semibold">For</p>
                  <p className="mt-1 text-fg-2">{channel.use}</p>
                </div>
                <div className="lg:col-span-4">
                  <p className="font-semibold">Depends on</p>
                  <p className="mt-1 text-fg-2">{channel.needs}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhereItStands items={roadmap[4].items} />
      <FinalCta location="community" />
    </>
  );
}
