import { ContactForm } from "@/components/forms/contact-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Send the FitWit team a question, a partnership idea or a privacy request.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="shell grid gap-14 py-20 lg:grid-cols-12 lg:py-32">
      <div className="lg:col-span-5">
        <h1 className="display text-[clamp(2.6rem,10vw,4.5rem)]">
          Talk
          <br />
          to us.
        </h1>
        <p className="lede mt-7 max-w-md">
          Questions, ideas and privacy requests are welcome. Please leave out medical details and
          anything else you would rather keep private.
        </p>
      </div>
      <div className="lg:col-span-7">
        <ContactForm />
        <noscript>
          <p className="mt-6 border border-fg p-5">
            This form needs JavaScript. Turn it on and reload the page to send a message.
          </p>
        </noscript>
      </div>
    </section>
  );
}
