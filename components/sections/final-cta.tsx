import Image from "next/image";
import { WaitlistLink } from "@/components/ui/waitlist-link";
import deadlift from "@/public/images/deadlift-dark.jpg";

export function FinalCta({ location = "closing" }: { location?: string }) {
  return (
    <section className="relative isolate overflow-hidden border-t border-line bg-ink">
      <div className="absolute inset-0 -z-10 lg:left-1/3">
        <Image
          src={deadlift}
          alt=""
          fill
          sizes="(min-width: 64rem) 70vw, 180vw"
          className="object-cover object-[56%_40%] opacity-55 lg:opacity-100"
        />
      </div>
      <div className="absolute inset-y-0 left-1/3 -z-10 hidden w-1/4 bg-linear-to-r from-ink to-transparent lg:block" />
      <div className="shell flex min-h-[38rem] flex-col items-start justify-end py-20 lg:min-h-[46rem] lg:justify-center">
        <h2 className="display text-[clamp(1.75rem,9.4vw,4.5rem)] lg:text-[clamp(4rem,6vw,6rem)]">
          Your next rep
          <br />
          starts here.
        </h2>
        <p className="lede mt-7 max-w-md text-fg">
          Be among the first to experience a smarter approach to fitness.
        </p>
        <WaitlistLink location={location} className="mt-9" />
      </div>
    </section>
  );
}
