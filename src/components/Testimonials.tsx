"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { testimonials } from "@/lib/content";
import { unsplash } from "@/lib/images";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = testimonials[i];

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % testimonials.length), 7000);
    return () => clearInterval(id);
  }, [paused]);

  const go = (d: number) => setI((v) => (v + d + testimonials.length) % testimonials.length);

  return (
    <section className="bg-blush/60 py-24 md:py-32" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-x">
        <SectionHeading center eyebrow="Client stories" title="Calm, careful, and on time." accent={["Calm,"]} />
        {/* Concept-site notice: replace with verified reviews before launch */}
        <p className="mt-3 text-center text-xs text-navy-900/45">Sample reviews shown for the concept preview.</p>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[32px] bg-navy-100 shadow-2xl">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={t.image.id}
                initial={{ opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image src={unsplash(t.image.id, 900)} alt={t.image.alt} fill sizes="(min-width:1024px) 420px, 90vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative">
            <Quote className="h-14 w-14 text-gold-500" />
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.55 }}>
                <div className="mt-4 flex gap-1 text-gold-500">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-5 w-5 fill-current" />)}
                </div>
                <blockquote className="mt-5 font-display text-2xl leading-snug text-navy-950 md:text-[2rem]">“{t.quote}”</blockquote>
                <p className="mt-6 font-semibold text-navy-950">{t.name}</p>
                <p className="text-sm text-navy-900/60">{t.role}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-10 flex items-center gap-3">
              <button onClick={() => go(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-navy-900/15 transition hover:bg-navy-950 hover:text-white" aria-label="Previous review"><ChevronLeft className="h-5 w-5" /></button>
              <button onClick={() => go(1)} className="grid h-12 w-12 place-items-center rounded-full border border-navy-900/15 transition hover:bg-navy-950 hover:text-white" aria-label="Next review"><ChevronRight className="h-5 w-5" /></button>
              <div className="ml-4 flex gap-2">
                {testimonials.map((_, k) => (
                  <button key={k} onClick={() => setI(k)} aria-label={`Show review ${k + 1}`} className={`h-2 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-teal-600" : "w-2 bg-navy-900/20"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
