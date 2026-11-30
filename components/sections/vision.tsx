import { PosePhoto, PoseReadout } from "@/components/product/pose-photo";
import { StatusBadge } from "@/components/ui/status";

export function VisionSection() {
  return (
    <section className="section-y border-t border-line" aria-labelledby="vision-title">
      <div className="shell grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <PosePhoto />
        </div>
        <div className="lg:col-span-5">
          <StatusBadge status="planned" className="text-fg-2" />
          <h2 id="vision-title" className="headline mt-5">
            Every movement matters.
          </h2>
          <p className="lede mt-7">
            FitWit Vision is a planned capability: your phone&apos;s camera follows key points on
            your body, reads joint angles and counts repetitions as you move.
          </p>
          <div className="mt-10">
            <PoseReadout />
          </div>
          <p className="mt-6 text-sm text-fg-2">
            Concept. Landmarks were placed by hand on a photograph; the angles are calculated from
            those points. The rep count and feedback are examples. The intended design processes
            video on your device where practical. It is not a medical tool and will not catch every
            error.
          </p>
        </div>
      </div>
    </section>
  );
}
