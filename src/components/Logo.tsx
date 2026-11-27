import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="TrueSign Notary home">
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 shadow-[0_8px_24px_-8px_rgba(226,169,59,0.8)] transition-transform duration-500 group-hover:rotate-[-8deg]">
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden>
          <circle cx="16" cy="16" r="11" stroke="#0b1426" strokeWidth="2" />
          <circle cx="16" cy="16" r="7" stroke="#0b1426" strokeWidth="1.2" strokeDasharray="2 2" />
          <path d="M11.5 16.5l3 3 6-7" stroke="#0b1426" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[1.35rem] font-semibold tracking-tight ${light ? "text-white" : "text-navy-950"}`}>
          TrueSign
        </span>
        <span className={`block text-[0.62rem] font-bold uppercase tracking-[0.32em] ${light ? "text-gold-300" : "text-teal-600"}`}>
          Mobile Notary
        </span>
      </span>
    </Link>
  );
}
