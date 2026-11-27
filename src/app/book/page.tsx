import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Phone, Clock, ShieldCheck, BadgeCheck, Star, Mail } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import SplitText from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { img, unsplash } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Mobile Notary",
  description: `Request a same-day mobile notary appointment anywhere in the ${site.region}. Confirmation ${site.responseTime}.`,
};

export default function BookPage() {
  return (
    <section className="relative overflow-hidden bg-cream pb-24 pt-12 md:pt-16">
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blush blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-teal-50 blur-3xl" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <aside>
          <Reveal><span className="eyebrow">Book online · 60 seconds</span></Reveal>
          <h1 className="mt-5 text-4xl font-medium leading-[1.05] text-navy-950 md:text-6xl">
            <SplitText text="Request your notary appointment." accent={["notary"]} accentClassName="italic text-teal-600" immediate />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-5 text-lg text-navy-900/70">Send your details and a notary will contact you {site.responseTime} during business hours to confirm the time and price.</p>
          </Reveal>

          <Reveal delay={0.4} className="mt-8 space-y-3">
            {[
              { icon: Clock, t: "Same-day, evening & weekend slots" },
              { icon: ShieldCheck, t: "Bonded, insured, background-checked" },
              { icon: BadgeCheck, t: "Price confirmed before we travel" },
            ].map(({ icon: Icon, t }) => (
              <p key={t} className="flex items-center gap-3 font-medium text-navy-950">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-teal-600 shadow-sm"><Icon className="h-4 w-4" /></span>
                {t}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.5} className="mt-10 overflow-hidden rounded-[28px] bg-navy-950 text-white">
            <div className="relative h-44">
              <Image src={unsplash(img.notaryWhiteShirt.id, 900)} alt={img.notaryWhiteShirt.alt} fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover object-top opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent" />
            </div>
            <div className="p-6 pt-2">
              <div className="flex gap-0.5 text-gold-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <p className="mt-3 font-display text-xl">Prefer to talk it through?</p>
              <p className="mt-1 text-sm text-white/65">Urgent requests are fastest by phone.</p>
              <a href={site.phoneHref} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-gold-500 py-3.5 font-semibold text-navy-950"><Phone className="h-4 w-4" /> Call {site.phone}</a>
              <a href={`mailto:${site.email}`} className="mt-3 flex items-center justify-center gap-2 text-sm text-white/70 hover:text-white"><Mail className="h-4 w-4" /> {site.email}</a>
            </div>
          </Reveal>
        </aside>

        <Reveal delay={0.2} y={50}>
          <Suspense fallback={<div className="h-[640px] animate-pulse rounded-[28px] bg-white" />}>
            <BookingForm />
          </Suspense>
        </Reveal>
      </div>
    </section>
  );
}
