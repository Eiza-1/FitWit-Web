import type { WaitlistStore } from "@/lib/database/waitlist-store";
import { verifyRemovalToken } from "@/lib/security/removal-token";

export async function removeRegistration(
  token: unknown,
  deps: { store: WaitlistStore; secret: string },
): Promise<"removed" | "not_found" | "invalid" | "failed"> {
  if (typeof token !== "string") return "invalid";
  const id = verifyRemovalToken(token, deps.secret);
  return id ? deps.store.remove(id) : "invalid";
}
