import { createServiceClient } from "@/lib/database/supabase";
import { supabaseWaitlistStore } from "@/lib/database/waitlist-store";
import { createEmailSender } from "@/lib/email/resend";
import { serverEnv } from "@/lib/env";
import { supabaseRateLimiter } from "@/lib/security/rate-limit";
import { clientIp, json, readJson } from "@/lib/security/request";
import { siteUrl } from "@/lib/site";
import { register } from "@/lib/waitlist/register";

const unavailable = () => json(503, { status: "unavailable" });

export async function POST(request: Request) {
  const read = await readJson(request, 4096);
  if (!read.ok) return json(read.status, { status: "invalid", message: read.message });

  try {
    const client = createServiceClient();
    const { APP_SECRET } = serverEnv();
    if (!client || !APP_SECRET) return unavailable();

    const outcome = await register(read.body, clientIp(request), {
      store: supabaseWaitlistStore(client),
      limiter: supabaseRateLimiter(client, APP_SECRET),
      email: createEmailSender(),
      secret: APP_SECRET,
      siteUrl: siteUrl(),
      now: () => new Date(),
    });
    switch (outcome.status) {
      case "created":
        return json(201, outcome);
      case "duplicate":
        return json(409, outcome);
      case "invalid":
        return json(400, outcome);
      case "rate_limited":
        return json(429, outcome, { "Retry-After": "3600" });
      case "unavailable":
        return unavailable();
    }
  } catch (error) {
    console.error("waitlist_failed", { name: error instanceof Error ? error.name : "unknown" });
    return unavailable();
  }
}
