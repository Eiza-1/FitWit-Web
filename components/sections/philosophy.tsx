import { Mark } from "@/components/ui/logo";

const separate = [
  "A log for your lifts",
  "A counter for your meals",
  "A trainer in your messages",
  "A spreadsheet of personal bests",
  "A group chat for accountability",
];

export function Philosophy() {
  return (
    <section id="philosophy" className="section-y border-t border-line">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="headline text-[clamp(1.6rem,8vw,4.75rem)] lg:col-span-8 lg:text-[clamp(3rem,4.9vw,4.75rem)]">
            Everything you need.
            <br />
            Nothing you don&apos;t.
          </h2>
          <p className="lede self-end lg:col-span-4">
            Fitness shouldn&apos;t mean switching between multiple apps, guessing what to eat or
            losing track of your progress. FitWit brings the essentials together.
          </p>
        </div>
        <div className="mt-16 items-center lg:mt-28 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(8rem,1.1fr)_auto]">
          <ul className="divide-y divide-line border-y border-line lg:divide-y-0 lg:border-0">
            {separate.map((item) => (
              <li
                key={item}
                className="flex h-16 items-center text-lg font-medium lg:h-20 lg:text-2xl lg:tracking-tight"
              >
                {item}
              </li>
            ))}
          </ul>
          <svg
            viewBox="0 0 400 400"
            preserveAspectRatio="none"
            className="hidden h-[25rem] w-full lg:block"
            aria-hidden="true"
          >
            {[40, 120, 200, 280, 360].map((y) => (
              <path
                key={y}
                d={`M0 ${y}C200 ${y} 190 200 400 200`}
                fill="none"
                stroke="#6b6b6b"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <div className="mt-12 flex items-center gap-6 lg:mt-0 lg:pl-8">
            <Mark className="h-24 w-auto lg:h-40" />
            <p className="max-w-40 text-xl font-semibold tracking-tight lg:hidden">
              One place for all of it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
