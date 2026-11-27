import Image from "next/image";
import { Phone, CalendarCheck, ShieldCheck, Clock } from "lucide-react";
import Button from "./Button";
import Magnetic from "./motion/Magnetic";
import SplitText from "./motion/SplitText";
import { Reveal } from "./motion/Reveal";
import { Parallax } from "./motion/Parallax";
import { img, unsplash } from "@/lib/images";
import { site } from "@/lib/site";

export default function CTASection({
  title = "Need something notarized today?",
  accent = ["today?"],
  intro = "Tell us where you are and when you are free. A commissioned notary will confirm your appointment, usually within 15 minutes.",
}: {
  title?: string;
  accent?: string[];
  intro?: string;
}) {
  return (
    <section className="container-x py-20 md:py-28">
      <div className="grain relative isolate overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-16 text-white sm:px-12 md:py-20 lg:px-16">
        <Parallax className="absolute inset-0 -z-20" offset={60}>
          <div className="relative h-[130%] w-full -translate-y-[12%]">
            <Image src={unsplash(img.keysDoor.id, 2000)} alt="" fill sizes="100vw" className="object-cover opacity-30" />
          </div>
        </Parallax>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/40" />
        <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-gold-500/25 blur-[100px]" />

        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-4xl font-medium leading-[1.05] md:text-6xl">
              <SplitText text={title} accent={accent} accentClassName="italic text-gold-400" />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-xl text-lg text-white/75">{intro}</p>
            </Reveal>
            <Reveal delay={0.35} className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Button href="/book" size="lg"><CalendarCheck className="h-5 w-5" /> Book an Appointment</Button>
              </Magnetic>
              <Magnetic>
                <Button href={site.phoneHref} variant="outline-light" size="lg"><Phone className="h-5 w-5" /> {site.phone}</Button>
              </Magnetic>
            </Reveal>
          </div>
          <Reveal delay={0.3} className="grid gap-3">
            {[
              { icon: Clock, t: "Same-day & after-hours", d: "7 days a week, early and late" },
              { icon: ShieldCheck, t: "Bonded, insured, background-checked", d: "Commissioned notaries only" },
              { icon: CalendarCheck, t: "Upfront pricing", d: "Confirmed before we travel" },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-500/15 text-gold-300"><Icon className="h-5 w-5" /></span>
                <span>
                  <span className="block font-semibold text-white">{t}</span>
                  <span className="text-sm text-white/60">{d}</span>
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
