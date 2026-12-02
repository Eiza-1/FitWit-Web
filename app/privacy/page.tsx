import { LegalPage } from "@/components/sections/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy notice (draft)",
  description: "Draft privacy notice for the FitWit website.",
  path: "/privacy",
  index: false,
});

const sections = [
  {
    heading: "What this covers",
    body: [
      "This draft describes the FitWit website and waitlist, provided by Synapses Technology. It does not cover the FitWit app, which has not been released and will have its own notice.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "Waitlist: your email address and, if you choose to give them, your first name, preferred platform and country. We also record which page or referral code brought you, the version and time of your consent, and whether you asked for marketing.",
      "Contact form: your name, email address, topic and message. Messages are passed on by email and are not stored in the waitlist database.",
      "Abuse prevention: a keyed hash of your network address or email, used to count repeated submissions. The underlying address is not stored with it.",
      "We do not ask for medical information, body measurements or fitness history.",
    ],
  },
  {
    heading: "Why we use it",
    body: [
      "To contact you about early access, with your consent. To send news and offers, only if you separately agreed. To answer messages. To protect the site from abuse.",
    ],
  },
  {
    heading: "Service providers",
    body: [
      "The site is prepared to use Supabase for storage, Resend for email and Vercel for hosting. The final list, locations and agreements must be confirmed before publication.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "Proposed: waitlist records are deleted after 24 months if they have not become an account, and abuse-prevention counters after two days. These periods are awaiting approval.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "Each confirmation email includes a link that deletes your registration. You can also use the contact form to ask for access, correction or deletion. Any further rights depend on where you live and will be set out in the final notice.",
    ],
  },
  {
    heading: "Cookies and analytics",
    body: [
      "This site sets one cookie of its own, fw-region, which remembers the site version you chose for a year. It is needed for the site to work and holds nothing else. Analytics are switched off. If they are approved later, they are designed to work without cookies or personal identifiers and to respect Global Privacy Control and Do Not Track.",
    ],
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy notice" sections={sections} />;
}
