"use client";

import { usePathname } from "next/navigation";
import type { Region } from "@/lib/region";

const labels: Record<Region, string> = { "west-africa": "West Africa", global: "Global" };

export function RegionSwitch({ region }: { region: Region }) {
  const pathname = usePathname();
  const other: Region = region === "global" ? "west-africa" : "global";
  return (
    <a
      href={`/api/region?to=${other}&next=${encodeURIComponent(pathname)}`}
      aria-label={`Region: ${labels[region]}. Switch to ${labels[other]}`}
      className="underline underline-offset-4 transition-colors hover:text-fg"
    >
      {labels[region]} &middot; Switch
    </a>
  );
}
