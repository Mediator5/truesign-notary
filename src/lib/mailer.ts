import nodemailer from "nodemailer";

/** Recipient for every website form submission. */
export const MAIL_TO = process.env.MAIL_TO || "info@domainname.com";

const configured = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;
function getTransport() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

type Mail = { to: string; subject: string; html: string; text: string; replyTo?: string };

export async function sendMail(mail: Mail) {
  if (!configured()) {
    if (process.env.NODE_ENV !== "production") {
      // Development fallback: show the email in the terminal so forms can be tested without SMTP.
      console.info(`\n[mail:dev] SMTP not configured. Would send to ${mail.to}\nSubject: ${mail.subject}\n${mail.text}\n`);
      return;
    }
    throw new Error("Email is not configured. Set SMTP_HOST, SMTP_USER and SMTP_PASS.");
  }
  await getTransport().sendMail({
    from: process.env.MAIL_FROM || `TrueSign Notary <${process.env.SMTP_USER}>`,
    ...mail,
  });
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

/** Branded HTML email wrapper. */
export function emailLayout(title: string, intro: string, rows: [string, string][], footer = "") {
  const tr = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;border-bottom:1px solid #eee;color:#6b7280;font-size:13px;width:38%;vertical-align:top">${escapeHtml(k)}</td><td style="padding:10px 14px;border-bottom:1px solid #eee;color:#0b1426;font-size:14px;font-weight:600;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;background:#fbf8f3;font-family:Arial,Helvetica,sans-serif">
  <div style="max-width:620px;margin:0 auto;padding:28px 16px">
    <div style="background:#0b1426;border-radius:16px 16px 0 0;padding:22px 26px">
      <span style="display:inline-block;background:#e2a93b;color:#0b1426;border-radius:8px;padding:4px 10px;font-weight:700;font-size:12px;letter-spacing:1px">TRUESIGN NOTARY</span>
      <h1 style="color:#fff;font-size:22px;margin:14px 0 0">${escapeHtml(title)}</h1>
    </div>
    <div style="background:#fff;border-radius:0 0 16px 16px;padding:24px 26px">
      <p style="color:#374151;font-size:15px;line-height:1.6;margin:0 0 18px">${escapeHtml(intro)}</p>
      <table style="width:100%;border-collapse:collapse;border:1px solid #eee;border-radius:10px">${tr}</table>
      ${footer ? `<p style="color:#6b7280;font-size:13px;line-height:1.6;margin:20px 0 0">${footer}</p>` : ""}
    </div>
  </div></body></html>`;
}

export const toText = (title: string, rows: [string, string][]) =>
  `${title}\n\n${rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n")}`;

// Simple in-memory rate limiter (per server instance).
const hits = new Map<string, number[]>();
export function rateLimited(ip: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  return list.length > max;
}

export const clientIp = (req: Request) =>
  req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
export const isPhone = (s: string) => s.replace(/\D/g, "").length >= 10;
export const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
