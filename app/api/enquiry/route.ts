import { NextResponse } from "next/server";
import { getEnv } from "@/lib/server/env";
import { sha256 } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });
const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return bad("Invalid request");
  }
  if (clip(b.website, 100)) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const name = clip(b.name, 120);
  const phone = clip(b.phone, 30);
  const email = clip(b.email, 200);
  const service = clip(b.service, 200);
  const message = clip(b.message, 3000);
  const pagePath = clip(b.page_path, 300);
  if (!name || !phone || !service || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !/^[+\d][\d\s()-]{6,}$/.test(phone)) {
    return bad("Please check your name, phone, email and service.");
  }

  const env = await getEnv();
  const ip = req.headers.get("cf-connecting-ip") ?? "unknown";

  if (env.TURNSTILE_SECRET_KEY) {
    const fd = new FormData();
    fd.set("secret", env.TURNSTILE_SECRET_KEY);
    fd.set("response", clip(b.turnstile, 4096));
    fd.set("remoteip", ip);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: fd });
    const j = (await r.json()) as { success?: boolean };
    if (!j.success) return bad("Spam check failed. Please try again.", 403);
  }

  const ipHash = await sha256(ip);
  const recent = await env.DB.prepare(
    "SELECT COUNT(*) AS n FROM enquiries WHERE ip_hash = ? AND created_at > datetime('now','-1 hour')",
  )
    .bind(ipHash)
    .first<{ n: number }>();
  if ((recent?.n ?? 0) >= 5) return bad("Too many enquiries. Please try again later.", 429);

  await env.DB.prepare(
    "INSERT INTO enquiries (name, phone, email, service, message, page_path, ip_hash) VALUES (?,?,?,?,?,?,?)",
  )
    .bind(name, phone, email, service, message, pagePath, ipHash)
    .run();

  if (env.RESEND_API_KEY && env.NOTIFY_TO) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: env.NOTIFY_FROM ?? "ARKCA Website <onboarding@resend.dev>",
          to: env.NOTIFY_TO.split(",").map((s) => s.trim()),
          reply_to: email,
          subject: `New enquiry: ${service} - ${name}`,
          html: `<p><b>${esc(name)}</b><br>${esc(phone)}<br>${esc(email)}</p><p>Service: ${esc(service)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p><p>Page: ${esc(pagePath)}</p>`,
        }),
      });
    } catch {
      /* the enquiry is already saved; a mail failure must not fail the visitor */
    }
  }
  return NextResponse.json({ ok: true });
}
