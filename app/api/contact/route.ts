import { NextResponse } from "next/server";

// Sends contact form messages through Resend (https://resend.com).
// Set RESEND_API_KEY and CONTACT_TO in Vercel → Project → Settings → Environment Variables.
// Optional: CONTACT_FROM (a sender on a domain you verified in Resend).

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots fill the hidden field; pretend success.
  if (typeof body.company === "string" && body.company.length > 0) return NextResponse.json({ ok: true });

  const name = String(body.name ?? "").trim().slice(0, 100);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const topic = String(body.topic ?? "").trim().slice(0, 60);
  const message = String(body.message ?? "").trim().slice(0, 4000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return NextResponse.json({ error: "Add your name, a valid email and a message of at least 10 characters." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) {
    return NextResponse.json(
      { error: "This form isn't connected yet. Email prem.explore@gmail.com directly." },
      { status: 503 }
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Portfolio: ${topic} from ${name}`,
      html: `<p><b>${esc(name)}</b> (${esc(email)})</p><p>Topic: ${esc(topic)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "The message didn't send. Email prem.explore@gmail.com directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
