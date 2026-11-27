import type { Metadata } from "next";
import { CalendarCheck, Phone, Info } from "lucide-react";
import PageHero from "@/components/PageHero";
import PricingCards from "@/components/PricingCards";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { img } from "@/lib/images";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Upfront mobile notary pricing for visits, loan signings, hospital appointments and after-hours requests.",
};

const extras = [
  ["Additional notarized signature", "State-regulated fee per act"],
  ["Witness (each)", "$25"],
  ["Printing (non-loan documents)", "$0.25 per page"],
  ["Wait time beyond 20 minutes", "$15 per 15 minutes"],
  ["Hospital, jail or care facility", "+$25"],
  ["Cancellation within 1 hour of arrival", "Travel fee only"],
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Upfront pricing. No surprises at the door."
        accent={["surprises"]}
        intro="You receive a total quote when you book. Notarial fees follow state limits; travel and convenience fees are agreed with you before a notary leaves."
        image={img.docsTable}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/book" size="lg"><CalendarCheck className="h-5 w-5" /> Get my quote</Button>
          <Button href={site.phoneHref} variant="outline-light" size="lg"><Phone className="h-5 w-5" /> {site.phone}</Button>
        </div>
      </PageHero>

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <PricingCards />
          <Reveal className="mt-10 flex items-start gap-3 rounded-2xl bg-white/70 p-5 text-sm text-navy-900/70">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
            Prices shown are starting rates for the standard travel zone. Your exact total depends on distance, number of signatures, and time of day, and is confirmed before your appointment.
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="By service" title="Starting rates by service." accent={["service."]} />
            <Stagger className="mt-10 divide-y divide-navy-900/10 rounded-[28px] border border-navy-900/10 bg-white">
              {services.map((s) => (
                <StaggerItem key={s.slug} className="flex items-center justify-between gap-6 px-6 py-5">
                  <span>
                    <span className="block font-semibold text-navy-950">{s.title}</span>
                    <span className="text-sm text-navy-900/55">{s.short}</span>
                  </span>
                  <span className="shrink-0 font-display text-2xl text-teal-600">{s.from}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <div>
            <SectionHeading eyebrow="Add-ons" title="Extras, listed plainly." accent={["plainly."]} />
            <Stagger className="mt-10 divide-y divide-navy-900/10 rounded-[28px] bg-navy-950 text-white">
              {extras.map(([k, v]) => (
                <StaggerItem key={k} className="flex items-center justify-between gap-6 px-6 py-5">
                  <span className="text-white/80">{k}</span>
                  <span className="shrink-0 font-semibold text-gold-300">{v}</span>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal className="mt-6 text-sm text-navy-900/55">
              Payment by card, Apple Pay, Cash App, Zelle or cash. Invoicing available for title companies and businesses.
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
