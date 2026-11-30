export type Point = { x: number; y: number };

/** Interior angle at `b`, in whole degrees, between the rays b-a and b-c. */
export function jointAngle(a: Point, b: Point, c: Point): number {
  const first = Math.atan2(a.y - b.y, a.x - b.x);
  const second = Math.atan2(c.y - b.y, c.x - b.x);
  const degrees = Math.abs(((first - second) * 180) / Math.PI);
  return Math.round(degrees > 180 ? 360 - degrees : degrees);
}

export type SquatPose = Record<
  "head" | "shoulder" | "elbow" | "wrist" | "hip" | "knee" | "ankle" | "toe",
  Point
>;

const polar = (from: Point, degrees: number, length: number): Point => ({
  x: from.x + Math.cos((degrees * Math.PI) / 180) * length,
  y: from.y - Math.sin((degrees * Math.PI) / 180) * length,
});

const mix = (from: number, to: number, t: number) => from + (to - from) * t;

/** Side-on squat. depth 0 is standing, 1 is full depth. Limb lengths stay constant. */
export function squatPose(depth: number): SquatPose {
  const t = Math.min(1, Math.max(0, depth));
  const ankle = { x: 210, y: 470 };
  const knee = polar(ankle, mix(88, 60, t), 118);
  const hip = polar(knee, mix(92, 172, t), 122);
  const shoulder = polar(hip, mix(88, 56, t), 142);
  const elbow = polar(shoulder, mix(-70, -8, t), 72);
  const wrist = polar(elbow, mix(10, 4, t), 66);
  const head = polar(shoulder, mix(84, 66, t), 52);
  return { head, shoulder, elbow, wrist, hip, knee, ankle, toe: { x: 262, y: 482 } };
}

export type RepState = { phase: "up" | "down"; reps: number };

/** Counts a rep only after passing below 95 degrees and returning above 160. */
export function nextRep(state: RepState, kneeAngle: number): RepState {
  if (state.phase === "up" && kneeAngle < 95) return { ...state, phase: "down" };
  if (state.phase === "down" && kneeAngle > 160) return { phase: "up", reps: state.reps + 1 };
  return state;
}
