import { NextResponse } from "next/server";
import { MAIL_TO, sendMail, emailLayout, toText, rateLimited, clientIp, isEmail, clean } from "@/lib/mailer";
import { site } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (clean(body.website)) return NextResponse.json({ ok: true });
  if (rateLimited(clientIp(req))) {
    return NextResponse.json({ ok: false, error: `Too many requests. Please call ${site.phone}.` }, { status: 429 });
  }

  const d = {
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    phone: clean(body.phone, 30),
    topic: clean(body.topic, 80),
    message: clean(body.message, 4000),
  };

  if (!d.name || !d.email || !d.message) return NextResponse.json({ ok: false, error: "Please complete all required fields." }, { status: 422 });
  if (!isEmail(d.email)) return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });

  const rows: [string, string][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Topic", d.topic],
    ["Message", d.message],
  ];

  try {
    await sendMail({
      to: MAIL_TO,
      replyTo: d.email,
      subject: `Website message: ${d.topic || "General question"} – ${d.name}`,
      html: emailLayout("New website message", `${d.name} sent a message through the contact form.`, rows),
      text: toText("New website message", rows),
    });
    await sendMail({
      to: d.email,
      replyTo: MAIL_TO,
      subject: `Thanks for contacting ${site.name}`,
      html: emailLayout(
        "We received your message",
        `Thank you, ${d.name.split(" ")[0]}. We reply to most messages within a few business hours. For same-day appointments, calling is fastest.`,
        [["Your message", d.message]],
        `Call <a href="${site.phoneHref}" style="color:#17716c">${site.phone}</a> or <a href="${site.url}/book" style="color:#17716c">book online</a>.`
      ),
      text: `We received your message.\n\n${d.message}`,
    }).catch((e) => console.error("[contact] confirmation email failed", e));

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] send failed", e);
    return NextResponse.json({ ok: false, error: `We could not send your message. Please email ${site.email}.` }, { status: 500 });
  }
}
