import { cookies, headers } from "next/headers";
import {
  parseRegion,
  portfolioRegion,
  REGION_COOKIE,
  regionForCountry,
  type Region,
} from "@/lib/region";

/** A choice the visitor made wins; otherwise the country Vercel detected. */
export async function getRegion(): Promise<Region> {
  const fixed = portfolioRegion();
  if (fixed) return fixed;
  const chosen = parseRegion((await cookies()).get(REGION_COOKIE)?.value);
  return chosen ?? regionForCountry((await headers()).get("x-vercel-ip-country"));
}
