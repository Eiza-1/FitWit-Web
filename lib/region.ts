import { cookies, headers } from "next/headers";

export type Region = "west-africa" | "global";

export const REGION_COOKIE = "fw-region";

// The UN's Western Africa group, plus Cameroon, which borders Nigeria.
const westAfrica = new Set([
  "BJ",
  "BF",
  "CV",
  "CI",
  "GM",
  "GH",
  "GN",
  "GW",
  "LR",
  "ML",
  "MR",
  "NE",
  "NG",
  "SN",
  "SL",
  "TG",
  "CM",
]);

export function regionForCountry(code: string | null | undefined): Region {
  return code && westAfrica.has(code.toUpperCase()) ? "west-africa" : "global";
}

export function parseRegion(value: string | null | undefined): Region | null {
  return value === "west-africa" || value === "global" ? value : null;
}

/** Returns a path on this site, or "/" for anything that could lead elsewhere. */
export function safeNext(next: string | null): string {
  const base = "http://site.invalid";
  if (!next?.startsWith("/")) return "/";
  const url = new URL(next, base);
  return url.origin === base ? url.pathname + url.search + url.hash : "/";
}

/** A choice the visitor made wins; otherwise the country Vercel detected. */
export async function getRegion(): Promise<Region> {
  const chosen = parseRegion((await cookies()).get(REGION_COOKIE)?.value);
  return chosen ?? regionForCountry((await headers()).get("x-vercel-ip-country"));
}
