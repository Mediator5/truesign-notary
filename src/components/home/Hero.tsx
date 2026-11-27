"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CalendarCheck, Phone, Star, Navigation, ShieldCheck } from "lucide-react";
import Button from "../Button";
import Magnetic from "../motion/Magnetic";
import SplitText from "../motion/SplitText";
import QuickBook from "./QuickBook";
import { img, unsplash } from "@/lib/images";
import { site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yMain = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const ySmall = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-cream pb-16 pt-10 md:pb-24 md:pt-16">
      {/* soft background shapes */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-blush blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-teal-50 blur-3xl" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="eyebrow">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
            </span>
            Available today · {site.region}
          </motion.div>

          <h1 className="mt-6 text-[2.75rem] font-medium leading-[1.02] text-navy-950 sm:text-6xl lg:text-[4.6rem]">
            <SplitText text="A trusted notary at your door, today." accent={["today"]} accentClassName="italic text-teal-600" immediate delay={0.1} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-navy-900/70"
          >
            Certified mobile notaries and loan signing agents who come to your home, office, hospital room or closing table. Same-day, evening and weekend appointments with upfront pricing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <Button href="/book" size="lg"><CalendarCheck className="h-5 w-5" /> Book Same-Day</Button>
            </Magnetic>
            <Magnetic>
              <Button href={site.phoneHref} variant="navy" size="lg"><Phone className="h-5 w-5" /> {site.phone}</Button>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.95 }}
            className="mt-9 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[img.notaryDesk, img.seniorCouple, img.agentMan, img.coupleKitchen].map((p) => (
                <span key={p.id} className="relative h-11 w-11 overflow-hidden rounded-full ring-[3px] ring-cream">
                  <Image src={unsplash(p.id, 120)} alt="" fill sizes="44px" className="object-cover" />
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-gold-500">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                <span className="ml-2 text-sm font-bold text-navy-950">4.9/5</span>
              </div>
              <p className="text-sm text-navy-900/60">Rated by homeowners, families & title teams</p>
            </div>
          </motion.div>
        </div>

        {/* Image collage */}
        <div className="relative mx-auto h-[520px] w-full max-w-[560px] sm:h-[600px]">
          <motion.div
            style={{ y: yMain }}
            initial={{ clipPath: "inset(100% 0% 0% 0% round 32px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
            transition={{ duration: 1.3, delay: 0.2, ease }}
            className="absolute right-0 top-0 h-[78%] w-[82%] overflow-hidden rounded-[32px] bg-navy-100 shadow-[0_40px_80px_-30px_rgba(11,20,38,0.45)]"
          >
            <motion.div initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 1.8, delay: 0.2, ease }} className="relative h-full w-full">
              <Image src={unsplash(img.familyKitchen.id, 1400)} alt={img.familyKitchen.alt} fill priority sizes="(min-width:1024px) 460px, 80vw" className="object-cover" />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: ySmall }}
            initial={{ opacity: 0, y: 60, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 1.1, delay: 0.7, ease }}
            className="absolute bottom-0 left-0 h-[48%] w-[50%] overflow-hidden rounded-[28px] bg-blush border-[6px] border-cream shadow-[0_30px_60px_-25px_rgba(11,20,38,0.5)]"
          >
            <Image src={unsplash(img.driverSmiling.id, 900)} alt={img.driverSmiling.alt} fill priority sizes="280px" className="object-cover" />
          </motion.div>

          {/* ETA card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease }}
            className="absolute bottom-[14%] right-0 w-[240px] animate-float rounded-2xl bg-white/95 p-4 shadow-[0_24px_50px_-20px_rgba(11,20,38,0.35)] backdrop-blur sm:right-[-12px]"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-teal-50 text-teal-600"><Navigation className="h-5 w-5" /></span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-900/50">Notary en route</p>
                <p className="font-semibold text-navy-950">Arriving in 32 min</p>
              </div>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-navy-100">
              <motion.div initial={{ width: "8%" }} animate={{ width: "68%" }} transition={{ duration: 2.4, delay: 1.5, ease }} className="h-full rounded-full bg-gradient-to-r from-teal-500 to-gold-500" />
            </div>
          </motion.div>

          {/* Rotating seal */}
          <motion.div style={{ rotate }} className="absolute left-[6%] top-[6%] hidden sm:block">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, type: "spring", stiffness: 180, damping: 14 }} className="relative grid h-32 w-32 place-items-center rounded-full bg-navy-950 text-white shadow-xl">
              <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite]" aria-hidden>
                <defs><path id="seal" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
                <text fontSize="10.5" letterSpacing="3.2" fill="#f3cf86" fontWeight="600">
                  <textPath href="#seal">CERTIFIED • BONDED • INSURED •</textPath>
                </text>
              </svg>
              <ShieldCheck className="h-9 w-9 text-gold-400" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="container-x relative mt-14 md:mt-20">
        <QuickBook />
      </div>
    </section>
  );
}
