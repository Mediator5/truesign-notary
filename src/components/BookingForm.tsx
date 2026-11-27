"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, LoaderCircle, Phone, ShieldCheck } from "lucide-react";
import ServiceIcon from "./ServiceIcon";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

const timeWindows = ["As soon as possible", "Morning (8 AM – 12 PM)", "Afternoon (12 – 4 PM)", "Evening (4 – 8 PM)", "Late (8 – 10 PM)"];
const locationTypes = ["Home", "Office / Business", "Hospital / Care facility", "Public place", "Jail / Detention center", "Other"];
const stepsMeta = ["Service", "When & where", "Your details"];

type Data = {
  service: string;
  signers: string;
  witnesses: string;
  documents: string;
  date: string;
  time: string;
  locationType: string;
  address: string;
  city: string;
  zip: string;
  name: string;
  phone: string;
  email: string;
  contactPref: string;
  notes: string;
  website: string;
};

const iso = (d: Date) => {
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
};

export default function BookingForm() {
  const params = useSearchParams();
  const today = useMemo(() => new Date(), []);
  const initialDate = useMemo(() => {
    const w = params.get("when");
    const d = new Date(today);
    if (w === "Tomorrow") d.setDate(d.getDate() + 1);
    return iso(d);
  }, [params, today]);

  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [data, setData] = useState<Data>({
    service: services.find((s) => s.title === params.get("service"))?.title || "",
    signers: "1",
    witnesses: "No",
    documents: "",
    date: initialDate,
    time: params.get("when") === "As soon as possible" ? timeWindows[0] : "",
    locationType: "Home",
    address: "",
    city: params.get("city") || "",
    zip: params.get("zip") || "",
    name: "",
    phone: "",
    email: "",
    contactPref: "Call",
    notes: "",
    website: "",
  });

  const set = (k: keyof Data, v: string) => setData((d) => ({ ...d, [k]: v }));

  const validate = (s: number) => {
    if (s === 0 && !data.service) return "Please choose a service.";
    if (s === 1) {
      if (!data.date || !data.time) return "Please choose a date and time window.";
      if (!data.address || !data.city || !/^\d{5}$/.test(data.zip)) return "Please enter the full address and a 5-digit ZIP code.";
    }
    if (s === 2) {
      if (!data.name) return "Please enter your name.";
      if (data.phone.replace(/\D/g, "").length < 10) return "Please enter a valid phone number.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) return "Please enter a valid email address.";
    }
    return "";
  };

  const next = () => {
    const e = validate(step);
    setError(e);
    if (e) return;
    setDir(1);
    setStep((s) => s + 1);
  };
  const back = () => {
    setError("");
    setDir(-1);
    setStep((s) => s - 1);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) return next();
    const v = validate(2);
    setError(v);
    if (v) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/book", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (status === "done") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[28px] bg-white p-8 text-center shadow-[0_40px_80px_-40px_rgba(11,20,38,0.5)] md:p-12">
        <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }} className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-teal-500 text-white">
          <Check className="h-10 w-10" strokeWidth={3} />
        </motion.span>
        <h2 className="mt-6 text-3xl font-medium text-navy-950 md:text-4xl">Request received.</h2>
        <p className="mx-auto mt-4 max-w-md text-navy-900/70">
          Thank you, {data.name.split(" ")[0]}. A notary will contact you {site.responseTime} during business hours to confirm your {data.service.toLowerCase()} appointment. A copy has been sent to {data.email}.
        </p>
        <div className="mx-auto mt-8 max-w-sm rounded-2xl bg-cream p-5 text-left text-sm">
          <p><span className="text-navy-900/55">Date:</span> <b>{data.date}</b></p>
          <p className="mt-1"><span className="text-navy-900/55">Time:</span> <b>{data.time}</b></p>
          <p className="mt-1"><span className="text-navy-900/55">Location:</span> <b>{data.city} {data.zip}</b></p>
        </div>
        <a href={site.phoneHref} className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy-950 px-6 py-3.5 font-semibold text-white">
          <Phone className="h-4 w-4" /> Urgent? Call {site.phone}
        </a>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-40px_rgba(11,20,38,0.5)] ring-1 ring-navy-900/5">
      {/* Progress */}
      <div className="border-b border-navy-900/10 px-6 pt-6 md:px-10 md:pt-8">
        <div className="flex items-center gap-2">
          {stepsMeta.map((label, i) => (
            <div key={label} className="flex flex-1 items-center gap-2">
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-500 ${i < step ? "bg-teal-500 text-white" : i === step ? "bg-navy-950 text-white" : "bg-navy-950/5 text-navy-900/40"}`}>
                {i < step ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
              </span>
              <span className={`hidden text-sm font-semibold sm:block ${i === step ? "text-navy-950" : "text-navy-900/45"}`}>{label}</span>
              {i < stepsMeta.length - 1 && (
                <span className="mx-1 h-0.5 flex-1 overflow-hidden rounded-full bg-navy-950/10">
                  <motion.span className="block h-full bg-teal-500" animate={{ width: i < step ? "100%" : "0%" }} transition={{ duration: 0.5 }} />
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="h-6" />
      </div>

      <div className="relative min-h-[460px] px-6 py-8 md:px-10">
        {/* honeypot */}
        <input type="text" name="website" value={data.website} onChange={(e) => set("website", e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && (
              <div>
                <h2 className="text-2xl font-medium text-navy-950">What do you need notarized?</h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {services.map((s) => {
                    const active = data.service === s.title;
                    return (
                      <button
                        type="button"
                        key={s.slug}
                        onClick={() => set("service", s.title)}
                        className={`flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition ${active ? "border-teal-500 bg-teal-50" : "border-navy-900/10 hover:border-navy-900/30"}`}
                        aria-pressed={active}
                      >
                        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${active ? "bg-teal-500 text-white" : "bg-navy-950/5 text-navy-950"}`}>
                          <ServiceIcon name={s.icon} className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block font-semibold text-navy-950">{s.title}</span>
                          <span className="text-xs text-navy-900/55">From {s.from}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label>
                    <span className="label">Number of signers</span>
                    <select className="field" value={data.signers} onChange={(e) => set("signers", e.target.value)}>
                      {["1", "2", "3", "4+"].map((n) => <option key={n}>{n}</option>)}
                    </select>
                  </label>
                  <label>
                    <span className="label">Witnesses needed?</span>
                    <select className="field" value={data.witnesses} onChange={(e) => set("witnesses", e.target.value)}>
                      {["No", "Yes – 1 witness", "Yes – 2 witnesses", "Not sure"].map((n) => <option key={n}>{n}</option>)}
                    </select>
                  </label>
                </div>
                <label className="mt-4 block">
                  <span className="label">Document type <span className="font-normal text-navy-900/45">(optional)</span></span>
                  <input className="field" value={data.documents} onChange={(e) => set("documents", e.target.value)} placeholder="e.g. Power of attorney, refinance package, affidavit" />
                </label>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 className="text-2xl font-medium text-navy-950">When and where should we meet you?</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label>
                    <span className="label">Date *</span>
                    <input type="date" className="field" min={iso(today)} value={data.date} onChange={(e) => set("date", e.target.value)} required />
                  </label>
                  <label>
                    <span className="label">Location type</span>
                    <select className="field" value={data.locationType} onChange={(e) => set("locationType", e.target.value)}>
                      {locationTypes.map((n) => <option key={n}>{n}</option>)}
                    </select>
                  </label>
                </div>
                <span className="label mt-5">Preferred time *</span>
                <div className="flex flex-wrap gap-2">
                  {timeWindows.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => set("time", t)}
                      className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition ${data.time === t ? "border-navy-950 bg-navy-950 text-white" : "border-navy-900/10 text-navy-900 hover:border-navy-900/30"}`}
                      aria-pressed={data.time === t}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <label className="mt-5 block">
                  <span className="label">Street address *</span>
                  <input className="field" autoComplete="street-address" value={data.address} onChange={(e) => set("address", e.target.value)} placeholder="123 Peachtree St NE, Apt 4" required />
                </label>
                <div className="mt-4 grid grid-cols-[1.4fr_1fr] gap-4">
                  <label>
                    <span className="label">City *</span>
                    <input className="field" autoComplete="address-level2" value={data.city} onChange={(e) => set("city", e.target.value)} placeholder="Atlanta" required />
                  </label>
                  <label>
                    <span className="label">ZIP *</span>
                    <input className="field" inputMode="numeric" autoComplete="postal-code" value={data.zip} onChange={(e) => set("zip", e.target.value.replace(/\D/g, "").slice(0, 5))} placeholder="30303" required />
                  </label>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-2xl font-medium text-navy-950">How can we reach you?</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="sm:col-span-2">
                    <span className="label">Full name *</span>
                    <input className="field" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} placeholder="Jordan Ellis" required />
                  </label>
                  <label>
                    <span className="label">Phone *</span>
                    <input className="field" type="tel" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} placeholder="(404) 555-0100" required />
                  </label>
                  <label>
                    <span className="label">Email *</span>
                    <input className="field" type="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} placeholder="you@email.com" required />
                  </label>
                </div>
                <span className="label mt-5">Best way to confirm</span>
                <div className="flex gap-2">
                  {["Call", "Text", "Email"].map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => set("contactPref", c)}
                      className={`rounded-full border-2 px-5 py-2 text-sm font-semibold transition ${data.contactPref === c ? "border-teal-500 bg-teal-50 text-teal-600" : "border-navy-900/10"}`}
                      aria-pressed={data.contactPref === c}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <label className="mt-5 block">
                  <span className="label">Anything we should know? <span className="font-normal text-navy-900/45">(optional)</span></span>
                  <textarea className="field min-h-[96px]" value={data.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Gate code, room number, signer's ID situation, deadline…" />
                </label>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {error && (
            <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 rounded-xl bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-500" role="alert">
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-navy-900/10 bg-cream/60 px-6 py-5 md:px-10">
        {step > 0 ? (
          <button type="button" onClick={back} className="inline-flex items-center gap-2 font-semibold text-navy-900/70 hover:text-navy-950">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        ) : (
          <span className="hidden items-center gap-2 text-sm text-navy-900/55 sm:inline-flex"><ShieldCheck className="h-4 w-4 text-teal-600" /> Your details stay private</span>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className="ml-auto inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-navy-950 shadow-[0_14px_30px_-14px_rgba(226,169,59,0.9)] transition hover:bg-gold-400 disabled:opacity-60"
        >
          {status === "sending" ? (
            <><LoaderCircle className="h-4 w-4 animate-spin" /> Sending…</>
          ) : step < 2 ? (
            <>Continue <ArrowRight className="h-4 w-4" /></>
          ) : (
            <><CheckCircle2 className="h-4 w-4" /> Request Appointment</>
          )}
        </button>
      </div>
    </form>
  );
}
