import "server-only";
import { Resend } from "resend";
import { serverEnv } from "@/lib/env";
import type { EmailContent } from "./templates";

export interface EmailSender {
  send(to: string, content: EmailContent, replyTo?: string): Promise<boolean>;
}

export function createEmailSender(): EmailSender | null {
  const { RESEND_API_KEY, EMAIL_FROM } = serverEnv();
  if (!RESEND_API_KEY || !EMAIL_FROM) return null;
  const resend = new Resend(RESEND_API_KEY);
  return {
    async send(to, content, replyTo) {
      try {
        const { error } = await resend.emails.send({ from: EMAIL_FROM, to, replyTo, ...content });
        if (error) console.error("email_send_failed", { code: error.name });
        return !error;
      } catch {
        console.error("email_send_failed", { code: "network" });
        return false;
      }
    },
  };
}
