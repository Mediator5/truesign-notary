import Image from "next/image";
import { Check, Home, Building2, Hospital, Coffee } from "lucide-react";
import SectionHeading from "../SectionHeading";
import Button from "../Button";
import { Reveal, Stagger, StaggerItem } from "../motion/Reveal";
import { ImageReveal, Parallax } from "../motion/Parallax";
import { img, unsplash } from "@/lib/images";

const places = [
  { icon: Home, t: "Your home" },
  { icon: Building2, t: "Your office" },
  { icon: Hospital, t: "Hospital or care facility" },
  { icon: Coffee, t: "A public spot you choose" },
];

export default function ComeToYou() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <ImageReveal className="relative h-[480px] md:h-[600px]">
            <Image src={unsplash(img.coupleCouch.id, 1400)} alt={img.coupleCouch.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </ImageReveal>
          <Parallax offset={50} className="absolute -bottom-10 -right-4 w-48 md:-right-10 md:w-60">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-[6px] border-cream shadow-2xl">
              <Image src={unsplash(img.notaryPortrait.id, 600)} alt={img.notaryPortrait.alt} fill sizes="240px" className="object-cover" />
            </div>
          </Parallax>
          <Reveal delay={0.3} className="absolute -left-2 top-8 rounded-2xl bg-white p-4 shadow-xl md:-left-8">
            <p className="font-display text-4xl text-navy-950">0</p>
            <p className="text-sm text-navy-900/60">trips to an office</p>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="We come to you"
            title="Sign at your kitchen table, not in a waiting room."
            accent={["kitchen", "table,"]}
            intro="Taking time off work, finding parking and waiting in line is not necessary. Your notary arrives prepared, verifies identity, walks you through every page and handles the official record."
          />
          <Stagger className="mt-8 grid grid-cols-2 gap-3">
            {places.map(({ icon: Icon, t }) => (
              <StaggerItem key={t} className="flex items-center gap-3 rounded-2xl border border-navy-900/10 bg-white p-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-600"><Icon className="h-5 w-5" /></span>
                <span className="text-sm font-semibold">{t}</span>
              </StaggerItem>
            ))}
          </Stagger>
          <Stagger as="ul" className="mt-8 space-y-3">
            {["Printing of e-documents included for loan signings", "Witnesses available for wills and real estate documents", "Text updates when your notary is on the way"].map((t) => (
              <StaggerItem as="li" key={t} className="flex items-start gap-3 text-navy-900/80">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-500 text-navy-950"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
                {t}
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="mt-9">
            <Button href="/book" variant="navy" size="lg">Schedule my visit</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
