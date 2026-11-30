import type { Metadata } from "next";
import { site } from "./site";

export function pageMetadata(options: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
}): Metadata {
  const { title, description, path, index = true } = options;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en",
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
