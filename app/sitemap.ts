import type { MetadataRoute } from "next";
import { sitemapPaths } from "@/content/navigation";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths.map((path) => ({ url: `${siteUrl()}${path === "/" ? "" : path}` }));
}
