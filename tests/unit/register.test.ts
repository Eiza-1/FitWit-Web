import { describe, expect, it, vi } from "vitest";
import type { WaitlistRecord, WaitlistStore } from "@/lib/database/waitlist-store";
import type { EmailSender } from "@/lib/email/resend";
import type { LimitResult, RateLimiter } from "@/lib/security/rate-limit";
import { verifyRemovalToken } from "@/lib/security/removal-token";
import { register, type RegisterDeps } from "@/lib/waitlist/register";
import { removeRegistration } from "@/lib/waitlist/remove";

const ID = "3f0c1f7e-58a4-4f0b-9a51-0d9d2f6f4a10";
const SECRET = "t".repeat(32);

function setup(
  options: {
    limits?: LimitResult[];
    insert?: Awaited<ReturnType<WaitlistStore["insert"]>>;
    emailWorks?: boolean;
  } = {},
) {
  const limits = [...(options.limits ?? [])];
  const records: WaitlistRecord[] = [];
  const store: WaitlistStore = {
    insert: vi.fn(async (record) => {
      records.push(record);
      return options.insert ?? { ok: true as const, id: ID };
    }),
    remove: vi.fn(async () => "removed" as const),
  };
  const limiter: RateLimiter = { consume: vi.fn(async () => limits.shift() ?? "allowed") };
  const email = {
    send: vi.fn<EmailSender["send"]>(async () => options.emailWorks ?? true),
  };
  const deps: RegisterDeps = {
    store,
    limiter,
    email,
    secret: SECRET,
    siteUrl: "https://example.test",
    now: () => new Date("2026-11-30T00:00:00Z"),
  };
  return { deps, store, email, records };
}

const valid = { email: " Ada@Example.com ", consent: true };

describe("register", () => {
  it("stores a normalised record and sends one confirmation", async () => {
    const { deps, email, records } = setup();
    const outcome = await register({ ...valid, platform: "both" }, "1.2.3.4", deps);
    expect(outcome).toEqual({ status: "created", confirmationSent: true });
    expect(records[0]).toMatchObject({
      email: "Ada@Example.com",
      normalized_email: "ada@example.com",
      preferred_platform: "both",
      marketing_consent: false,
      consent_timestamp: "2026-11-30T00:00:00.000Z",
    });
    expect(email.send).toHaveBeenCalledTimes(1);
    const text = email.send.mock.calls[0][1].text;
    const token = /token=(\S+)/.exec(text)?.[1] ?? "";
    expect(verifyRemovalToken(token, SECRET)).toBe(ID);
  });

  it("stays successful but honest when only the email fails", async () => {
    const { deps } = setup({ emailWorks: false });
    expect(await register(valid, "ip", deps)).toEqual({
      status: "created",
      confirmationSent: false,
    });
  });

  it("reports duplicates without emailing again", async () => {
    const { deps, email } = setup({ insert: { ok: false, reason: "duplicate" } });
    expect(await register(valid, "ip", deps)).toEqual({ status: "duplicate" });
    expect(email.send).not.toHaveBeenCalled();
  });

  it("never reports success when persistence fails", async () => {
    const { deps, email } = setup({ insert: { ok: false, reason: "failed" } });
    expect(await register(valid, "ip", deps)).toEqual({ status: "unavailable" });
    expect(email.send).not.toHaveBeenCalled();
  });

  it.each([
    [["limited"], "rate_limited"],
    [["allowed", "limited"], "rate_limited"],
    [["unavailable"], "unavailable"],
    [["allowed", "unavailable"], "unavailable"],
  ] as [LimitResult[], string][])(
    "stops before storing when limits are %j",
    async (limits, status) => {
      const { deps, store } = setup({ limits });
      expect((await register(valid, "ip", deps)).status).toBe(status);
      expect(store.insert).not.toHaveBeenCalled();
    },
  );

  it.each([
    [{ email: "nope", consent: true }, "email"],
    [{ email: "", consent: true }, "email"],
    [{ email: "a@b.co", consent: false }, "consent"],
    [{ email: "a@b.co" }, "consent"],
    [{ ...valid, firstName: "<script>" }, "firstName"],
    [{ ...valid, platform: "windows" }, "platform"],
    [{ ...valid, website: "spam" }, "website"],
    [null, "form"],
  ])("rejects %j", async (body, field) => {
    const { deps, store } = setup();
    const outcome = await register(body, "ip", deps);
    expect(outcome.status).toBe("invalid");
    if (outcome.status === "invalid") expect(Object.keys(outcome.errors)).toContain(field);
    expect(store.insert).not.toHaveBeenCalled();
  });

  it("drops unexpected tracking values instead of storing them", async () => {
    const { deps, records } = setup();
    await register({ ...valid, source: "'; drop table --", referral: "ok-1" }, "ip", deps);
    expect(records[0].source).toBeNull();
    expect(records[0].referral_code).toBe("ok-1");
  });
});

describe("removeRegistration", () => {
  it("only acts on a validly signed token", async () => {
    const { store } = setup();
    expect(await removeRegistration(`${ID}.forged`, { store, secret: SECRET })).toBe("invalid");
    expect(await removeRegistration(undefined, { store, secret: SECRET })).toBe("invalid");
    expect(store.remove).not.toHaveBeenCalled();
  });
});
