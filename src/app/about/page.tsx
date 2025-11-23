// src/app/about/page.tsx
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About | Neighbourhood Locksmiths",
  description: "Local, vetted and insured locksmith service focused on transparent pricing and non-destructive entry first.",
};

export default function AboutPage() {
  const years = new Date().getFullYear() - 2018;

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-slate-900" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(1000px_500px_at_10%_-10%,rgba(245,179,1,0.18),transparent_60%)]" />
        <div className="mx-auto w-full max-w-[1700px] px-4 py-16 md:py-24 text-white">
          <p className="text-[11px] tracking-[0.18em] font-semibold text-[color:var(--brand-gold,#f5b301)]">LOCAL • TRANSPARENT • RELIABLE</p>
          <h1 className="mt-2 text-3xl md:text-5xl font-extrabold">About Neighbourhood Locksmiths</h1>
          <p className="mt-3 max-w-2xl text-white/85">We’re a local, independent locksmith service built on fast response and clear pricing.</p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto w-full max-w-[1700px] px-4 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-slate-900">Our story</h2>
            <p className="mt-3 text-slate-700 leading-7">
              After helping neighbours with emergency lockouts and uPVC door issues, we turned a passion into a full-time service. Today, we cover homes and businesses with the
              same principles: non-destructive entry first, tidy workmanship, and transparent quotes before any work begins.
            </p>
            <p className="mt-3 text-slate-700 leading-7">
              We carry insurance-friendly hardware and focus on practical upgrades that genuinely raise security without breaking budgets. Our vans are stocked so most jobs finish
              in one visit.
            </p>

            <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-700">✔</span>
                {years}+ years experience
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-md bg-amber-500/15 text-amber-700">✔</span>
                DBS-checked & insured
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-md bg-sky-500/15 text-sky-700">✔</span>
                Fixed, upfront pricing
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-md bg-fuchsia-500/15 text-fuchsia-700">✔</span>
                12–24 month parts warranty
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-0 overflow-hidden shadow-sm">
            <Image src="/locksmith-coventry.jpg" alt="On the road" width={1600} height={1000} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
          <h3 className="text-xl font-extrabold text-slate-900">How we work</h3>
          <ol className="mt-4 grid gap-4 md:grid-cols-4">
            {[
              { t: "1. Quick triage", d: "You tell us the problem, we give a clear price & ETA." },
              { t: "2. Non-destructive first", d: "We aim to open/repair without drilling where possible." },
              { t: "3. Quality parts", d: "Insurer-friendly cylinders & hardware carried on the van." },
              { t: "4. Tidy finish", d: "We leave doors smooth, secure and provide an invoice/warranty." },
            ].map((s, i) => (
              <li key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="font-semibold text-slate-900">{s.t}</div>
                <div className="text-sm text-slate-600 mt-1">{s.d}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            mainEntity: {
              "@type": "Organization",
              name: "Neighbourhood Locksmiths",
              description: "Local, vetted and insured locksmith service focusing on transparent pricing and non-destructive entry first.",
            },
          }),
        }}
      />
    </main>
  );
}
