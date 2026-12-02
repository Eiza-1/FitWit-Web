export type Connection = { saveData?: boolean; effectiveType?: string };

export type HeroClip = { name: string; webm: string; mp4: string; position: string };

/**
 * The still frame stays for reduced motion, data saver and 2g. 3g plays: the clips are under 1 MB,
 * and many real connections in Nigeria are rated 3g.
 */
export function videoAllowed(reducedMotion: boolean, connection: Connection | undefined): boolean {
  if (reducedMotion || connection?.saveData) return false;
  return connection?.effectiveType !== "2g" && connection?.effectiveType !== "slow-2g";
}

/** `random` is in [0, 1), like Math.random(). */
export function pickClip<T>(clips: readonly T[], random: number): T {
  return clips[Math.min(clips.length - 1, Math.floor(random * clips.length))];
}

export function heroClips(basePath: string): HeroClip[] {
  const clip = (name: string, position: string) => ({
    name,
    webm: `${basePath}/videos/${name}.webm`,
    mp4: `${basePath}/videos/${name}.mp4`,
    position,
  });
  return [
    clip("deadlift", "35% 50%"),
    clip("boxer-ropes", "50% 30%"),
    clip("hand-wraps", "50% 40%"),
  ];
}
