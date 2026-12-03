import { NextResponse } from "next/server";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const subject = (body.subject ?? "").trim() || `Portfolio Inquiry from ${name}`;
    const message = (body.message ?? "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 5) {
      return NextResponse.json(
        { ok: false, error: "Please enter a message (at least 5 characters)." },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || "oyinjoe23@gmail.com";
    const senderEmail = process.env.BREVO_SENDER_EMAIL || toEmail;
    const senderName = `${name} (via Portfolio)`;

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; color: #111; line-height: 1.6; max-width: 600px;">
        <h2 style="margin-bottom: 12px; border-bottom: 1px solid #e5e5e5; padding-bottom: 8px;">New Portfolio Inquiry</h2>
        <p style="margin: 4px 0;"><strong>From:</strong> ${safeName} (&lt;${safeEmail}&gt;)</p>
        <p style="margin: 4px 0;"><strong>Subject:</strong> ${safeSubject}</p>
        <div style="margin-top: 16px; padding: 14px; background: #f7f7f7; border-left: 3px solid #000;">
          ${safeMessage}
        </div>
      </div>
    `;

    // Brevo Transactional Email REST API
    if (process.env.BREVO_API_KEY) {
      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
          "api-key": process.env.BREVO_API_KEY,
        },
        body: JSON.stringify({
          sender: { name: senderName, email: senderEmail },
          to: [{ email: toEmail, name: "Olanrewaju Joseph Oyinloye" }],
          replyTo: { email, name },
          subject: `[Portfolio] ${subject}`,
          textContent: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
          htmlContent,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("Brevo delivery failed:", res.status, errText);
        return NextResponse.json(
          { ok: false, error: "Email service rejected the message. Please verify your Brevo sender & key." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, delivered: true, mode: "brevo" });
    }

    // Fallback: record locally when BREVO_API_KEY is not configured yet
    try {
      const dataDir = path.join(process.cwd(), ".data");
      await mkdir(dataDir, { recursive: true });
      await appendFile(
        path.join(dataDir, "messages.jsonl"),
        JSON.stringify({
          timestamp: new Date().toISOString(),
          name,
          email,
          subject,
          message,
        }) + "\n",
        "utf8"
      );
    } catch (fsErr) {
      console.warn("Could not write fallback message log:", fsErr);
    }

    return NextResponse.json({
      ok: true,
      delivered: false,
      savedLocally: true,
      mode: "fallback",
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
