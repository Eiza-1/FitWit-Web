export const site = {
  name: "FitWit",
  wordmark: "FITWIT",
  company: "Synapses Technology",
  attribution: "A Synapses Technology product.",
  copyright: "© 2026 Synapses Technology. All rights reserved.",
  builder: { name: "Eiza™", url: "https://github.com/Eiza-1" },
  description:
    "FitWit is an intelligent fitness app in development for iOS and Android, bringing workouts, nutrition, coaching and progress into one experience.",
} as const;

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
}

export function isIndexable(): boolean {
  return process.env.SITE_INDEXABLE === "true";
}
