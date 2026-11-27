"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ServiceIcon from "../ServiceIcon";
import SectionHeading from "../SectionHeading";
import { services } from "@/lib/content";
import { unsplash } from "@/lib/images";

function Card({ s, i }: { s: (typeof services)[number]; i: number }) {
  return (
    <Link
      href={`/services#${s.slug}`}
      className="group relative flex h-[460px] w-full shrink-0 flex-col overflow-hidden rounded-[28px] bg-navy-950 text-white md:h-[520px] md:w-[400px]"
    >
      <Image src={unsplash(s.image.id, 900)} alt={s.image.alt} fill sizes="(min-width:768px) 400px, 100vw" className="object-cover opacity-75 transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent" />
      <div className="relative flex items-start justify-between p-6">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 backdrop-blur"><ServiceIcon name={s.icon} className="h-6 w-6 text-gold-300" /></span>
        <span className="font-display text-5xl text-white/25">0{i + 1}</span>
      </div>
      <div className="relative mt-auto p-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">From {s.from}</p>
        <h3 className="mt-2 text-3xl font-medium">{s.title}</h3>
        <p className="mt-3 text-white/75">{s.short}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
          Learn more
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gold-500 text-navy-950 transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
        </span>
      </div>
    </Link>
  );
}

/** Pinned horizontal-scroll gallery on desktop; stacked cards on mobile. */
export default function ServicesScroller() {
  const target = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth + 64));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section className="bg-sand">
      {/* Desktop pinned version */}
      <div ref={target} className="relative hidden md:block" style={{ height: `calc(100vh + ${distance}px)` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="container-x mb-10 flex items-end justify-between gap-10">
            <SectionHeading eyebrow="What we notarize" title="One call covers almost any document." accent={["any"]} />
            <div className="hidden w-56 shrink-0 lg:block">
              <p className="mb-3 text-sm text-navy-900/60">Scroll to explore services</p>
              <div className="h-1 overflow-hidden rounded-full bg-navy-900/10">
                <motion.div style={{ width: progress }} className="h-full rounded-full bg-teal-500" />
              </div>
            </div>
          </div>
          <motion.div ref={track} style={{ x }} className="flex gap-6 pl-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-8">
            {services.map((s, i) => <Card key={s.slug} s={s} i={i} />)}
          </motion.div>
        </div>
      </div>

      {/* Mobile stacked version */}
      <div className="container-x py-20 md:hidden">
        <SectionHeading eyebrow="What we notarize" title="One call covers almost any document." accent={["any"]} />
        <div className="mt-10 grid gap-5">
          {services.map((s, i) => (
            <motion.div key={s.slug} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <Card s={s} i={i} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
