import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/region/route";
import { parseRegion, regionForCountry, safeNext } from "@/lib/region";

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
