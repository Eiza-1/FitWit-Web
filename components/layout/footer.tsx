import Link from "next/link";
import { RegionSwitch } from "@/components/layout/region-switch";
import { Mark, Wordmark } from "@/components/ui/logo";
import { productLinks } from "@/content/navigation";
import type { Region } from "@/lib/region";
import { site } from "@/lib/site";

const groups = [
  { title: "Product", links: [{ href: "/product", label: "Overview" }, ...productLinks] },
  {
    title: "FitWit",
    links: [
      { href: "/about", label: "About" },
      { href: "/#faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
      { href: "/waitlist", label: "Waitlist" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/credits", label: "Image credits" },
    ],
  },
];

export function Footer({ region }: { region: Region }) {
  return (
    <footer className="border-t border-line">
      <div className="shell grid gap-14 py-16 md:grid-cols-[1.4fr_2fr] md:py-24">
        <div className="flex flex-col items-start gap-6">
          <Link href="/" aria-label="FITWIT home" className="flex items-center gap-4">
            <Mark className="h-10 w-auto" />
            <Wordmark className="h-5 w-auto" />
          </Link>
          <p className="max-w-64 text-fg-2">In development for iOS and Android.</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="label text-muted">{group.title}</h2>
              <ul className="mt-4">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-1.5 text-fg-2 transition-colors hover:text-fg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="shell flex flex-col gap-2 border-t border-line py-8 text-sm text-fg-2 sm:flex-row sm:justify-between">
        <p>{site.attribution}</p>
        <p>{site.copyright}</p>
        <p>
          <RegionSwitch region={region} />
        </p>
        <p>
          Synapses X{" "}
          <a
            href={site.builder.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-fg"
          >
            {site.builder.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
