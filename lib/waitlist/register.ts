import type { WaitlistStore } from "@/lib/database/waitlist-store";
import type { EmailSender } from "@/lib/email/resend";
import { waitlistConfirmation } from "@/lib/email/templates";
import type { RateLimiter } from "@/lib/security/rate-limit";
import { createRemovalToken } from "@/lib/security/removal-token";
import { fieldErrors } from "@/lib/validation/errors";
import { CONSENT_VERSION, normalizeEmail, waitlistSchema } from "@/lib/validation/waitlist";

export type RegisterDeps = {
  store: WaitlistStore;
  limiter: RateLimiter;
  email: EmailSender | null;
  secret: string;
  siteUrl: string;
  now: () => Date;
};

export type RegisterOutcome =
  | { status: "created"; confirmationSent: boolean }
  | { status: "duplicate" }
  | { status: "invalid"; errors: Record<string, string> }
  | { status: "rate_limited" }
  | { status: "unavailable" };

const HOUR = 3600;

export async function register(
  body: unknown,
  ip: string,
  deps: RegisterDeps,
): Promise<RegisterOutcome> {
  const byIp = await deps.limiter.consume("waitlist-ip", ip, 8, HOUR);
  if (byIp === "limited") return { status: "rate_limited" };
  if (byIp === "unavailable") return { status: "unavailable" };

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) return { status: "invalid", errors: fieldErrors(parsed.error) };
  const input = parsed.data;
  const normalized = normalizeEmail(input.email);

  const byEmail = await deps.limiter.consume("waitlist-email", normalized, 4, 24 * HOUR);
  if (byEmail === "limited") return { status: "rate_limited" };
  if (byEmail === "unavailable") return { status: "unavailable" };

  const result = await deps.store.insert({
    email: input.email,
    normalized_email: normalized,
    first_name: input.firstName ?? null,
    preferred_platform: input.platform ?? null,
    country: input.country ?? null,
    source: input.source ?? null,
    referral_code: input.referral ?? null,
    consent_version: CONSENT_VERSION,
    consent_timestamp: deps.now().toISOString(),
    marketing_consent: input.marketing ?? false,
  });
  if (!result.ok) {
    return { status: result.reason === "duplicate" ? "duplicate" : "unavailable" };
  }

  // Email goes out on first registration only, so the form cannot be used to flood an inbox.
  const token = createRemovalToken(result.id, deps.secret);
  const confirmationSent = deps.email
    ? await deps.email.send(
        input.email,
        waitlistConfirmation(`${deps.siteUrl}/waitlist/remove?token=${token}`),
      )
    : false;
  return { status: "created", confirmationSent };
}
