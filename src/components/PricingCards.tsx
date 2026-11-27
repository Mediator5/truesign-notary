import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Stagger, StaggerItem } from "./motion/Reveal";
import { pricing } from "@/lib/content";

export default function PricingCards() {
  return (
    <Stagger className="grid gap-6 lg:grid-cols-3">
      {pricing.map((p) => (
        <StaggerItem
          key={p.name}
          className={`relative flex flex-col rounded-[28px] p-8 transition-transform duration-500 hover:-translate-y-2 ${
            p.featured ? "bg-navy-950 text-white shadow-[0_40px_80px_-35px_rgba(11,20,38,0.7)] lg:-mt-4 lg:mb-4" : "border border-navy-900/10 bg-white"
          }`}
        >
          {p.featured && (
            <span className="absolute -top-3.5 left-8 rounded-full bg-gold-500 px-4 py-1 text-xs font-bold uppercase tracking-wider text-navy-950">Most requested</span>
          )}
          <h3 className={`text-2xl font-medium ${p.featured ? "text-white" : "text-navy-950"}`}>{p.name}</h3>
          <p className={`mt-2 text-sm ${p.featured ? "text-white/65" : "text-navy-900/60"}`}>{p.note}</p>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider opacity-60">From</span>
            <span className={`font-display text-5xl ${p.featured ? "text-gold-400" : "text-navy-950"}`}>{p.price}</span>
            <span className="text-sm opacity-60">{p.unit}</span>
          </p>
          <ul className="mt-7 space-y-3">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-[15px]">
                <Check className={`mt-0.5 h-5 w-5 shrink-0 ${p.featured ? "text-gold-400" : "text-teal-600"}`} /> {f}
              </li>
            ))}
          </ul>
          <Link
            href="/book"
            className={`group mt-9 inline-flex items-center justify-center gap-2 rounded-full py-3.5 font-semibold transition ${
              p.featured ? "bg-gold-500 text-navy-950 hover:bg-gold-400" : "bg-navy-950 text-white hover:bg-teal-600"
            }`}
          >
            {p.cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
