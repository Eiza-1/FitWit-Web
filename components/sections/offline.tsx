import { StatusBadge } from "@/components/ui/status";

const local = [
  "Logging sets, reps and load",
  "Opening your saved routines",
  "Reading your training history",
  "Recording a meal by hand",
];
const online = [
  "Syncing across devices",
  "Cloud AI, including coaching",
  "Messaging people remotely",
  "Creating or recovering an account",
];

export function OfflineSection() {
  return (
    <section className="section-y border-t border-line" aria-labelledby="offline-title">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="offline-title" className="headline lg:col-span-8">
            Your progress doesn&apos;t need a signal.
          </h2>
          <div className="self-end lg:col-span-4">
            <p className="lede">
              Basements, back roads, bad networks. FitWit is being designed to record first and sync
              when it can.
            </p>
            <StatusBadge status="in-development" className="mt-5 text-fg-2" />
          </div>
        </div>
        <div className="mt-14 grid lg:mt-20 lg:grid-cols-2">
          <OfflineList
            title="Intended to work offline"
            items={local}
            className="bg-fg text-ink"
            rule="divide-[#d0d0d0] border-[#d0d0d0]"
          />
          <OfflineList
            title="Will need a connection"
            items={online}
            className="bg-surface"
            rule="divide-line border-line"
          />
        </div>
      </div>
    </section>
  );
}

function OfflineList({
  title,
  items,
  className,
  rule,
}: {
  title: string;
  items: string[];
  className: string;
  rule: string;
}) {
  return (
    <div className={`p-6 sm:p-10 lg:p-14 ${className}`}>
      <h3 className="headline-sm">{title}</h3>
      <ul className={`mt-8 divide-y border-t ${rule}`}>
        {items.map((item) => (
          <li key={item} className="py-4 text-lg">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
