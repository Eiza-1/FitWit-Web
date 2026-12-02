"use client";

import { Check, Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Meal } from "@/content/meals";

export function MealDemo({ meals }: { meals: Meal[] }) {
  const [index, setIndex] = useState(0);
  const [portions, setPortions] = useState(1);
  const [corrected, setCorrected] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const meal = meals[index];

  const choose = (next: number) => {
    setIndex(next);
    setPortions(1);
    setCorrected(false);
    setConfirmed(false);
  };
  const name = corrected ? meal.alternative : meal.name;
  const amount = `${portions} ${meal.portion}${portions === 1 ? "" : "s"}`;

  return (
    <div>
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[1.35fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden bg-raised lg:aspect-auto lg:min-h-[36rem]">
          <Image
            key={meal.id}
            src={meal.image}
            alt={meal.alt}
            fill
            sizes="(min-width: 64rem) 58vw, 100vw"
            className="object-cover"
            style={{ objectPosition: meal.position }}
          />
        </div>
        <div className="flex flex-col justify-between gap-10 bg-fg p-6 text-ink sm:p-10">
          <div>
            <p className="font-medium text-[#4d4d4d]">Looks like</p>
            <p className="headline-sm mt-1" aria-live="polite">
              {name}
            </p>
            <p className="mt-3 text-[#4d4d4d]">{meal.note}</p>
          </div>
          {confirmed ? (
            <div role="status">
              <p className="flex items-center gap-3 text-xl font-semibold">
                <Check className="size-6" aria-hidden="true" />
                You confirmed {amount} of {name.toLowerCase()}.
              </p>
              <button
                type="button"
                onClick={() => setConfirmed(false)}
                className="mt-5 min-h-11 font-semibold underline underline-offset-4 outline-ink"
              >
                Edit this entry
              </button>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-y border-[#d0d0d0] py-4">
                <span className="font-medium">Portion</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Less"
                    disabled={portions === 1}
                    onClick={() => setPortions(portions - 1)}
                    className="grid size-11 place-items-center rounded-full border border-[#767676] outline-ink disabled:opacity-35"
                  >
                    <Minus className="size-4" aria-hidden="true" />
                  </button>
                  <span className="tnum min-w-24 text-center font-semibold" aria-live="polite">
                    {amount}
                  </span>
                  <button
                    type="button"
                    aria-label="More"
                    disabled={portions === 9}
                    onClick={() => setPortions(portions + 1)}
                    className="grid size-11 place-items-center rounded-full border border-[#767676] outline-ink disabled:opacity-35"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="min-h-12 rounded-full bg-ink px-7 font-semibold text-fg outline-ink"
                >
                  Yes, that&apos;s it
                </button>
                <button
                  type="button"
                  onClick={() => setCorrected(!corrected)}
                  className="min-h-12 rounded-full border border-[#767676] px-6 font-semibold outline-ink"
                >
                  {corrected
                    ? `Back to ${meal.name.toLowerCase()}`
                    : `No, ${meal.alternative.toLowerCase()}`}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div
        role="group"
        aria-label="Choose a meal"
        className="no-scrollbar mt-4 flex gap-3 overflow-x-auto p-1 lg:grid lg:grid-cols-7"
      >
        {meals.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={itemIndex === index}
            onClick={() => choose(itemIndex)}
            className="group w-32 shrink-0 text-left lg:w-auto"
          >
            <span className="relative block aspect-[4/3] overflow-hidden bg-raised opacity-60 transition-opacity duration-300 group-hover:opacity-100 group-aria-pressed:opacity-100">
              <Image src={item.image} alt="" fill sizes="180px" className="object-cover" />
            </span>
            <span className="mt-2 block text-sm font-medium text-fg-2 group-aria-pressed:text-fg">
              {item.name}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-6 max-w-3xl text-sm text-fg-2">
        Illustrative demo. No recognition runs on this page and no nutrition figures are shown. In
        FitWit, AI estimates are not guaranteed to be accurate and may need your confirmation.
      </p>
    </div>
  );
}
