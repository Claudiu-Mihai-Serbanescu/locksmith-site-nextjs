// src/components/ContactSection.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  cityName?: string; // opțional: afișează în titlu/mesaj
};

export default function ContactSection({ cityName }: Props) {
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState<null | boolean>(null);
  const [msg, setMsg] = useState<string>("");

  // pune cheie în .env.local: NEXT_PUBLIC_WEB3FORMS_KEY=XXXX
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setOk(null);
    setMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);

    // honeypot: dacă robotul completează, nu trimitem
    if ((data.get("company") as string)?.length) {
      setLoading(false);
      return;
    }

    // câmpuri utile pentru email
    data.append("access_key", accessKey || "");
    data.append("from_name", "Neighbourhood Locksmiths Website");
    data.append("subject", "New Contact Request");
    data.append("redirect", "https://web3forms.com/success"); // fallback intern

    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await r.json();
      if (json.success) {
        setOk(true);
        setMsg("Thanks! Your message has been sent. We’ll get back to you shortly.");
        form.reset();
      } else {
        throw new Error(json.message || "Failed to send");
      }
    } catch (err: any) {
      setOk(false);
      setMsg(err?.message || "Something went wrong. Please try again or call us.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative isolate overflow-hidden">
      {/* BACKGROUND (dark, ca la hero) */}
      <div className="absolute inset-0 -z-10 grid md:grid-cols-2">
        <div className="bg-slate-950" />
        <div className="bg-[url('/locksmith-coventry.jpg')] bg-cover bg-center" />
      </div>
      <div className="absolute inset-0 -z-10 bg-black/60" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(900px_400px_at_10%_-10%,rgba(245,179,1,0.15),transparent_60%)]" />

      <div className="mx-auto w-full max-w-[1700px] px-4 py-14 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
          {/* LEFT: titlu + contact quick */}
          <div className="text-white">
            <p className="text-[11px] tracking-[0.18em] font-semibold text-[color:var(--brand-gold,#f5b301)]">CONTACT</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold leading-tight">Get in touch {cityName ? `in ${cityName}` : ""} — we respond fast</h2>
            <p className="mt-3 text-white/80 max-w-2xl">
              Send us a message with a short description of your lock issue (photos help). We’ll reply with a fixed price and ETA. For urgent lockouts, it’s quicker to call.
            </p>

            {/* Info cards */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-white/5 border border-white/15 backdrop-blur px-4 py-4">
                <div className="text-sm text-white/70">Call 24/7</div>
                <a href={`tel:${process.env.NEXT_PUBLIC_PHONE ?? ""}`} className="mt-1 inline-flex items-center gap-2 text-lg font-semibold text-white hover:opacity-90">
                  📞 {process.env.NEXT_PUBLIC_PHONE ?? ""}
                </a>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/15 backdrop-blur px-4 py-4">
                <div className="text-sm text-white/70">Email</div>
                <a href={`mailto:${process.env.NEXT_PUBLIC_EMAIL ?? ""}`} className="mt-1 inline-flex items-center gap-2 text-lg font-semibold text-white hover:opacity-90">
                  ✉️ {process.env.NEXT_PUBLIC_EMAIL ?? ""}
                </a>
              </div>
            </div>

            {/* Badges mici */}
            <div className="mt-6 flex flex-wrap gap-3 text-[13px]">
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/25 text-white bg-white/10 backdrop-blur">✅ DBS Checked</span>
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/25 text-white bg-white/10 backdrop-blur">🛡️ 2-Year Warranty on Locks</span>
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/25 text-white bg-white/10 backdrop-blur">💳 Card &amp; Cash</span>
            </div>
          </div>

          {/* RIGHT: FORM */}
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="rounded-2xl bg-white shadow-[0_25px_70px_rgba(0,0,0,0.25)] p-5 md:p-7 lg:p-8">
            <form onSubmit={onSubmit} className="space-y-4">
              {/* honeypot */}
              <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Full Name</label>
                  <input
                    name="name"
                    required
                    placeholder="John Smith"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[color:var(--brand-gold,#f5b301)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Phone</label>
                  <input
                    name="phone"
                    placeholder="+44 7..."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[color:var(--brand-gold,#f5b301)]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@email.com"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[color:var(--brand-gold,#f5b301)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Location / Postcode</label>
                  <input
                    name="location"
                    placeholder={cityName ? cityName : "e.g., CV1 2WT"}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[color:var(--brand-gold,#f5b301)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">What do you need help with?</label>
                <select
                  name="service"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[color:var(--brand-gold,#f5b301)]"
                  defaultValue="">
                  <option value="" disabled>
                    Choose an option…
                  </option>
                  <option>Locked out / Lost keys</option>
                  <option>Lock repair or replacement</option>
                  <option>uPVC door/window problem</option>
                  <option>New lock installation</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Briefly describe the issue. Photos/brand of lock help for an exact quote."
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[color:var(--brand-gold,#f5b301)]"
                />
              </div>

              <div className="flex items-start gap-2 text-sm text-slate-600">
                <input type="checkbox" required className="mt-1" />
                <span>I agree to be contacted regarding my enquiry. No spam.</span>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold bg-[color:var(--brand-gold,#f5b301)] text-black hover:brightness-95 disabled:opacity-70">
                  {loading ? "Sending…" : "Send message"}
                </button>

                <a
                  href={`tel:${process.env.NEXT_PUBLIC_PHONE ?? ""}`}
                  className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold border border-slate-300 text-slate-800 bg-white hover:bg-slate-50">
                  Call instead
                </a>
              </div>

              {/* feedback */}
              <AnimatePresence>
                {ok !== null && (
                  <motion.div
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    className={`mt-3 rounded-lg px-4 py-3 text-sm ${ok ? "bg-green-50 text-green-800 border border-green-200" : "bg-red-50 text-red-800 border border-red-200"}`}>
                    {msg}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
