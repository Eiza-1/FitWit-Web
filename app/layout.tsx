import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Pageviews } from "@/components/layout/pageviews";
import { JsonLd } from "@/components/ui/json-ld";
import { getRegion } from "@/lib/get-region";
import { isIndexable, site, siteUrl } from "@/lib/site";
import { siteGraph } from "@/lib/structured-data";
import "./globals.css";

const mona = localFont({
  src: "./fonts/mona-sans.woff2",
  variable: "--font-mona",
  weight: "400 800",
  // A late font would re-lay out the whole page, so that visit keeps the size-matched Arial fallback.
  display: "optional",
  declarations: [{ prop: "font-stretch", value: "100% 118%" }],
});

// Pages render per request so each response carries its own CSP nonce.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: "FitWit | Train smarter. Live stronger.", template: "%s | FitWit" },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: "FitWit | Train smarter. Live stronger.",
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
    locale: "en",
  },
  twitter: { card: "summary_large_image" },
  ...(isIndexable() ? {} : { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = { themeColor: "#080808", colorScheme: "dark" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const region = await getRegion();
  return (
    <html lang="en" className={mona.variable}>
      <body>
        <a
          href="#main"
          className="fixed top-2 left-2 z-50 -translate-y-20 bg-fg px-5 py-3 font-semibold text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="pt-16 outline-none nav:pt-[4.5rem]">
          {children}
        </main>
        <Footer region={region} />
        <Pageviews />
        <JsonLd data={siteGraph()} />
      </body>
    </html>
  );
}
