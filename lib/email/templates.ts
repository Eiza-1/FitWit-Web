import { site } from "@/lib/site";

export type EmailContent = { subject: string; text: string; html: string };

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function waitlistConfirmation(removalUrl: string): EmailContent {
  const welcome = "Welcome to FitWit.";
  const step = "You're one step closer to a smarter fitness experience.";
  const next = "FitWit is in development for Android and iOS. We'll email you about early access.";
  const removal = "Didn't sign up, or changed your mind?";
  return {
    subject: "You're on the FitWit waitlist.",
    text: [
      welcome,
      step,
      next,
      `${removal} Remove your details here:\n${removalUrl}`,
      `${site.attribution}\n${site.copyright}`,
    ].join("\n\n"),
    html: `<!doctype html><html lang="en"><body style="margin:0;background:#080808;color:#ffffff;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#080808"><tr><td align="center" style="padding:48px 24px">
<table role="presentation" width="100%" style="max-width:520px;text-align:left" cellpadding="0" cellspacing="0">
<tr><td style="font-size:20px;font-weight:bold;letter-spacing:4px;padding-bottom:40px;color:#ffffff">${site.wordmark}</td></tr>
<tr><td style="font-size:28px;line-height:1.2;font-weight:bold;padding-bottom:16px;color:#ffffff">${welcome}</td></tr>
<tr><td style="font-size:16px;line-height:1.6;color:#b3b3b3;padding-bottom:16px">${escapeHtml(step)}</td></tr>
<tr><td style="font-size:16px;line-height:1.6;color:#b3b3b3;padding-bottom:40px">${escapeHtml(next)}</td></tr>
<tr><td style="border-top:1px solid #292929;padding-top:24px;font-size:13px;line-height:1.6;color:#858585">${escapeHtml(removal)} <a href="${escapeHtml(removalUrl)}" style="color:#ffffff">Remove your details</a>.<br><br>${site.attribution}<br>${site.copyright}</td></tr>
</table></td></tr></table></body></html>`,
  };
}

export function contactNotification(input: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): EmailContent {
  const text = `From: ${input.name} <${input.email}>\nTopic: ${input.topic}\n\n${input.message}`;
  return {
    subject: `FitWit contact: ${input.topic}`,
    text,
    html: `<pre style="font-family:Arial,sans-serif;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
  };
}
