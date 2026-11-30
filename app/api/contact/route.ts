import { createServiceClient } from "@/lib/database/supabase";
import { createEmailSender } from "@/lib/email/resend";
import { contactNotification } from "@/lib/email/templates";
import { serverEnv } from "@/lib/env";
import { supabaseRateLimiter } from "@/lib/security/rate-limit";
import { clientIp, json, readJson } from "@/lib/security/request";
import { contactSchema } from "@/lib/validation/contact";
import { fieldErrors } from "@/lib/validation/errors";

export async function POST(request: Request) {
  const read = await readJson(request, 16_384);
  if (!read.ok) return json(read.status, { status: "invalid", message: read.message });

  try {
    const client = createServiceClient();
    const sender = createEmailSender();
    const { APP_SECRET, CONTACT_TO_EMAIL } = serverEnv();
    if (!client || !sender || !APP_SECRET || !CONTACT_TO_EMAIL) {
      return json(503, { status: "unavailable" });
    }

    const limit = await supabaseRateLimiter(client, APP_SECRET).consume(
      "contact-ip",
      clientIp(request),
      5,
      3600,
    );
    if (limit === "limited")
      return json(429, { status: "rate_limited" }, { "Retry-After": "3600" });
    if (limit === "unavailable") return json(503, { status: "unavailable" });

    const parsed = contactSchema.safeParse(read.body);
    if (!parsed.success) {
      return json(400, { status: "invalid", errors: fieldErrors(parsed.error) });
    }
    const sent = await sender.send(
      CONTACT_TO_EMAIL,
      contactNotification(parsed.data),
      parsed.data.email,
    );
    return sent ? json(200, { status: "sent" }) : json(503, { status: "unavailable" });
  } catch (error) {
    console.error("contact_failed", { name: error instanceof Error ? error.name : "unknown" });
    return json(503, { status: "unavailable" });
  }
}
