import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";

const sql = readFileSync("supabase/migrations/20261130000000_waitlist.sql", "utf8");
const db = new PGlite();

const add = (email: string, extra = "") =>
  db.query(
    `insert into public.waitlist_signups (email, normalized_email, consent_version, consent_timestamp ${extra && ", created_at"})
     values ($1, lower($1), 'v1', now() ${extra && `, ${extra}`})`,
    [email],
  );

// PGlite is real Postgres in WebAssembly. Supabase's roles are created by hand.
beforeAll(async () => {
  await db.exec("create role anon; create role authenticated; create role service_role bypassrls;");
  await db.exec(sql);
});

describe("waitlist migration", () => {
  it("enforces one registration per normalised email", async () => {
    await add("ada@example.com");
    await expect(add("ADA@example.com")).rejects.toMatchObject({ code: "23505" });
  });

  it("rejects values outside the allowed sets", async () => {
    await expect(
      db.exec("update public.waitlist_signups set preferred_platform = 'windows'"),
    ).rejects.toMatchObject({ code: "23514" });
    await expect(
      db.exec("update public.waitlist_signups set status = 'vip'"),
    ).rejects.toMatchObject({ code: "23514" });
  });

  it.each(["anon", "authenticated"])("denies %s every access path", async (role) => {
    for (const statement of [
      "select * from public.waitlist_signups",
      "delete from public.waitlist_signups",
      "select * from public.rate_limits",
      "select public.consume_rate_limit('k', 1, 60)",
      "select public.purge_expired_records()",
    ]) {
      await db.exec(`set role ${role}`);
      await expect(db.exec(statement)).rejects.toMatchObject({ code: "42501" });
      await db.exec("reset role");
    }
  });

  it("allows up to the limit, then blocks, then resets after the window", async () => {
    const hit = async () =>
      (await db.query<{ ok: boolean }>("select public.consume_rate_limit('test', 2, 60) as ok"))
        .rows[0].ok;
    await db.exec("set role service_role");
    expect([await hit(), await hit(), await hit()]).toEqual([true, true, false]);
    await db.exec(
      "update public.rate_limits set window_started_at = now() - interval '2 minutes' where key = 'test'",
    );
    expect(await hit()).toBe(true);
    await db.exec("reset role");
  });

  it("purges expired registrations and keeps current ones", async () => {
    await add("old@example.com", "now() - interval '25 months'");
    await db.exec("select public.purge_expired_records()");
    const { rows } = await db.query<{ email: string }>("select email from public.waitlist_signups");
    expect(rows.map((row) => row.email)).toEqual(["ada@example.com"]);
  });
});
