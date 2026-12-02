import { afterEach, describe, expect, it, vi } from "vitest";
import { postJson } from "@/components/forms/post-json";
import { GET } from "@/app/api/region/route";
import { parseRegion, previewRegion, regionForCountry, safeNext, switchHref } from "@/lib/region";

describe("regionForCountry", () => {
  it.each(["NG", "ng", "GH", "SN", "CM"])("maps %s to West Africa", (code) => {
    expect(regionForCountry(code)).toBe("west-africa");
  });
  it.each(["GB", "US", undefined, null, ""])("maps %s to Global", (code) => {
    expect(regionForCountry(code)).toBe("global");
  });
});

describe("parseRegion", () => {
  it("accepts only the two regions", () => {
    expect(parseRegion("global")).toBe("global");
    expect(parseRegion("west-africa")).toBe("west-africa");
    expect(parseRegion("nigeria")).toBeNull();
    expect(parseRegion(undefined)).toBeNull();
  });
});

describe("safeNext", () => {
  it("keeps same-site paths", () => {
    expect(safeNext("/nutrition")).toBe("/nutrition");
    expect(safeNext("/#faq")).toBe("/#faq");
  });
  it.each(["//evil.com", "/\\evil.com", "https://evil.com", "", null])("sends %s home", (next) => {
    expect(safeNext(next)).toBe("/");
  });
});

describe("GET /api/region", () => {
  it("remembers the chosen region and returns to the page", () => {
    const response = GET(new Request("http://localhost/api/region?to=global&next=/about"));
    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toMatch(/\/about$/);
    expect(response.headers.get("set-cookie")).toContain("fw-region=global");
  });
  it("ignores an unknown region", () => {
    const response = GET(new Request("http://localhost/api/region?to=mars&next=/about"));
    expect(response.status).toBe(303);
    expect(response.headers.get("set-cookie")).toBeNull();
  });
});

describe("switchHref", () => {
  it("goes through the region route on the live site", () => {
    expect(switchHref("global", "/about")).toBe("/api/region?to=west-africa&next=%2Fabout");
  });
  it("links between the two preview copies, keeping the page", () => {
    expect(switchHref("global", "/about", "/FitWit-Web")).toBe("/FitWit-Web/west-africa/about");
    expect(switchHref("west-africa", "/about", "/FitWit-Web")).toBe("/FitWit-Web/about");
    expect(switchHref("west-africa", "/", "/FitWit-Web")).toBe("/FitWit-Web/");
  });
});

describe("preview builds", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });
  it("use the region the build was made for", () => {
    vi.stubEnv("PREVIEW_REGION", "west-africa");
    expect(previewRegion()).toBe("west-africa");
    vi.stubEnv("PREVIEW_REGION", "");
    expect(previewRegion()).toBeNull();
  });
  it("never send form data", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    vi.stubEnv("NEXT_PUBLIC_PREVIEW", "true");
    expect(await postJson("/api/waitlist", { email: "a@b.co" })).toEqual({ kind: "preview" });
    expect(fetch).not.toHaveBeenCalled();
  });
});
