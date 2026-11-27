"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  /** Words (exact match) to render with the accent style */
  accent?: string[];
  accentClassName?: string;
  immediate?: boolean;
};

/** Word-by-word masked headline reveal, similar to Webflow/Framer text effects. */
export default function SplitText({ text, className, delay = 0, accent = [], accentClassName = "italic text-gold-500", immediate = false }: Props) {
  const words = text.split(" ");
  const strip = (w: string) => w.replace(/[.,!?:;]/g, "").toLowerCase();
  const accents = accent.map(strip);
  const animateProps = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <motion.span
      className={className}
      initial="hidden"
      {...animateProps}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom" aria-hidden>
            <motion.span
              className={`inline-block ${accents.includes(strip(w)) ? accentClassName : ""}`}
              variants={{
                hidden: { y: "110%", rotate: 4 },
                show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}
