import { describe, expect, it } from "vitest";
import { pickClip, videoAllowed } from "@/lib/hero-video";

describe("videoAllowed", () => {
  it("plays on ordinary connections, including 3g", () => {
    expect(videoAllowed(false, { effectiveType: "4g" })).toBe(true);
    expect(videoAllowed(false, { effectiveType: "3g" })).toBe(true);
    expect(videoAllowed(false, undefined)).toBe(true);
  });
  it("stays on the still frame for reduced motion, data saver and 2g", () => {
    expect(videoAllowed(true, { effectiveType: "4g" })).toBe(false);
    expect(videoAllowed(false, { saveData: true, effectiveType: "4g" })).toBe(false);
    expect(videoAllowed(false, { effectiveType: "2g" })).toBe(false);
    expect(videoAllowed(false, { effectiveType: "slow-2g" })).toBe(false);
  });
});

describe("pickClip", () => {
  it("can land on every clip", () => {
    const clips = ["a", "b", "c"];
    expect(pickClip(clips, 0)).toBe("a");
    expect(pickClip(clips, 0.5)).toBe("b");
    expect(pickClip(clips, 0.9999)).toBe("c");
  });
});
