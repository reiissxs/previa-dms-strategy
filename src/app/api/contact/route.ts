import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact-schema";

export const runtime = "nodejs";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Limite simples por IP (por instância)
const hits = new Map<string, { n: number; t: number }>();
function rateLimited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 10 * 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n++;
  return h.n > 5;
}

export async function POST(req: Request) {
  let data: Partial<ContactPayload>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  // honeypot: bots preenchem o campo oculto — responde sem enviar
  if (data.website) return NextResponse.json({ ok: true });

  const errors = validateContact(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "validation", errors }, { status: 422 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const d = Object.fromEntries(
    Object.entries(data).map(([k, v]) => [k, String(v ?? "").trim().slice(0, 3000)]),
  ) as unknown as ContactPayload;

  const RESEND = process.env.RESEND_API_KEY;
  const FROM = process.env.CONTACT_FROM_EMAIL;
  const TO = process.env.CONTACT_TO_EMAIL;
  const WEBHOOK = process.env.CONTACT_WEBHOOK_URL;

  if (!(RESEND && FROM && TO) && !WEBHOOK) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Nome", d.name],
    ["Empresa", d.company],
    ["Telefone/WhatsApp", d.phone],
    ["E-mail", d.email],
    ["Cidade/Estado", d.city],
    ["Serviço de interesse", d.service],
    ["Descrição do projeto", d.message],
  ];

  try {
    if (RESEND && FROM && TO) {
      const html = `<h2 style="font-family:sans-serif">Nova solicitação de orçamento — site DMS Strategy</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top">${k}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
        .join("")}</table>`;
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: FROM,
          to: TO.split(",").map((s) => s.trim()),
          reply_to: d.email,
          subject: `Orçamento — ${d.company} (${d.service})`,
          html,
          text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
        }),
      });
      if (!r.ok) throw new Error(`resend_${r.status}`);
    }
    if (WEBHOOK) {
      const r = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "site-dms-strategy", submittedAt: new Date().toISOString(), ...d, website: undefined }),
      });
      if (!r.ok) throw new Error(`webhook_${r.status}`);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] falha no envio", err);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}
