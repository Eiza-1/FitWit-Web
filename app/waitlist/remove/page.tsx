import { RemovalForm } from "@/components/forms/removal-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata({
    title: "Remove your details",
    description: "Delete your FitWit waitlist registration.",
    path: "/waitlist/remove",
    index: false,
  }),
  referrer: "no-referrer" as const,
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function RemovePage({ searchParams }: { searchParams: SearchParams }) {
  const { token } = await searchParams;
  return (
    <section className="shell min-h-[70svh] py-20 lg:py-32">
      <h1 className="headline">Leave the waitlist.</h1>
      <p className="lede mt-6 mb-10">
        This permanently deletes your email address and everything else you gave us on the waitlist
        form.
      </p>
      <div className="max-w-xl">
        {typeof token === "string" ? (
          <RemovalForm token={token} />
        ) : (
          <p>Open this page from the link in your confirmation email.</p>
        )}
      </div>
    </section>
  );
}
