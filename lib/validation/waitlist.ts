import { z } from "zod";

export const CONSENT_VERSION = "2026-11-draft-1";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Use ${max} characters or fewer.`)
    .regex(/^[^<>\p{Cc}]*$/u, "Remove any < or > characters.")
    .optional()
    .transform((value) => (value ? value : undefined));

const slug = z
  .string()
  .regex(/^[a-z0-9_-]{1,40}$/i)
  .optional()
  .catch(undefined);

export const waitlistSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .max(254, "That email address is too long.")
    .pipe(z.email("Enter a valid email address, like name@example.com.")),
  firstName: optionalText(80),
  platform: z
    .enum(["ios", "android", "both", ""])
    .optional()
    .transform((value) => (value ? value : undefined)),
  country: optionalText(80),
  consent: z.boolean().refine((value) => value, {
    error: "Tick this box so we can contact you about early access.",
  }),
  marketing: z.boolean().optional(),
  source: slug,
  referral: slug,
  // Honeypot: hidden from people, filled in by simple bots.
  website: z.string().max(0).optional(),
});

export type WaitlistFormValues = z.input<typeof waitlistSchema>;
export type WaitlistInput = z.output<typeof waitlistSchema>;

export function normalizeEmail(email: string): string {
  return email.trim().normalize("NFKC").toLowerCase();
}
