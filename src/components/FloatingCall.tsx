"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";

/** Desktop floating click-to-call button with pulse ring. */
export default function FloatingCall() {
  return (
    <motion.a
      href={site.phoneHref}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 260, damping: 18 }}
      className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 md:flex"
      aria-label={`Call ${site.phone}`}
    >
      <span className="pointer-events-none translate-x-3 rounded-full bg-navy-950 px-4 py-2 text-sm font-semibold text-white opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        Talk to a notary now
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-teal-500 text-white shadow-[0_14px_30px_-10px_rgba(31,138,132,0.9)]">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-teal-500" />
        <Phone className="relative h-6 w-6" />
      </span>
    </motion.a>
  );
}
