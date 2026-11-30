import type { ServiceClient } from "@/lib/database/supabase";
import { hmac } from "./hmac";

export type LimitResult = "allowed" | "limited" | "unavailable";

export interface RateLimiter {
  consume(
    bucket: string,
    identity: string,
    limit: number,
    windowSeconds: number,
  ): Promise<LimitResult>;
}

// Counters live in Postgres so every serverless instance shares them. Identities are
// HMAC-hashed before storage: no raw IP address or email reaches the table.
export function supabaseRateLimiter(client: ServiceClient, secret: string): RateLimiter {
  return {
    async consume(bucket, identity, limit, windowSeconds) {
      const { data, error } = await client.rpc("consume_rate_limit", {
        p_key: `${bucket}:${hmac(secret, identity)}`,
        p_limit: limit,
        p_window_seconds: windowSeconds,
      });
      if (error || typeof data !== "boolean") return "unavailable";
      return data ? "allowed" : "limited";
    },
  };
}
