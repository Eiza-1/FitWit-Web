import { Check, ScanLine } from "lucide-react";
import Image from "next/image";
import jollof from "@/public/images/food/jollof-rice.jpg";
import { sampleVolume } from "@/content/samples";

function Screen({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col px-5 pb-6 text-[0.8125rem] leading-snug">
      <p className="text-[1.375rem] font-semibold tracking-tight [font-stretch:110%]">{title}</p>
      {children}
    </div>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {rows.map(([name, value]) => (
        <p key={name} className="flex justify-between gap-3 py-2.5">
          <span className="text-fg-2">{name}</span>
          <span className="tnum font-medium">{value}</span>
        </p>
      ))}
    </div>
  );
}

export function DashboardScreen() {
  const week = [true, true, false, true, true, false, false];
  return (
    <Screen title="Today">
      <div className="mt-5 bg-fg p-4 text-ink">
        <p className="font-medium">Next session</p>
        <p className="mt-1 text-xl font-semibold tracking-tight">Upper body A</p>
        <p className="mt-6 flex justify-between font-medium">
          <span>6 exercises</span>
          <span>Start</span>
        </p>
      </div>
      <p className="mt-6 mb-3 font-medium">This week</p>
      <div className="grid grid-cols-7 gap-1.5">
        {week.map((done, index) => (
          <div key={index} className="text-center text-fg-2">
            <span
              className={`mb-1 grid aspect-square place-items-center ${done ? "bg-fg text-ink" : "bg-raised"}`}
            >
              {done && <Check className="size-3.5" strokeWidth={3} />}
            </span>
            {"MTWTFSS"[index]}
          </div>
        ))}
      </div>
      <div className="mt-6">
        <Rows
          rows={[
            ["Sessions", "4 of 5"],
            ["Meals logged", "2 today"],
            ["Streak", "3 weeks"],
          ]}
        />
      </div>
    </Screen>
  );
}

export function WorkoutScreen() {
  const sets = [
    { set: 1, load: "60 kg", reps: 8, done: true },
    { set: 2, load: "60 kg", reps: 8, done: true },
    { set: 3, load: "62.5 kg", reps: 8, done: false },
  ];
  return (
    <Screen title="Bench press">
      <p className="mt-1 text-fg-2">Upper body A, exercise 2 of 6</p>
      <p className="mt-8 text-[4.5rem] leading-none font-semibold tracking-tighter [font-stretch:115%]">
        1:24
      </p>
      <p className="mt-1 text-fg-2">Rest</p>
      <div className="mt-8 divide-y divide-line border-y border-line">
        {sets.map((row) => (
          <p key={row.set} className="tnum grid grid-cols-[2rem_1fr_1fr_1.5rem] items-center py-3">
            <span className="text-fg-2">{row.set}</span>
            <span className="font-medium">{row.load}</span>
            <span className="font-medium">{row.reps} reps</span>
            <span
              className={`grid size-6 place-items-center rounded-full ${row.done ? "bg-fg text-ink" : "ring-1 ring-control"}`}
            >
              {row.done && <Check className="size-3.5" strokeWidth={3} />}
            </span>
          </p>
        ))}
      </div>
      <p className="mt-auto rounded-full bg-fg py-3 text-center text-sm font-semibold text-ink">
        Complete set 3
      </p>
    </Screen>
  );
}

export function NutritionScreen() {
  return (
    <Screen title="Is this right?">
      <div className="relative mt-4 aspect-square overflow-hidden">
        <Image src={jollof} alt="" fill sizes="270px" className="object-cover" />
        <span className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-ink px-2.5 py-1.5 font-medium">
          <ScanLine className="size-3.5" />
          Suggestion
        </span>
      </div>
      <p className="mt-5 text-lg font-semibold tracking-tight">Jollof rice</p>
      <div className="mt-3">
        <Rows
          rows={[
            ["Portion", "1 plate"],
            ["With", "Plantain, chicken"],
          ]}
        />
      </div>
      <div className="mt-auto grid grid-cols-2 gap-2 text-center text-sm font-semibold">
        <p className="rounded-full py-3 ring-1 ring-control">Change</p>
        <p className="rounded-full bg-fg py-3 text-ink">Confirm</p>
      </div>
    </Screen>
  );
}

export function CoachScreen() {
  return (
    <Screen title="Coach">
      <div className="mt-6 flex flex-1 flex-col gap-3">
        <p className="max-w-[85%] self-end bg-raised px-4 py-3">
          I only have 30 minutes today. What should I keep?
        </p>
        <p className="max-w-[92%] bg-fg px-4 py-3 text-ink">
          Keep bench press and rows, three sets each. Those are the two you have trained least this
          week.
        </p>
        <p className="text-fg-2">Based on 4 logged sessions</p>
        <p className="max-w-[85%] self-end bg-raised px-4 py-3">My shoulder feels sore.</p>
        <p className="max-w-[92%] bg-fg px-4 py-3 text-ink">
          Skip pressing today. I cannot assess pain, so see a professional if it continues.
        </p>
      </div>
      <p className="rounded-full px-4 py-3 text-fg-2 ring-1 ring-control">
        Ask about your training
      </p>
    </Screen>
  );
}

export function ProgressScreen() {
  const max = Math.max(...sampleVolume);
  return (
    <Screen title="Progress">
      <p className="mt-6 text-fg-2">Training volume, 12 weeks</p>
      <div className="mt-4 flex h-36 items-end gap-1.5">
        {sampleVolume.map((value, index) => (
          <span
            key={index}
            style={{ height: `${(value / max) * 100}%` }}
            className={`flex-1 ${index === sampleVolume.length - 1 ? "bg-fg" : "bg-control"}`}
          />
        ))}
      </div>
      <p className="mt-8 mb-3 font-medium">Personal records</p>
      <Rows
        rows={[
          ["Squat", "100 kg"],
          ["Bench press", "72.5 kg"],
          ["Deadlift", "130 kg"],
          ["5 km", "27:40"],
        ]}
      />
    </Screen>
  );
}
