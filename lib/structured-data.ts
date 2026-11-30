import { site, siteUrl } from "./site";

// No SoftwareApplication node: it implies offers, ratings or availability that do not exist yet.
export function siteGraph() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: site.company,
        brand: { "@id": `${url}/#brand` },
        parentOrganization: { "@type": "Organization", name: "Synapses Group" },
      },
      {
        "@type": "Brand",
        "@id": `${url}/#brand`,
        name: site.name,
        description: site.description,
        logo: `${url}/brand/fitwit-logo.png`,
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: site.name,
        description: site.description,
        publisher: { "@id": `${url}/#organization` },
        about: { "@id": `${url}/#brand` },
        inLanguage: "en",
      },
    ],
  };
}

export function faqGraph(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
