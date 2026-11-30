"use client";

import { AnimatePresence, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { loadFeatures } from "@/components/motion/load-features";
import { useId, useRef, useState } from "react";
import { StatusBadge } from "@/components/ui/status";
import type { Status } from "@/content/capabilities";
import { track } from "@/lib/analytics/track";
import { ConceptNote, Phone } from "./phone";

export type ShowcaseTab = {
  id: string;
  label: string;
  title: string;
  copy: string;
  points: string[];
  status: Status;
  screen: React.ReactNode;
};

export function Showcase({ tabs }: { tabs: ShowcaseTab[] }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const select = (index: number) => {
    setActive(index);
    track({ name: "Showcase Tab", props: { tab: tabs[index].id } });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = tabs.length - 1;
    const target = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target);
    buttons.current[target]?.focus();
  };

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
        <div
          role="tablist"
          aria-label="FitWit concept screens"
          onKeyDown={onKeyDown}
          className="no-scrollbar -mx-5 flex overflow-x-auto border-b border-line px-5 sm:mx-0 sm:px-0"
        >
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={(node) => {
                buttons.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-controls={`${baseId}-panel-${tab.id}`}
              aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              onClick={() => select(index)}
              className="-mb-px min-h-14 shrink-0 border-b-2 border-transparent px-4 font-semibold text-fg-2 transition-colors hover:text-fg focus-visible:-outline-offset-4 aria-selected:border-fg aria-selected:text-fg sm:flex-1 sm:px-5"
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid items-center gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-24">
          <div className="flex justify-center lg:order-2">
            <Phone label={`${tabs[active].label} screen`}>
              <AnimatePresence initial={false}>
                <m.div
                  key={tabs[active].id}
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -28 }}
                  className="absolute inset-0 bg-ink"
                >
                  {tabs[active].screen}
                </m.div>
              </AnimatePresence>
            </Phone>
          </div>
          <div className="lg:order-1">
            {tabs.map((tab, index) => (
              <div
                key={tab.id}
                role="tabpanel"
                id={`${baseId}-panel-${tab.id}`}
                aria-labelledby={`${baseId}-tab-${tab.id}`}
                tabIndex={0}
                hidden={index !== active}
              >
                <StatusBadge status={tab.status} className="text-fg-2" />
                <h3 className="headline-sm mt-4">{tab.title}</h3>
                <p className="lede mt-5">{tab.copy}</p>
                <ul className="mt-8 divide-y divide-line border-y border-line">
                  {tab.points.map((point) => (
                    <li key={point} className="py-3.5">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <ConceptNote className="mt-6" />
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
