import { Phone } from "@/components/product/phone";
import { DashboardScreen, ProgressScreen } from "@/components/product/screens";
import { WaitlistLink } from "@/components/ui/waitlist-link";

export function PlatformsSection() {
  return (
    <section className="section-y border-t border-line" aria-labelledby="platforms-title">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="platforms-title" className="headline max-w-3xl">
            Built for wherever you train.
          </h2>
          <WaitlistLink location="platforms" />
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-20">
          <Platform name="iOS">
            <Phone label="dashboard on iOS">
              <DashboardScreen />
            </Phone>
          </Platform>
          <Platform name="Android">
            <Phone label="progress on Android" camera="dot" className="rounded-[2.2rem]">
              <ProgressScreen />
            </Phone>
          </Platform>
        </div>
        <p className="mt-6 text-sm text-fg-2">
          Concept previews. There are no App Store or Google Play listings yet.
        </p>
      </div>
    </section>
  );
}

function Platform({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="flex h-[34rem] flex-col items-center overflow-hidden bg-surface pt-12">
      <h3 className="text-center">
        <span className="block text-fg-2">Coming to</span>
        <span className="headline block">{name}</span>
      </h3>
      <div className="mt-12">{children}</div>
    </div>
  );
}
