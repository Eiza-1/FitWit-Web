"use client";

import { buttonStyles } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="shell flex min-h-[75svh] flex-col items-start justify-center gap-8 py-24">
      <h1 className="headline">Something went wrong.</h1>
      <p className="lede">The page could not be shown. Try again, or come back in a few minutes.</p>
      <button type="button" className={buttonStyles.primary} onClick={reset}>
        Try again
      </button>
    </section>
  );
}
