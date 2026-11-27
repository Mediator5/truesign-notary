"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Check, LoaderCircle, Send } from "lucide-react";

const topics = ["General question", "Pricing / quote", "Title or escrow partnership", "Business account", "Hospital or facility visit", "Other"];

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", topic: topics[0], message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) return setError("Please add your name and a message.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) return setError("Please enter a valid email address.");
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(11,20,38,0.45)] ring-1 ring-navy-900/5 md:p-10">
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div key="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-10 text-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 220, damping: 12 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal-500 text-white">
              <Check className="h-8 w-8" strokeWidth={3} />
            </motion.span>
            <h3 className="mt-5 text-3xl font-medium text-navy-950">Message sent.</h3>
            <p className="mx-auto mt-3 max-w-sm text-navy-900/70">Thank you, {form.name.split(" ")[0]}. We will reply to {form.email} shortly.</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -20 }} className="grid gap-4 sm:grid-cols-2">
            <input type="text" name="website" value={form.website} onChange={(e) => set("website", e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
            <label>
              <span className="label">Name *</span>
              <input className="field" autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} />
            </label>
            <label>
              <span className="label">Email *</span>
              <input className="field" type="email" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
            </label>
            <label>
              <span className="label">Phone</span>
              <input className="field" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
            </label>
            <label>
              <span className="label">Topic</span>
              <select className="field" value={form.topic} onChange={(e) => set("topic", e.target.value)}>
                {topics.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="sm:col-span-2">
              <span className="label">Message *</span>
              <textarea className="field min-h-[150px]" value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="How can we help?" />
            </label>
            {error && <p className="rounded-xl bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-500 sm:col-span-2" role="alert">{error}</p>}
            <div className="sm:col-span-2">
              <button type="submit" disabled={status === "sending"} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-950 px-7 py-4 font-semibold text-white transition hover:bg-teal-600 disabled:opacity-60 sm:w-auto">
                {status === "sending" ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Sending…</> : <><Send className="h-4 w-4" /> Send Message</>}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
