import type { Metadata } from "next";
import { Phone, Mail, MessageSquare, Clock, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call, text or email ${site.name}. Same-day mobile notary service across the ${site.region}.`,
};

export default function ContactPage() {
  const cards = [
    { icon: Phone, title: "Call", value: site.phone, href: site.phoneHref, note: "Fastest for same-day requests" },
    { icon: MessageSquare, title: "Text", value: site.phone, href: site.sms, note: "Send a photo of your documents" },
    { icon: Mail, title: "Email", value: site.email, href: `mailto:${site.email}`, note: "Quotes, partnerships, invoices" },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a real notary, not a call center."
        accent={["real"]}
        intro="Questions about a document, a quote for a title company, or a hospital visit tonight: we are glad to help."
        image={img.agentWoman}
      />

      <section className="relative -mt-14 pb-10">
        <Stagger className="container-x grid gap-4 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, value, href, note }) => (
            <StaggerItem key={title}>
              <a href={href} className="group flex h-full items-center gap-4 rounded-[24px] bg-white p-6 shadow-[0_30px_60px_-35px_rgba(11,20,38,0.5)] ring-1 ring-navy-900/5 transition hover:-translate-y-1">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-teal-500 text-white transition group-hover:bg-gold-500 group-hover:text-navy-950"><Icon className="h-6 w-6" /></span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-navy-900/50">{title}</span>
                  <span className="block font-semibold text-navy-950">{value}</span>
                  <span className="text-sm text-navy-900/55">{note}</span>
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Reveal><span className="eyebrow">Send a message</span></Reveal>
            <Reveal delay={0.1}><h2 className="mt-5 text-4xl font-medium text-navy-950 md:text-5xl">We reply within a few hours.</h2></Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 text-lg text-navy-900/70">Messages go straight to {site.email}. For appointments today, please call or use the booking form so we can schedule a notary right away.</p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8 space-y-4">
              {site.hours.map((h) => (
                <p key={h.days} className="flex items-center gap-3"><Clock className="h-5 w-5 text-teal-600" /><span className="w-40 font-semibold text-navy-950">{h.days}</span><span className="text-navy-900/70">{h.time}</span></p>
              ))}
              <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-teal-600" /><span className="text-navy-900/70">Mobile service across the {site.region}</span></p>
            </Reveal>
          </div>
          <Reveal delay={0.15}><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}
