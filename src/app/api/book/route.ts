import { NextResponse } from "next/server";
import { MAIL_TO, sendMail, emailLayout, toText, rateLimited, clientIp, isEmail, isPhone, clean } from "@/lib/mailer";
import { site } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  if (rateLimited(clientIp(req))) {
    return NextResponse.json({ ok: false, error: `Too many requests. Please call ${site.phone}.` }, { status: 429 });
  }

  const d = {
    service: clean(body.service, 100),
    signers: clean(body.signers, 10),
    witnesses: clean(body.witnesses, 20),
    documents: clean(body.documents, 500),
    date: clean(body.date, 20),
    time: clean(body.time, 60),
    locationType: clean(body.locationType, 60),
    address: clean(body.address, 200),
    city: clean(body.city, 80),
    zip: clean(body.zip, 10),
    name: clean(body.name, 120),
    phone: clean(body.phone, 30),
    email: clean(body.email, 160),
    contactPref: clean(body.contactPref, 20),
    notes: clean(body.notes, 2000),
  };

  const missing = (["service", "date", "time", "address", "city", "zip", "name", "phone", "email"] as const).filter((k) => !d[k]);
  if (missing.length) return NextResponse.json({ ok: false, error: "Please complete all required fields." }, { status: 422 });
  if (!isEmail(d.email)) return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
  if (!isPhone(d.phone)) return NextResponse.json({ ok: false, error: "Please enter a valid phone number." }, { status: 422 });

  const rows: [string, string][] = [
    ["Service", d.service],
    ["Date", d.date],
    ["Time window", d.time],
    ["Location type", d.locationType],
    ["Address", `${d.address}, ${d.city} ${d.zip}`],
    ["Signers", d.signers],
    ["Witnesses needed", d.witnesses],
    ["Documents", d.documents],
    ["Name", d.name],
    ["Phone", d.phone],
    ["Email", d.email],
    ["Preferred contact", d.contactPref],
    ["Notes", d.notes],
  ];

  try {
    await sendMail({
      to: MAIL_TO,
      replyTo: d.email,
      subject: `New booking: ${d.service} on ${d.date} (${d.city})`,
      html: emailLayout("New appointment request", `${d.name} requested a mobile notary appointment through the website.`, rows),
      text: toText("New appointment request", rows),
    });

    // Confirmation to the client (non-blocking failure).
    await sendMail({
      to: d.email,
      replyTo: MAIL_TO,
      subject: `We received your request – ${site.name}`,
      html: emailLayout(
        "Your request is in",
        `Thank you, ${d.name.split(" ")[0]}. A notary will contact you ${site.responseTime} during business hours to confirm your appointment. Here is a copy of your request:`,
        rows.slice(0, 8),
        `Need to change something or in a hurry? Call <a href="${site.phoneHref}" style="color:#17716c">${site.phone}</a> or reply to this email.`
      ),
      text: toText("Your request is in", rows.slice(0, 8)),
    }).catch((e) => console.error("[book] confirmation email failed", e));

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[book] send failed", e);
    return NextResponse.json({ ok: false, error: `We could not send your request. Please call ${site.phone}.` }, { status: 500 });
  }
}
