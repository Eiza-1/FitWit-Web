"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { loadFeatures } from "@/components/motion/load-features";
import Image from "next/image";
import { jointAngle, type Point } from "@/lib/pose";
import row from "@/public/images/row.jpg";

// Landmarks placed by hand on the source photograph (1500 x 1875).
const points = {
  ear: { x: 686, y: 490 },
  shoulder: { x: 858, y: 640 },
  elbow: { x: 1052, y: 792 },
  wrist: { x: 955, y: 985 },
  hip: { x: 1000, y: 1050 },
  knee: { x: 868, y: 1268 },
  ankle: { x: 922, y: 1545 },
  toe: { x: 800, y: 1725 },
} satisfies Record<string, Point>;

const bones: [keyof typeof points, keyof typeof points][] = [
  ["ear", "shoulder"],
  ["shoulder", "elbow"],
  ["elbow", "wrist"],
  ["shoulder", "hip"],
  ["hip", "knee"],
  ["knee", "ankle"],
  ["ankle", "toe"],
];

const angles = {
  elbow: jointAngle(points.shoulder, points.elbow, points.wrist),
  hip: jointAngle(points.shoulder, points.hip, points.knee),
  knee: jointAngle(points.hip, points.knee, points.ankle),
};

const CROP = { x: 180, y: 260, w: 1320, h: 1615 };

export function PosePhoto() {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <figure
          className="relative overflow-hidden bg-surface"
          style={{ aspectRatio: `${CROP.w} / ${CROP.h}` }}
        >
          <Image
            src={row}
            alt="An athlete in a bent-over barbell row with pose landmarks drawn on their joints"
            sizes="(min-width: 64rem) 60vw, 114vw"
            className="absolute max-w-none"
            style={{
              width: `${(1500 / CROP.w) * 100}%`,
              left: `${(-CROP.x / CROP.w) * 100}%`,
              top: `${(-CROP.y / CROP.h) * 100}%`,
            }}
          />
          <svg
            viewBox={`${CROP.x} ${CROP.y} ${CROP.w} ${CROP.h}`}
            className="absolute inset-0 size-full"
            aria-hidden="true"
          >
            {bones.map(([from, to], index) => (
              <m.line
                key={`${from}-${to}`}
                x1={points[from].x}
                y1={points[from].y}
                x2={points[to].x}
                y2={points[to].y}
                stroke="#fff"
                strokeWidth="6"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              />
            ))}
            {Object.entries(points).map(([name, point]) => (
              <circle
                key={name}
                cx={point.x}
                cy={point.y}
                r="15"
                fill="#080808"
                stroke="#fff"
                strokeWidth="6"
              />
            ))}
          </svg>
          {(["elbow", "knee"] as const).map((joint) => (
            <span
              key={joint}
              aria-hidden="true"
              className="tnum absolute -translate-y-1/2 bg-fg px-2.5 py-1 text-sm font-semibold text-ink"
              style={{
                left: `${((points[joint].x - CROP.x + (joint === "elbow" ? 45 : -290)) / CROP.w) * 100}%`,
                top: `${((points[joint].y - CROP.y) / CROP.h) * 100}%`,
              }}
            >
              {angles[joint]}&deg; {joint}
            </span>
          ))}
        </figure>
      </MotionConfig>
    </LazyMotion>
  );
}

export function PoseReadout() {
  const rows: [string, string][] = [
    ["Hip angle", `${angles.hip}°`],
    ["Knee angle", `${angles.knee}°`],
    ["Elbow angle", `${angles.elbow}°`],
    ["Repetition", "4 of 8"],
    ["Feedback", "Keep the bar close"],
  ];
  return (
    <dl className="tnum divide-y divide-line border-y border-line">
      {rows.map(([term, value]) => (
        <div key={term} className="flex justify-between gap-6 py-3.5">
          <dt className="text-fg-2">{term}</dt>
          <dd className="text-right font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
