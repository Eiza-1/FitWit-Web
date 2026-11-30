import { ButtonLink } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="shell flex min-h-[75svh] flex-col items-start justify-center gap-8 py-24">
      <h1 className="headline">That page missed its rep.</h1>
      <p className="lede">The address may have changed, or it never existed.</p>
      <ButtonLink href="/">Back to FitWit</ButtonLink>
    </section>
  );
}
