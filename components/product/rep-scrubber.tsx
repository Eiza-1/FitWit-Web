"use client";

import { useState } from "react";
import { jointAngle, nextRep, squatPose, type RepState, type SquatPose } from "@/lib/pose";

const bones: [keyof SquatPose, keyof SquatPose][] = [
  ["shoulder", "elbow"],
  ["elbow", "wrist"],
  ["shoulder", "hip"],
  ["hip", "knee"],
  ["knee", "ankle"],
  ["ankle", "toe"],
];

export function RepScrubber() {
  const [depth, setDepth] = useState(0);
  const [rep, setRep] = useState<RepState>({ phase: "up", reps: 0 });

  const pose = squatPose(depth / 100);
  const knee = jointAngle(pose.hip, pose.knee, pose.ankle);
  const hip = jointAngle(pose.shoulder, pose.hip, pose.knee);

  const move = (value: number) => {
    const target = squatPose(value / 100);
    setDepth(value);
    setRep((state) => nextRep(state, jointAngle(target.hip, target.knee, target.ankle)));
  };

  const cue =
    rep.phase === "down" && knee < 95
      ? "Depth reached. Stand up to finish the rep."
      : knee > 160
        ? rep.reps > 0
          ? "Rep counted. Go again."
          : "Lower down to begin."
        : rep.phase === "down"
          ? "Keep rising."
          : "Keep lowering.";

  return (
    <div className="grid border border-line bg-ink lg:grid-cols-[1.2fr_1fr]">
      <svg
        viewBox="20 -4 420 512"
        className="h-[24rem] w-full border-b border-line lg:h-[34rem] lg:border-r lg:border-b-0"
        role="img"
        aria-label={`Stick figure squatting, knee at ${knee} degrees`}
      >
        <path d="M60 492H420" stroke="#6b6b6b" />
        {bones.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            x1={pose[from].x}
            y1={pose[from].y}
            x2={pose[to].x}
            y2={pose[to].y}
            stroke="#fff"
            strokeWidth={from === "shoulder" || from === "hip" ? 7 : 5}
            strokeLinecap="round"
          />
        ))}
        <circle
          cx={pose.head.x}
          cy={pose.head.y}
          r="25"
          fill="none"
          stroke="#fff"
          strokeWidth="5"
        />
        {(["shoulder", "elbow", "wrist", "hip", "knee", "ankle"] as const).map((joint) => (
          <circle
            key={joint}
            cx={pose[joint].x}
            cy={pose[joint].y}
            r="8"
            fill="#080808"
            stroke="#fff"
            strokeWidth="3"
          />
        ))}
        <text x={pose.knee.x + 22} y={pose.knee.y + 6} fill="#fff" fontSize="20" fontWeight="600">
          {knee}°
        </text>
        <text
          x={pose.hip.x - 22}
          y={pose.hip.y + 6}
          fill="#fff"
          fontSize="20"
          fontWeight="600"
          textAnchor="end"
        >
          {hip}°
        </text>
      </svg>
      <div className="flex flex-col justify-between gap-10 p-6 sm:p-10">
        <div>
          <p className="text-fg-2">Repetitions</p>
          <p
            className="text-[6rem] leading-none font-semibold tracking-tighter [font-stretch:115%]"
            data-testid="rep-count"
          >
            {rep.reps}
          </p>
          <p className="mt-4 min-h-14 text-lg font-semibold" aria-live="polite">
            {cue}
          </p>
        </div>
        <div>
          <label htmlFor="depth" className="flex justify-between font-medium">
            <span>Drag to squat</span>
            <span className="text-fg-2">Knee {knee}°</span>
          </label>
          <input
            id="depth"
            type="range"
            min={0}
            max={100}
            value={depth}
            onChange={(event) => move(Number(event.target.value))}
            aria-valuetext={`Knee angle ${knee} degrees`}
            className="mt-4 h-11 w-full cursor-grab accent-fg active:cursor-grabbing"
          />
          <button
            type="button"
            onClick={() => {
              setDepth(0);
              setRep({ phase: "up", reps: 0 });
            }}
            className="mt-2 min-h-11 font-semibold underline underline-offset-4"
          >
            Start over
          </button>
        </div>
      </div>
    </div>
  );
}
