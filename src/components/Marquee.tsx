import { BadgeCheck } from "lucide-react";

export default function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`relative overflow-hidden py-5 ${dark ? "bg-navy-950 text-white" : "bg-gold-500 text-navy-950"}`}>
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-3 whitespace-nowrap font-display text-xl font-medium md:text-2xl">
            <BadgeCheck className={`h-5 w-5 ${dark ? "text-gold-400" : "text-navy-950"}`} aria-hidden />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
