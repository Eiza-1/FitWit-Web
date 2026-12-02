import { NextResponse } from "next/server";
import { parseRegion, REGION_COOKIE, safeNext } from "@/lib/region";

const YEAR = 60 * 60 * 24 * 365;

export function GET(request: Request) {
  const url = new URL(request.url);
  const response = NextResponse.redirect(
    new URL(safeNext(url.searchParams.get("next")), request.url),
    303,
  );
  const region = parseRegion(url.searchParams.get("to"));
  if (region) {
    response.cookies.set(REGION_COOKIE, region, {
      path: "/",
      sameSite: "lax",
      maxAge: YEAR,
      secure: url.protocol === "https:",
    });
  }
  return response;
}
