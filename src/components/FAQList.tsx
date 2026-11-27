"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";

export default function FAQList({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(0);
  const list = limit ? faqs.slice(0, limit) : faqs;
  return (
    <div className="divide-y divide-navy-900/10 rounded-[28px] border border-navy-900/10 bg-white">
      {list.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left md:px-8"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg font-medium text-navy-950 md:text-xl">{f.q}</span>
              <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors ${isOpen ? "bg-gold-500 text-navy-950" : "bg-navy-950/5 text-navy-950"}`}>
                <Plus className="h-5 w-5" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-7 leading-relaxed text-navy-900/70 md:px-8 md:pr-24">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
