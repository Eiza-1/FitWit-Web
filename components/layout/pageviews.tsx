"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/analytics/track";

export function Pageviews() {
  const pathname = usePathname();
  useEffect(() => {
    track({ name: "pageview" });
  }, [pathname]);
  return null;
}
