import { buttonStyles } from "@/components/ui/button";

/** Only the GitHub Pages preview sets these, so this page never appears on the live site. */
export const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "true";
const liveUrl = (process.env.NEXT_PUBLIC_LIVE_URL ?? "").replace(/\/+$/, "");

export function PreviewWaitlist() {
  return (
    <section className="shell flex min-h-[calc(100svh-4.5rem)] flex-col justify-center py-20">
      <p className="label text-fg-2">Preview site</p>
      <h1 className="display mt-5 text-[clamp(2.4rem,10vw,4rem)]">
        You&apos;re on
        <br />
        the preview.
      </h1>
      <p className="lede mt-6 max-w-xl">
        This copy of FitWit is for reviewing changes before they go live, so it can&apos;t take
        sign-ups. The waitlist is on the main site.
      </p>
      <a href={`${liveUrl}/waitlist`} className={`${buttonStyles.primary} mt-10 self-start`}>
        Go to the main site
      </a>
    </section>
  );
}
