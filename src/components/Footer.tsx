import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Logo from "./Logo";
import { nav, site } from "@/lib/site";
import { services, areas } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/75">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-teal-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full bg-gold-500/10 blur-[120px]" />
      <div className="container-x relative grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm leading-relaxed">
            Certified mobile notary and loan signing agents serving the {site.region}. We travel to homes, offices, hospitals and care facilities seven days a week.
          </p>
          <div className="mt-6 space-y-3 text-sm">
            <a href={site.phoneHref} className="flex items-center gap-3 hover:text-gold-300"><Phone className="h-4 w-4 text-gold-400" /> {site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-gold-300"><Mail className="h-4 w-4 text-gold-400" /> {site.email}</a>
            <p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-gold-400" /> Mobile service across {site.region}</p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="font-sans text-sm font-bold uppercase tracking-[0.16em] text-white">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-gold-300">{n.label}</Link></li>
            ))}
            <li><Link href="/book" className="hover:text-gold-300">Book Online</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-sans text-sm font-bold uppercase tracking-[0.16em] text-white">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services#${s.slug}`} className="hover:text-gold-300">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-sans text-sm font-bold uppercase tracking-[0.16em] text-white">Hours</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {site.hours.map((h) => (
              <li key={h.days} className="flex items-start gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /><span><span className="block text-white">{h.days}</span>{h.time}</span></li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-white/50">Serving {areas.slice(0, 6).map((a) => a.city).join(", ")} and surrounding communities.</p>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/45 md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="max-w-xl text-center md:text-right">
            A notary public is not an attorney and cannot give legal advice or accept fees for legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
