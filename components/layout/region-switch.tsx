"use client";

import { usePathname } from "next/navigation";
import { switchHref, type Region } from "@/lib/region";

const labels: Record<Region, string> = { "west-africa": "West Africa", global: "Global" };

export function RegionSwitch({ region }: { region: Region }) {
  const pathname = usePathname();
  const other: Region = region === "global" ? "west-africa" : "global";
  return (
    <a
      href={switchHref(region, pathname, process.env.NEXT_PUBLIC_PORTFOLIO_ROOT)}
      aria-label={`Region: ${labels[region]}. Switch to ${labels[other]}`}
      className="underline underline-offset-4 transition-colors hover:text-fg"
    >
      {labels[region]} &middot; Switch
    </a>
  );
}
