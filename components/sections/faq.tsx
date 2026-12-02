import { Plus } from "lucide-react";
import { JsonLd } from "@/components/ui/json-ld";
import { faqFor } from "@/content/faq";
import type { Region } from "@/lib/region";
import { faqGraph } from "@/lib/structured-data";

export function FaqSection({ region }: { region: Region }) {
  const faq = faqFor(region);
  return (
    <section id="faq" className="section-y border-t border-line" aria-labelledby="faq-title">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <h2 id="faq-title" className="headline lg:col-span-4">
          Straight answers.
        </h2>
        <div className="faq lg:col-span-8">
          {faq.map((item) => (
            <details key={item.q} className="border-t border-line last:border-b">
              <summary className="flex min-h-18 list-none items-center justify-between gap-6 py-5 text-lg font-semibold tracking-tight transition-colors hover:text-fg-2 lg:text-xl">
                {item.q}
                <Plus
                  className="faq-icon size-5 shrink-0 transition-transform duration-300 ease-out"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pr-10 pb-8 text-fg-2">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqGraph(faq)} />
    </section>
  );
}
