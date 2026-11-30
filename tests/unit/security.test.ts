import { describe, expect, it } from "vitest";
import { escapeHtml, waitlistConfirmation } from "@/lib/email/templates";
import { buildCsp } from "@/lib/security/csp";
import { createRemovalToken, verifyRemovalToken } from "@/lib/security/removal-token";
import { readJson } from "@/lib/security/request";

const ID = "3f0c1f7e-58a4-4f0b-9a51-0d9d2f6f4a10";

const request = (body: string, headers: Record<string, string> = {}) =>
  new Request("https://fitwit.test/api", {
    method: "POST",
    body,
    headers: {
      "content-type": "application/json",
      origin: "https://fitwit.test",
      host: "fitwit.test",
      ...headers,
    },
  });

describe("readJson", () => {
  it("parses a same-origin JSON body", async () => {
    expect(await readJson(request('{"a":1}'), 100)).toEqual({ ok: true, body: { a: 1 } });
  });
  it.each([
    ["cross-site origin", request("{}", { origin: "https://evil.test" }), 403],
    ["malformed origin", request("{}", { origin: "null" }), 403],
    ["form encoding", request("a=1", { "content-type": "text/plain" }), 415],
    ["oversized body", request(JSON.stringify("x".repeat(200))), 413],
    [
      "lying content-length",
      request(JSON.stringify("x".repeat(200)), { "content-length": "2" }),
      413,
    ],
    ["broken JSON", request("{"), 400],
  ])("rejects %s", async (_name, req, status) => {
    expect(await readJson(req, 100)).toMatchObject({ ok: false, status });
  });
});

describe("removal tokens", () => {
  const token = createRemovalToken(ID, "secret");
  it("round-trips", () => expect(verifyRemovalToken(token, "secret")).toBe(ID));
  it.each([
    ["another secret", token, "other"],
    ["a tampered id", token.replace("3f0c", "3f0d"), "secret"],
    ["extra parts", `${token}.x`, "secret"],
    ["nothing", "", "secret"],
  ])("rejects %s", (_name, value, secret) => {
    expect(verifyRemovalToken(value, secret)).toBeNull();
  });
});

describe("content security policy", () => {
  const csp = buildCsp("abc", { dev: false, https: true });
  it("nonces scripts and allows no inline or eval script", () => {
    const scripts = csp.split("; ").find((part) => part.startsWith("script-src"));
    expect(scripts).toContain("'nonce-abc'");
    expect(scripts).not.toMatch(/unsafe/);
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
  });
  it("adds only the analytics origin, and ignores a malformed one", () => {
    const options = { dev: false, https: true };
    expect(buildCsp("a", { ...options, analyticsEndpoint: "https://s.test/api" })).toContain(
      "connect-src 'self' https://s.test;",
    );
    expect(buildCsp("a", { ...options, analyticsEndpoint: "not a url" })).toContain(
      "connect-src 'self';",
    );
  });
});

describe("email", () => {
  it("escapes markup", () =>
    expect(escapeHtml(`<a href="x">'&`)).toBe("&lt;a href=&quot;x&quot;&gt;&#39;&amp;"));
  it("uses the approved subject and attribution", () => {
    const email = waitlistConfirmation("https://fitwit.test/r");
    expect(email.subject).toBe("You're on the FitWit waitlist.");
    expect(email.text).toContain("Welcome to FitWit.");
    for (const part of [email.text, email.html]) {
      expect(part).toContain("A Synapses Technology product.");
    }
  });
});
