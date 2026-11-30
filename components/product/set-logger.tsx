"use client";

import { Check, Minus, Plus } from "lucide-react";
import { useState } from "react";

type LoggedSet = { load: number; reps: number; done: boolean };

const initial: LoggedSet[] = [
  { load: 60, reps: 8, done: true },
  { load: 60, reps: 8, done: false },
  { load: 62.5, reps: 8, done: false },
];

const stepper =
  "grid size-11 shrink-0 place-items-center rounded-full border border-control transition-colors hover:border-fg disabled:opacity-35";

export function SetLogger() {
  const [sets, setSets] = useState(initial);
  const update = (index: number, change: Partial<LoggedSet>) =>
    setSets(sets.map((set, i) => (i === index ? { ...set, ...change } : set)));
  const done = sets.filter((set) => set.done);
  const volume = done.reduce((total, set) => total + set.load * set.reps, 0);

  return (
    <div className="border border-line bg-ink">
      <div className="flex items-baseline justify-between gap-4 border-b border-line p-5 sm:px-8">
        <h3 className="text-lg font-semibold">Bench press</h3>
        <span className="text-sm text-fg-2">Try it. Nothing is saved.</span>
      </div>
      <ol>
        {sets.map((set, index) => (
          <li
            key={index}
            className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-line p-5 sm:px-8"
          >
            <span className="order-1 w-14 text-fg-2">Set {index + 1}</span>
            <Stepper
              label={`Set ${index + 1} load`}
              text={`${set.load} kg`}
              onLess={() => update(index, { load: set.load - 2.5 })}
              onMore={() => update(index, { load: set.load + 2.5 })}
              atMin={set.load <= 20}
            />
            <Stepper
              label={`Set ${index + 1} reps`}
              text={`${set.reps} reps`}
              onLess={() => update(index, { reps: set.reps - 1 })}
              onMore={() => update(index, { reps: set.reps + 1 })}
              atMin={set.reps <= 1}
            />
            <button
              type="button"
              aria-label={`Done, set ${index + 1}`}
              aria-pressed={set.done}
              onClick={() => update(index, { done: !set.done })}
              className="order-2 ml-auto flex min-h-11 sm:order-4 items-center gap-2 rounded-full border border-control px-5 font-semibold transition-colors aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-ink"
            >
              {set.done && <Check className="size-4" aria-hidden="true" />}
              Done
            </button>
          </li>
        ))}
      </ol>
      <p className="flex flex-wrap justify-between gap-2 p-5 sm:px-8" role="status">
        <span className="text-fg-2">
          {done.length} of {sets.length} sets
        </span>
        <span className="font-semibold">{volume.toLocaleString("en")} kg lifted</span>
      </p>
    </div>
  );
}

function Stepper({
  label,
  text,
  onLess,
  onMore,
  atMin,
}: {
  label: string;
  text: string;
  onLess: () => void;
  onMore: () => void;
  atMin: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="order-3 flex w-full items-center justify-between gap-2 sm:w-auto"
    >
      <button
        type="button"
        className={stepper}
        onClick={onLess}
        disabled={atMin}
        aria-label={`${label}: less`}
      >
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <span className="min-w-20 text-center font-semibold">{text}</span>
      <button type="button" className={stepper} onClick={onMore} aria-label={`${label}: more`}>
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
