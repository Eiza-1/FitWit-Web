import { LegalPage } from "@/components/sections/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of use (draft)",
  description: "Draft terms of use for the FitWit website.",
  path: "/terms",
  index: false,
});

const sections = [
  {
    heading: "About this site",
    body: [
      "This website describes FitWit, a product in development by Synapses Technology. Legal entity details will be added once verified.",
    ],
  },
  {
    heading: "Pre-launch information",
    body: [
      "Features, previews and sample data show what we intend to build. They may change, be delayed or not be released. Nothing here is an offer to sell a product or service.",
    ],
  },
  {
    heading: "The waitlist",
    body: [
      "Joining is free and does not guarantee access, a date or a price. You can leave at any time.",
    ],
  },
  {
    heading: "Not medical advice",
    body: [
      "Content on this site is general information. It is not medical, dietary or training advice. Speak to a qualified professional before changing how you exercise or eat.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "The FITWIT name, mark and site content belong to Synapses Technology or its licensors. Third-party photographs are listed on the image credits page with their own licences.",
    ],
  },
  {
    heading: "Acceptable use",
    body: [
      "Do not disrupt the site, submit other people's details without permission or try to reach data that is not yours.",
    ],
  },
  {
    heading: "Still to be confirmed",
    body: [
      "Governing law, liability, contact details and the effective date need legal review before publication.",
    ],
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms of use" sections={sections} />;
}
