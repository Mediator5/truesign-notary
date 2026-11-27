import type { Metadata } from "next";
import Image from "next/image";
import { Check, CalendarCheck, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";
import ServiceIcon from "@/components/ServiceIcon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/Parallax";
import SplitText from "@/components/motion/SplitText";
import Marquee from "@/components/Marquee";
import { services } from "@/lib/content";
import { img, unsplash } from "@/lib/images";
import { site, trustPoints } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mobile Notary Services",
  description: `Loan signings, real estate closings, power of attorney, hospital visits and business notarizations across the ${site.region}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Notary services that travel to you."
        accent={["travel"]}
        intro="From a single affidavit to a 120-page refinance package, every appointment is handled by a commissioned notary who checks the details twice."
        image={img.businessSigning}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/book" size="lg"><CalendarCheck className="h-5 w-5" /> Book a service</Button>
          <Button href={site.phoneHref} variant="outline-light" size="lg"><Phone className="h-5 w-5" /> {site.phone}</Button>
        </div>
      </PageHero>

      <Marquee items={trustPoints} dark />

      <section className="py-20 md:py-28">
        <div className="container-x space-y-24 md:space-y-36">
          {services.map((s, i) => (
            <article id={s.slug} key={s.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <ImageReveal className="relative h-[380px] md:h-[520px]">
                  <Image src={unsplash(s.image.id, 1400)} alt={s.image.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </ImageReveal>
              </div>
              <div>
                <Reveal>
                  <span className="inline-flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-600"><ServiceIcon name={s.icon} className="h-6 w-6" /></span>
                    <span className="text-sm font-bold uppercase tracking-[0.16em] text-gold-600">From {s.from}</span>
                  </span>
                </Reveal>
                <h2 className="mt-5 text-4xl font-medium text-navy-950 md:text-5xl"><SplitText text={s.title} /></h2>
                <Reveal delay={0.15}><p className="mt-5 text-lg leading-relaxed text-navy-900/70">{s.body}</p></Reveal>
                <Reveal delay={0.25} className="mt-7 rounded-2xl border border-navy-900/10 bg-white p-6">
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-navy-950">What to have ready</p>
                  <Stagger as="ul" className="mt-4 space-y-3">
                    {s.bring.map((b) => (
                      <StaggerItem as="li" key={b} className="flex items-start gap-3 text-navy-900/80">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-500 text-navy-950"><Check className="h-3 w-3" strokeWidth={3} /></span>
                        {b}
                      </StaggerItem>
                    ))}
                  </Stagger>
                </Reveal>
                <Reveal delay={0.3} className="mt-7 flex flex-wrap gap-3">
                  <Button href={`/book?service=${encodeURIComponent(s.title)}`} variant="navy">Book {s.title.toLowerCase()}</Button>
                  <Button href={site.phoneHref} variant="outline">Ask a question</Button>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
