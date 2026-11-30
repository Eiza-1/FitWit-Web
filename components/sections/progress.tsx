import {
  ConsistencyGrid,
  Measurements,
  ProteinChart,
  RecordChart,
  SampleTag,
  Streak,
  VolumeChart,
} from "@/components/product/charts";
import { StatusBadge } from "@/components/ui/status";

function Cell({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col bg-ink p-6 sm:p-8 ${className}`}>
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <h3 className="font-semibold">{title}</h3>
        <SampleTag />
      </div>
      <div className="mt-auto">{children}</div>
    </div>
  );
}

export function ProgressSection() {
  return (
    <section className="section-y border-t border-line" aria-labelledby="progress-title">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="progress-title" className="headline lg:col-span-7">
            Become your own benchmark.
          </h2>
          <div className="self-end lg:col-span-5">
            <p className="lede">
              The only comparison that counts is with the last version of you. FitWit is being built
              to make that comparison easy to read.
            </p>
            <StatusBadge status="in-development" className="mt-5 text-fg-2" />
          </div>
        </div>
        <div className="mt-14 grid gap-px border border-line bg-line lg:mt-20 lg:grid-cols-12">
          <Cell title="Training volume" className="lg:col-span-8">
            <VolumeChart />
          </Cell>
          <Cell title="Squat record" className="lg:col-span-4">
            <RecordChart />
          </Cell>
          <Cell title="Workout consistency" className="lg:col-span-5">
            <ConsistencyGrid />
          </Cell>
          <Cell title="Protein, this week" className="lg:col-span-4">
            <ProteinChart />
          </Cell>
          <Cell title="Streak" className="lg:col-span-3">
            <Streak />
          </Cell>
          <Cell title="Body measurements" className="lg:col-span-12">
            <Measurements />
          </Cell>
        </div>
      </div>
    </section>
  );
}
