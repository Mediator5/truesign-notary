import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, HeartHandshake, Clock, BadgeCheck, CalendarCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Stats from "@/components/home/Stats";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ImageReveal, Parallax } from "@/components/motion/Parallax";
import { img, unsplash } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Meet the certified mobile notaries behind ${site.name}, serving families, hospitals and title companies across the ${site.region}.`,
};

const values = [
  { icon: ShieldCheck, title: "Accuracy first", body: "Every signature, date and seal is reviewed before we leave. Rejected packages cost clients time and money, so we check twice." },
  { icon: HeartHandshake, title: "Patience with people", body: "Many signings happen during stressful moments: a hospital stay, a move, a loss. We slow down and explain each step clearly." },
  { icon: Clock, title: "Respect for your time", body: "Real arrival windows, text updates on the way, and appointments that fit around work, school and visiting hours." },
  { icon: BadgeCheck, title: "Verified professionals", body: "Commissioned notaries, background-screened, bonded and insured, with signing agent certification for loan work." },
];

// PLACEHOLDER team. Replace names, photos and bios with your actual notaries.
const team = [
  { name: "Founder & Lead Notary", role: "NNA Certified Signing Agent", image: img.notaryPortrait },
  { name: "Senior Loan Signing Agent", role: "Refinance & purchase closings", image: img.agentMan },
  { name: "Hospital & Estate Specialist", role: "Bedside and care-facility visits", image: img.notaryWhiteShirt },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About TrueSign"
        title="Notaries who treat your signature like it matters."
        accent={["matters."]}
        intro={`${site.name} was founded on a simple observation: people need notaries at inconvenient times and in inconvenient places. We built a service around that reality.`}
        image={img.notaryDesk}
      />

      <section className="py-24 md:py-32">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <ImageReveal className="relative h-[520px] md:h-[620px]">
              <Image src={unsplash(img.notaryPortrait.id, 1200)} alt={img.notaryPortrait.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-top" />
            </ImageReveal>
            <Parallax offset={40} className="absolute -bottom-8 -right-4 md:-right-10">
              <div className="rounded-2xl bg-navy-950 p-6 text-white shadow-2xl">
                <p className="font-display text-4xl text-gold-400">7 days</p>
                <p className="text-sm text-white/70">a week, early to late</p>
              </div>
            </Parallax>
          </div>
          <div>
            <SectionHeading eyebrow="Our story" title="Built for the moments offices are closed." accent={["closed."]} />
            <Reveal delay={0.15} className="mt-6 space-y-5 text-lg leading-relaxed text-navy-900/70">
              <p>
                A refinance that must be signed tonight. A parent in the hospital who needs a power of attorney. A seller who moved across the country before closing. These situations rarely fit inside a 9-to-5 window or a bank lobby.
              </p>
              <p>
                TrueSign brings a commissioned notary to wherever the signer is, with the preparation of a closing office and the courtesy of a neighbor. Title companies trust us with their packages; families trust us with their most personal documents.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="mt-8">
              <Button href="/book" variant="navy" size="lg"><CalendarCheck className="h-5 w-5" /> Book with us</Button>
            </Reveal>
          </div>
        </div>
      </section>

      <Stats />

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeading center eyebrow="What we stand for" title="Four commitments on every appointment." accent={["every"]} />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title} className="rounded-[28px] bg-white p-7 transition-transform duration-500 hover:-translate-y-2">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-500/15 text-gold-600"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-6 text-xl font-medium text-navy-950">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-navy-900/70">{body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="The team" title="The people who show up." accent={["show", "up."]} />
          <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
            {team.map((t) => (
              <StaggerItem key={t.name} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
                  <Image src={unsplash(t.image.id, 800)} alt={t.image.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover object-top transition-transform duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-6 pt-20 text-white">
                    <p className="text-lg font-semibold">{t.name}</p>
                    <p className="text-sm text-white/75">{t.role}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection />
    </>
  );
}
