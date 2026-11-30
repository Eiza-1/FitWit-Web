import "server-only";
import { z } from "zod";

const text = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : undefined));

const schema = z.object({
  SUPABASE_URL: text.pipe(z.url().optional()),
  SUPABASE_SERVICE_ROLE_KEY: text,
  APP_SECRET: text.pipe(z.string().min(32).optional()),
  RESEND_API_KEY: text,
  EMAIL_FROM: text,
  CONTACT_TO_EMAIL: text.pipe(z.email().optional()),
});

export function serverEnv() {
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    const names = parsed.error.issues.map((issue) => issue.path.join(".")).join(", ");
    throw new Error(`Invalid environment configuration: ${names}`);
  }
  return parsed.data;
}
