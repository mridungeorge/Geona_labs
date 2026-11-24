import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";
import { SITE } from "@/src/config/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

const json = (body: unknown, status: number, headers?: Record<string, string>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

/** Header values must be single-line. */
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function POST(request: NextRequest) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Unsupported request." }, 415);
  }

  const limited = rateLimit(`contact:${clientIp(request)}`, LIMIT, WINDOW_MS);
  if (!limited.ok) {
    return json(
      { error: "Too many messages. Please try again later." },
      429,
      { "Retry-After": String(limited.retryAfterSec) },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: "Message too large." }, 413);

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fields[key] ??= issue.message;
    }
    return json({ error: "Please check the highlighted fields.", fields }, 422);
  }

  const data = parsed.data;

  // Honeypot: bots fill the hidden field. Pretend success so they do not adapt.
  if (data.website) return json({ ok: true }, 200);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is not set");
    return json({ error: "The contact form is temporarily unavailable." }, 503);
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: oneLine(`${SITE.name} enquiry from ${data.name}`).slice(0, 200),
      text: [
        `Name: ${oneLine(data.name)}`,
        `Email: ${data.email}`,
        `Organisation: ${oneLine(data.organisation) || "-"}`,
        `Needs: ${data.engagement || "-"}`,
        "",
        data.message,
      ].join("\n"),
    });
    if (error) {
      console.error("[contact] Resend rejected the message:", error.name, error.message);
      return json({ error: "We could not send your message. Please try again." }, 502);
    }
  } catch (err) {
    console.error("[contact] Resend request failed:", err instanceof Error ? err.message : err);
    return json({ error: "We could not send your message. Please try again." }, 502);
  }

  return json({ ok: true }, 200);
}
