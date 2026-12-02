import { credits } from "@/content/credits";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Image credits",
  description: "Sources and licences for photographs used on the FitWit website.",
  path: "/credits",
  index: false,
});

export default function CreditsPage() {
  return (
    <section className="shell py-20 lg:py-32">
      <h1 className="headline">Image credits.</h1>
      <p className="lede mt-6">
        Photographs have been cropped and resized. Athletic photographs were converted to black and
        white and retouched to remove third-party logos. The hero videos were shortened, resized and
        converted to black and white. The people shown have no connection with FitWit and do not
        endorse it.
      </p>
      <ul className="mt-14 divide-y divide-line border-y border-line">
        {credits.map((credit) => (
          <li key={credit.subject} className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-3">
            {credit.source ? (
              <a
                href={credit.source}
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4"
              >
                {credit.subject}
              </a>
            ) : (
              <span className="font-semibold">{credit.subject}</span>
            )}
            <span className="text-fg-2">{credit.author}</span>
            {credit.licenceUrl ? (
              <a
                href={credit.licenceUrl}
                rel="license noopener noreferrer"
                className="text-fg-2 underline underline-offset-4"
              >
                {credit.licence}
              </a>
            ) : (
              <span className="text-fg-2">{credit.licence}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
