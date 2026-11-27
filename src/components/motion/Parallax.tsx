"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Moves children vertically as the element passes through the viewport. */
export function Parallax({ children, className, offset = 80 }: { children: ReactNode; className?: string; offset?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const raw = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(raw, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Image container that zooms out slightly and unmasks as it enters the viewport. */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(18% 10% 18% 10% round 28px)", "inset(0% 0% 0% 0% round 28px)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  return (
    <motion.div ref={ref} style={{ clipPath: clip }} className={`overflow-hidden bg-navy-100 ${className ?? ""}`}>
      <motion.div style={{ scale }} className="relative h-full w-full">
        {children}
      </motion.div>
    </motion.div>
  );
}
