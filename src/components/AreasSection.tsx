import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem, Reveal } from "./motion/Reveal";
import { Parallax } from "./motion/Parallax";
import { areas } from "@/lib/content";
import { img, unsplash } from "@/lib/images";
import { site } from "@/lib/site";

export default function AreasSection({ full = false }: { full?: boolean }) {
  const list = full ? areas : areas.filter((a) => a.featured);
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Service areas"
            title={`Mobile notary service across the ${site.city} metro.`}
            accent={[site.city]}
            intro="We travel throughout the metro area every day. If your city is not listed, call us: we regularly accept appointments outside our standard radius."
          />
          <Stagger className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {list.map((a) => (
              <StaggerItem key={a.city}>
                <Link href={`/book?city=${encodeURIComponent(a.city)}`} className="group flex items-center gap-2 rounded-xl border border-navy-900/10 bg-white px-4 py-3 transition hover:border-teal-500 hover:shadow-md">
                  <MapPin className="h-4 w-4 shrink-0 text-teal-600 transition group-hover:scale-125" />
                  <span>
                    <span className="block text-sm font-semibold text-navy-950">{a.city}</span>
                    <span className="block text-xs text-navy-900/50">{a.county} County</span>
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          {!full && (
            <Reveal delay={0.2} className="mt-8">
              <Link href="/service-areas" className="group inline-flex items-center gap-2 font-semibold text-teal-600">
                See all {areas.length} service areas <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </Reveal>
          )}
        </div>

        <div className="relative h-[460px] overflow-hidden rounded-[32px] md:h-[560px]">
          <Parallax className="absolute inset-0" offset={70}>
            <div className="relative -mt-[10%] h-[120%] w-full">
              <Image src={unsplash(img.skyline.id, 1600)} alt={img.skyline.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            </div>
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
          {/* pulsing map pins */}
          {[
            { l: "22%", t: "30%" },
            { l: "58%", t: "22%" },
            { l: "70%", t: "52%" },
            { l: "36%", t: "58%" },
          ].map((p, i) => (
            <span key={i} className="absolute" style={{ left: p.l, top: p.t }}>
              <span className="absolute -inset-3 animate-pulse-ring rounded-full bg-gold-400" style={{ animationDelay: `${i * 0.5}s` }} />
              <span className="relative block h-4 w-4 rounded-full border-[3px] border-white bg-gold-500 shadow-lg" />
            </span>
          ))}
          <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 p-5 backdrop-blur">
            <p className="text-sm font-semibold text-navy-950">Typical arrival window</p>
            <p className="mt-1 text-sm text-navy-900/65">Within 60–90 minutes inside the Perimeter, 2 hours for outer suburbs.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
