import { hmac, safeEqual } from "./hmac";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function createRemovalToken(id: string, secret: string): string {
  return `${id}.${hmac(secret, `waitlist-removal:${id}`)}`;
}

export function verifyRemovalToken(token: string, secret: string): string | null {
  const [id, signature, ...rest] = token.split(".");
  if (!id || !signature || rest.length > 0 || !UUID.test(id)) return null;
  return safeEqual(signature, hmac(secret, `waitlist-removal:${id}`)) ? id : null;
}
