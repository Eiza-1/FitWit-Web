import { getRegion } from "@/lib/get-region";
import { localiseCapabilities } from "@/content/regional";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CapabilityList } from "@/components/sections/capability-list";
import { FinalCta } from "@/components/sections/final-cta";
import { StatusBadge } from "@/components/ui/status";
import { roadmap, statusMeaning, type Status } from "@/content/capabilities";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Product",
  description:
    "The complete FitWit ecosystem: what is in development, what is planned and what is experimental.",
  path: "/product",
});

const flow = [
  ["You train", "The session becomes history, volume and records."],
  ["You eat", "Meals sit beside the training they supported."],
  ["You ask", "Coaching can refer to both, if you let it."],
  ["You share", "A buddy sees what you choose, and nothing else."],
];

const statuses: Status[] = ["available", "in-development", "planned", "experimental"];

export default async function ProductPage() {
  const region = await getRegion();
  return (
    <>
      <section className="shell pt-20 pb-24 lg:pt-32 lg:pb-36">
        <h1 className="display max-w-5xl text-[clamp(2.6rem,10vw,4.5rem)] lg:text-[clamp(4rem,6.5vw,6.5rem)]">
          One record of you.
        </h1>
        <p className="lede mt-8">
          Most fitness apps know one thing about you. FitWit is being built so that each part
          informs the others, with one log underneath all of them.
        </p>
        <ul className="mt-16 grid border-t border-line md:grid-cols-4 lg:mt-24">
          {flow.map(([step, detail]) => (
            <li
              key={step}
              className="border-b border-line py-7 md:border-r md:border-b-0 md:px-6 md:pt-8 md:pb-2 md:first:pl-0 md:last:border-r-0"
            >
              <h2 className="headline-sm">{step}</h2>
              <p className="mt-3 text-fg-2">{detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface py-16 lg:py-20" aria-labelledby="labels-title">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 id="labels-title" className="headline-sm">
            How to read the labels
          </h2>
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {statuses.map((status) => (
              <div key={status}>
                <dt>
                  <StatusBadge status={status} />
                </dt>
                <dd className="mt-2 text-fg-2">{statusMeaning[status]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="shell section-y space-y-24">
        {roadmap.map((group) => (
          <section key={group.group} aria-labelledby={`group-${group.href.slice(1)}`}>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
              <h2 id={`group-${group.href.slice(1)}`} className="headline">
                {group.group}
              </h2>
              <Link
                href={group.href}
                className="group flex min-h-11 items-center gap-2 font-semibold"
              >
                <span>
                  Explore<span className="sr-only"> {group.group}</span>
                </span>
                <ArrowRight
                  className="size-5 transition-transform duration-500 ease-out group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <CapabilityList items={localiseCapabilities(group.items, region)} />
          </section>
        ))}
      </div>
      <FinalCta location="product" />
    </>
  );
}
