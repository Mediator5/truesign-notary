"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Phone, CalendarCheck, MessageSquare } from "lucide-react";
import { site } from "@/lib/site";

/** Persistent click-to-call / book bar on small screens. */
export default function MobileCallBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 280));

  return (
    <motion.div
      initial={{ y: 120 }}
      animate={{ y: show ? 0 : 120 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-3 bottom-3 z-40 md:hidden"
    >
      <div className="grid grid-cols-[1fr_auto_1fr] gap-2 rounded-2xl bg-navy-950/95 p-2 shadow-2xl ring-1 ring-white/10 backdrop-blur">
        <a href={site.phoneHref} className="flex items-center justify-center gap-2 rounded-xl bg-white/10 py-3 text-sm font-semibold text-white">
          <Phone className="h-4 w-4 text-gold-300" /> Call
        </a>
        <a href={site.sms} className="grid w-12 place-items-center rounded-xl bg-white/10 text-white" aria-label="Send a text message">
          <MessageSquare className="h-4 w-4" />
        </a>
        <Link href="/book" className="flex items-center justify-center gap-2 rounded-xl bg-gold-500 py-3 text-sm font-bold text-navy-950">
          <CalendarCheck className="h-4 w-4" /> Book Now
        </Link>
      </div>
    </motion.div>
  );
}
