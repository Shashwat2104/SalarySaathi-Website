"use server";

import { headers } from "next/headers";
import { contactEmail, validateContact, type ContactState } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// shortcut: each server process counts alone, forgets on restart and trusts x-forwarded-for. Use a shared store if spam gets through.
const attempts = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, times] of attempts) {
    if (now - times[times.length - 1] > WINDOW_MS) attempts.delete(key);
  }
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  attempts.set(ip, [...recent, now]);
  return false;
}

export async function sendContact(_previous: ContactState, form: FormData): Promise<ContactState> {
  const { values, errors, contact } = validateContact(form);
  if (!contact) return { status: "invalid", values, errors };

  const failed = (message: string): ContactState => ({ status: "failed", message, values, errors: {} });
  const notSent = "Your message was not sent. The form has a problem right now.";

  // Honeypot: people cannot see this field. The reply stays honest in case a browser filled it.
  if (form.get("website")) return failed(notSent);

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_URL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.error("Contact form: RESEND_API_KEY, CONTACT_FROM_EMAIL or CONTACT_TO_EMAIL is missing.");
    return failed(notSent);
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return failed("Your message was not sent. Too many messages came from your connection. Wait 10 minutes and try again.");

  try {
    const response = await fetch(RESEND_API_URL || "https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
        // Resend rejects requests that have no User-Agent.
        "User-Agent": "salarysaathi-website/1.0",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: [contact.email],
        ...contactEmail(contact),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      // Log the status only. The response body can repeat personal data.
      console.error(`Contact form: the email provider returned status ${response.status}.`);
      return failed(notSent);
    }
  } catch (error) {
    console.error(`Contact form: the email request failed (${error instanceof Error ? error.name : "unknown"}).`);
    return failed("We could not confirm that your message was sent.");
  }

  return { status: "sent", values, errors: {} };
}
