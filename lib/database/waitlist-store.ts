import type { ServiceClient } from "./supabase";

export type WaitlistRecord = {
  email: string;
  normalized_email: string;
  first_name: string | null;
  preferred_platform: "ios" | "android" | "both" | null;
  country: string | null;
  source: string | null;
  referral_code: string | null;
  consent_version: string;
  consent_timestamp: string;
  marketing_consent: boolean;
};

export type InsertResult = { ok: true; id: string } | { ok: false; reason: "duplicate" | "failed" };

export interface WaitlistStore {
  insert(record: WaitlistRecord): Promise<InsertResult>;
  remove(id: string): Promise<"removed" | "not_found" | "failed">;
}

const UNIQUE_VIOLATION = "23505";

export function supabaseWaitlistStore(client: ServiceClient): WaitlistStore {
  return {
    async insert(record) {
      const { data, error } = await client
        .from("waitlist_signups")
        .insert(record)
        .select("id")
        .single();
      if (error?.code === UNIQUE_VIOLATION) return { ok: false, reason: "duplicate" };
      if (error || typeof data?.id !== "string") return { ok: false, reason: "failed" };
      return { ok: true, id: data.id };
    },
    async remove(id) {
      const { data, error } = await client
        .from("waitlist_signups")
        .delete()
        .eq("id", id)
        .select("id");
      if (error) return "failed";
      return data.length > 0 ? "removed" : "not_found";
    },
  };
}
