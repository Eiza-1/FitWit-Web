import { createServiceClient } from "@/lib/database/supabase";
import { supabaseWaitlistStore } from "@/lib/database/waitlist-store";
import { serverEnv } from "@/lib/env";
import { supabaseRateLimiter } from "@/lib/security/rate-limit";
import { clientIp, json, readJson } from "@/lib/security/request";
import { removeRegistration } from "@/lib/waitlist/remove";

export async function POST(request: Request) {
  const read = await readJson(request, 1024);
  if (!read.ok) return json(read.status, { status: "invalid" });

  try {
    const client = createServiceClient();
    const { APP_SECRET } = serverEnv();
    if (!client || !APP_SECRET) return json(503, { status: "failed" });

    const limit = await supabaseRateLimiter(client, APP_SECRET).consume(
      "waitlist-remove",
      clientIp(request),
      10,
      3600,
    );
    if (limit === "limited") return json(429, { status: "failed" }, { "Retry-After": "3600" });
    if (limit === "unavailable") return json(503, { status: "failed" });

    const body = read.body;
    const token = typeof body === "object" && body && "token" in body ? body.token : null;
    const status = await removeRegistration(token, {
      store: supabaseWaitlistStore(client),
      secret: APP_SECRET,
    });
    return json({ removed: 200, not_found: 404, invalid: 400, failed: 503 }[status], { status });
  } catch (error) {
    console.error("removal_failed", { name: error instanceof Error ? error.name : "unknown" });
    return json(503, { status: "failed" });
  }
}
