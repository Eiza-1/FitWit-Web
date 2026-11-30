export type BodyResult =
  { ok: true; body: unknown } | { ok: false; status: 400 | 403 | 413 | 415; message: string };

export async function readJson(request: Request, maxBytes: number): Promise<BodyResult> {
  if (!isSameOrigin(request)) {
    return { ok: false, status: 403, message: "Cross-site requests are not accepted." };
  }
  const type = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (type !== "application/json") {
    return { ok: false, status: 415, message: "Send JSON." };
  }
  const tooLarge = { ok: false, status: 413, message: "Request is too large." } as const;
  if (Number(request.headers.get("content-length") ?? 0) > maxBytes) return tooLarge;

  // Content-Length can be absent or false, so the stream is counted as it is read.
  const reader = request.body?.getReader();
  if (!reader) return { ok: false, status: 400, message: "Request body is empty." };
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return tooLarge;
    }
    text += decoder.decode(value, { stream: true });
  }
  text += decoder.decode();
  try {
    return { ok: true, body: JSON.parse(text) };
  } catch {
    return { ok: false, status: 400, message: "Request body is not valid JSON." };
  }
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return request.headers.get("sec-fetch-site") === "same-origin";
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

// Vercel overwrites these headers at its edge. Behind another proxy, check they are trusted.
export function clientIp(request: Request): string {
  return (
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

export function json(
  status: number,
  body: Record<string, unknown>,
  headers?: Record<string, string>,
) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}
