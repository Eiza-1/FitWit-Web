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

/** The preview copy on GitHub Pages is built once per region, with no visitor to detect. */
export function previewRegion(): Region | null {
  return parseRegion(process.env.PREVIEW_REGION);
}

/**
 * Where the footer switch goes. The live site sets a cookie through /api/region; the static
 * preview copy has no server, so it links to the same page in the other region's copy.
 */
export function switchHref(region: Region, pathname: string, previewRoot?: string): string {
  const other: Region = region === "global" ? "west-africa" : "global";
  if (!previewRoot) return `/api/region?to=${other}&next=${encodeURIComponent(pathname)}`;
  return other === "west-africa"
    ? `${previewRoot}/west-africa${pathname}`
    : `${previewRoot}${pathname}`;
}
