export function buildCsp(
  nonce: string,
  options: { dev: boolean; https: boolean; analyticsEndpoint?: string },
) {
  const connect = ["'self'"];
  if (options.analyticsEndpoint) {
    try {
      connect.push(new URL(options.analyticsEndpoint).origin);
    } catch {
      // A malformed endpoint must not widen the policy; analytics simply stays blocked.
    }
  }
  if (options.dev) connect.push("ws:");
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${options.dev ? " 'unsafe-eval'" : ""}`,
    // Inline style attributes are emitted by next/image and Motion, so styles cannot be nonced.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src ${connect.join(" ")}`,
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(options.https ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}
