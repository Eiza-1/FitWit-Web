import { WaitlistForm } from "@/components/forms/waitlist-form";
import { isPreview, PreviewWaitlist } from "@/components/preview/preview-waitlist";
import { Photo } from "@/components/ui/photo";
import { pageMetadata } from "@/lib/metadata";
import deadlift from "@/public/images/deadlift-dark.jpg";

export const metadata = pageMetadata({
  title: "Join the waitlist",
  description: "Register for early access to FitWit on iOS and Android. Only an email is required.",
  path: "/waitlist",
});

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const single = (value: string | string[] | undefined) =>
  typeof value === "string" ? value : undefined;

export default async function WaitlistPage({ searchParams }: { searchParams: SearchParams }) {
  if (isPreview) return <PreviewWaitlist />;
  const params = await searchParams;
  return (
    <section className="lg:grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.1fr_1fr]">
      <div className="px-[clamp(1.25rem,4.5vw,4rem)] py-14 lg:py-20 lg:pl-[max(4.5vw,calc((100vw-88rem)/2+4rem))]">
        <div className="max-w-xl">
          <h1 className="display text-[clamp(2.4rem,10vw,4rem)]">
            Be first
            <br />
            through the door.
          </h1>
          <p className="lede mt-6 mb-10">
            FitWit is in development for iOS and Android. Leave your email and we&apos;ll write when
            early access opens.
          </p>
          <WaitlistForm source={single(params.from)} referral={single(params.ref)} />
          <noscript>
            <p className="mt-6 border border-fg p-5">
              This form needs JavaScript. Turn it on and reload the page to join.
            </p>
          </noscript>
        </div>
      </div>
      <Photo
        src={deadlift}
        alt="An athlete bracing over a barbell in near darkness"
        sizes="50vw"
        position="54% 50%"
        className="hidden lg:block"
      />
    </section>
  );
}
