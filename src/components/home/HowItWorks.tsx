"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "../SectionHeading";
import { steps } from "@/lib/content";
import { unsplash } from "@/lib/images";

function Step({ i, title, body, image, onActive, active }: { i: number; title: string; body: string; image: (typeof steps)[number]["image"]; onActive: (i: number) => void; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);

  return (
    <div ref={ref} className="flex min-h-[30vh] lg:min-h-[44vh] items-center">
      <div className={`flex gap-6 transition-opacity duration-500 ${active ? "opacity-100" : "opacity-100 lg:opacity-30"}`}>
        <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 font-display text-xl transition-colors duration-500 ${active ? "border-gold-500 bg-gold-500 text-navy-950" : "border-white/20 text-white"}`}>
          {i + 1}
        </span>
        <div>
          <h3 className="text-3xl font-medium text-white md:text-4xl">{title}</h3>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-white/70">{body}</p>
          <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-2xl bg-navy-800 lg:hidden">
            <Image src={unsplash(image.id, 800)} alt={image.alt} fill sizes="90vw" className="object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Sticky image with scroll-driven steps. */
export default function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section className="grain relative bg-navy-950 py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-teal-500/15 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading dark eyebrow="How it works" title="From booking to sealed in four simple steps." accent={["sealed"]} />

        <div className="mt-10 grid gap-12 lg:mt-0 lg:grid-cols-2">
          <div className="lg:pb-[20vh] lg:pt-[4vh]">
            {steps.map((s, i) => (
              <Step key={s.title} i={i} title={s.title} body={s.body} image={s.image} onActive={setActive} active={active === i} />
            ))}
          </div>
          <div className="hidden lg:block">
            <div className="sticky top-[15vh] h-[70vh] overflow-hidden rounded-[32px]">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={active}
                  initial={{ clipPath: "inset(0% 0% 100% 0%)", scale: 1.15 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image src={unsplash(steps[active].image.id, 1200)} alt={steps[active].image.alt} fill sizes="50vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-6 left-6 right-6 flex gap-2">
                {steps.map((_, i) => (
                  <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                    <motion.span className="block h-full bg-gold-400" animate={{ width: i <= active ? "100%" : "0%" }} transition={{ duration: 0.6 }} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
