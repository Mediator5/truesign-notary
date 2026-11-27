"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText, MapPin, CalendarDays } from "lucide-react";
import { services } from "@/lib/content";

export default function QuickBook() {
  const router = useRouter();
  const [service, setService] = useState(services[0].title);
  const [zip, setZip] = useState("");
  const [when, setWhen] = useState("Today");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams({ service, zip, when });
    router.push(`/book?${q.toString()}`);
  };

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-3 rounded-[28px] bg-white p-3 shadow-[0_30px_70px_-35px_rgba(11,20,38,0.45)] ring-1 ring-navy-900/5 md:grid-cols-[1.3fr_1fr_1fr_auto] md:items-center md:gap-0 md:rounded-full md:p-2.5"
      aria-label="Quick booking"
    >
      <label className="flex items-center gap-3 rounded-2xl px-4 py-2 md:border-r md:border-navy-900/10">
        <FileText className="h-5 w-5 shrink-0 text-teal-600" />
        <span className="w-full">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-navy-900/50">Service</span>
          <select value={service} onChange={(e) => setService(e.target.value)} className="w-full cursor-pointer bg-transparent font-semibold text-navy-950 outline-none">
            {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          </select>
        </span>
      </label>
      <label className="flex items-center gap-3 rounded-2xl px-4 py-2 md:border-r md:border-navy-900/10">
        <MapPin className="h-5 w-5 shrink-0 text-teal-600" />
        <span className="w-full">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-navy-900/50">ZIP code</span>
          <input value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))} inputMode="numeric" placeholder="30303" className="w-full bg-transparent font-semibold text-navy-950 outline-none placeholder:text-navy-900/35" />
        </span>
      </label>
      <label className="flex items-center gap-3 rounded-2xl px-4 py-2">
        <CalendarDays className="h-5 w-5 shrink-0 text-teal-600" />
        <span className="w-full">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-navy-900/50">When</span>
          <select value={when} onChange={(e) => setWhen(e.target.value)} className="w-full cursor-pointer bg-transparent font-semibold text-navy-950 outline-none">
            <option>Today</option>
            <option>Tomorrow</option>
            <option>This week</option>
            <option>As soon as possible</option>
          </select>
        </span>
      </label>
      <button type="submit" className="group flex items-center justify-center gap-2 rounded-full bg-navy-950 px-7 py-4 font-semibold text-white transition hover:bg-teal-600">
        Check Availability <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </motion.form>
  );
}
