export type PostResult =
  | { kind: "response"; status: number; body: Record<string, unknown> }
  | { kind: "network" }
  | { kind: "portfolio" };

export async function postJson(url: string, data: unknown): Promise<PostResult> {
  // The GitHub Pages portfolio copy has no server, so forms show a note instead of sending.
  if (process.env.NEXT_PUBLIC_PORTFOLIO === "true") return { kind: "portfolio" };
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(15_000),
    });
    const body: unknown = await response.json().catch(() => null);
    return {
      kind: "response",
      status: response.status,
      body: typeof body === "object" && body ? { ...body } : {},
    };
  } catch {
    return { kind: "network" };
  }
}

export function serverFieldErrors(body: Record<string, unknown>): [string, string][] {
  if (typeof body.errors !== "object" || !body.errors) return [];
  return Object.entries(body.errors).filter(
    (entry): entry is [string, string] => typeof entry[1] === "string",
  );
}
