import { ArrowRight } from "lucide-react";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { StatusBadge } from "@/components/ui/status";
import type { Status } from "@/content/capabilities";
import back from "@/public/images/barbell-back.jpg";
import floor from "@/public/images/barbell-floor.jpg";
import focus from "@/public/images/focus.jpg";
import { regional } from "@/content/regional";
import type { Region } from "@/lib/region";
import studio from "@/public/images/studio.jpg";

type Pillar = {
  name: string;
  copy: string;
  href: string;
  status: Status;
  snippet: [string, string];
  image: StaticImageData;
  alt: string;
  span: string;
  shape: string;
  position?: string;
};

const pillars: Pillar[] = [
  {
    name: "Train",
    copy: "Log your workouts, build routines and make every repetition count.",
    href: "/train",
    status: "in-development",
    snippet: ["Deadlift, set 3", "5 x 110 kg"],
    image: floor,
    alt: "Hands gripping a loaded barbell on a gym floor",
    span: "md:col-span-7",
    shape: "aspect-[4/3] md:aspect-auto md:h-[36rem]",
  },
  {
    name: "Fuel",
    copy: "Understand what you eat with intelligent nutrition tracking designed around real meals.",
    href: "/nutrition",
    status: "in-development",
    ...regional["west-africa"].fuel,
    span: "md:col-span-5",
    shape: "aspect-[4/3] md:aspect-auto md:h-[36rem]",
  },
  {
    name: "Coach",
    copy: "Discover a more personalised approach to fitness through intelligent coaching.",
    href: "/coach",
    status: "planned",
    snippet: ["Short on time?", "Keep the rows"],
    image: focus,
    alt: "An athlete concentrating under a barbell",
    span: "md:col-span-4",
    shape: "aspect-[4/5]",
    position: "50% 25%",
  },
  {
    name: "Evolve",
    copy: "Understand your progress through meaningful performance insights.",
    href: "/progress",
    status: "in-development",
    snippet: ["Squat record", "100 kg"],
    image: back,
    alt: "An athlete seen from behind with a barbell across their shoulders",
    span: "md:col-span-4",
    shape: "aspect-[4/5]",
    position: "65% 50%",
  },
  {
    name: "Connect",
    copy: "Train with accountability, shared goals and fitness communities.",
    href: "/community",
    status: "planned",
    snippet: ["Buddy check-in", "Trained today"],
    image: studio,
    alt: "An athlete raising a phone during a bright studio session",
    span: "md:col-span-4",
    shape: "aspect-[4/5]",
    position: "40% 50%",
  },
];

export function Pillars({ region }: { region: Region }) {
  const items = pillars.map((pillar) =>
    pillar.name === "Fuel" ? { ...pillar, ...regional[region].fuel } : pillar,
  );
  return (
    <section className="section-y border-t border-line" aria-labelledby="pillars-title">
      <div className="shell">
        <h2 id="pillars-title" className="headline max-w-4xl">
          Five parts. One practice.
        </h2>
        <ul className="mt-14 grid gap-x-6 gap-y-16 md:mt-20 md:grid-cols-12">
          {items.map((pillar) => (
            <li key={pillar.name} className={pillar.span}>
              <Link href={pillar.href} className="group block">
                <div className="relative">
                  <Photo
                    src={pillar.image}
                    alt={pillar.alt}
                    position={pillar.position}
                    sizes="(min-width: 48rem) 50vw, 100vw"
                    className={pillar.shape}
                    drift
                  />
                  <p
                    aria-hidden="true"
                    className="tnum absolute bottom-4 left-4 flex gap-4 bg-ink px-4 py-2.5 text-sm"
                  >
                    <span className="text-fg-2">{pillar.snippet[0]}</span>
                    <span className="font-semibold">{pillar.snippet[1]}</span>
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <h3 className="display text-[2rem]">{pillar.name}</h3>
                  <StatusBadge status={pillar.status} className="text-fg-2" />
                </div>
                <p className="mt-2 flex items-end justify-between gap-6 text-fg-2">
                  <span className="max-w-md">{pillar.copy}</span>
                  <ArrowRight
                    className="mb-1 size-5 shrink-0 text-fg transition-transform duration-500 ease-out group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-sm text-fg-2">
          Interface snippets are illustrative. FitWit has not been released.
        </p>
      </div>
    </section>
  );
}
