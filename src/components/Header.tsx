"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import { nav, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 500 && y > prev && !open);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      {/* Top info bar */}
      <div className="hidden bg-navy-950 text-[13px] text-white/80 md:block">
        <div className="container-x flex h-10 items-center justify-between">
          <p className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
            </span>
            Notaries available today across the {site.region}
          </p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${site.email}`} className="hover:text-gold-300">{site.email}</a>
            <a href={site.phoneHref} className="font-semibold text-gold-300 hover:text-gold-400">Call {site.phone}</a>
          </div>
        </div>
      </div>

      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50"
      >
        <div
          className={`transition-all duration-500 ${
            scrolled ? "bg-cream/85 shadow-[0_10px_40px_-20px_rgba(11,20,38,0.35)] backdrop-blur-xl" : "bg-cream"
          }`}
        >
          <div className={`container-x flex items-center justify-between transition-all duration-500 ${scrolled ? "h-[68px]" : "h-20"}`}>
            <Logo />

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                      active ? "text-navy-950" : "text-navy-900/70 hover:text-navy-950"
                    }`}
                  >
                    {active && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-navy-950/[0.06]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                    )}
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={site.phoneHref}
                className="hidden items-center gap-2 rounded-full border border-navy-900/15 px-4 py-2.5 text-sm font-semibold text-navy-950 transition hover:border-navy-950 sm:inline-flex"
              >
                <Phone className="h-4 w-4 text-teal-600" /> <span className="hidden xl:inline">{site.phone}</span><span className="xl:hidden">Call</span>
              </a>
              <Link
                href="/book"
                className="hidden items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-[0_10px_24px_-12px_rgba(226,169,59,0.9)] transition hover:bg-gold-400 sm:inline-flex"
              >
                Book Today <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                onClick={() => setOpen((o) => !o)}
                className="grid h-11 w-11 place-items-center rounded-full bg-navy-950 text-white lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-navy-950 pt-24 lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="container-x flex flex-col gap-1" aria-label="Mobile">
              {[{ href: "/", label: "Home" }, ...nav, { href: "/book", label: "Book an Appointment" }].map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <Link href={item.href} className="block border-b border-white/10 py-4 font-display text-3xl text-white">
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-8 grid gap-3">
                <a href={site.phoneHref} className="flex items-center justify-center gap-2 rounded-full bg-gold-500 py-4 font-semibold text-navy-950">
                  <Phone className="h-5 w-5" /> Call {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="text-center text-white/70">{site.email}</a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
