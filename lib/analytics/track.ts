export type AnalyticsEvent =
  | { name: "pageview"; props?: undefined }
  | { name: "Waitlist CTA"; props: { location: string } }
  | { name: "Showcase Tab"; props: { tab: string } }
  | { name: "Waitlist Joined"; props: { platform: string; source: string } };

type PrivacyNavigator = Navigator & { globalPrivacyControl?: boolean };

export function analyticsConfig() {
  const endpoint = process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT;
  const domain = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN;
  if (process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== "true" || !endpoint || !domain) return null;
  return { endpoint, domain };
}

// Cookieless and identifier-free. The event union above is the whole vocabulary, so no
// personal field can be passed through, and query strings are dropped from the URL.
export function track(event: AnalyticsEvent): void {
  const config = analyticsConfig();
  if (!config || typeof window === "undefined") return;
  const nav: PrivacyNavigator = navigator;
  if (nav.globalPrivacyControl || nav.doNotTrack === "1") return;

  void fetch(config.endpoint, {
    method: "POST",
    keepalive: true,
    credentials: "omit",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({
      name: event.name,
      domain: config.domain,
      url: window.location.origin + window.location.pathname,
      referrer: document.referrer ? new URL(document.referrer).origin : null,
      props: event.props,
    }),
  }).catch(() => undefined);
}
