// src/components/SeoServices.tsx
"use client";

import { useMemo, useState } from "react";

type Props = {
  cityName?: string; // ex. "Coventry"
  locksmithName?: string; // ex. "Vlad" sau "Neighbourhood Locksmiths"
  eta?: string; // ex. "15–30 minutes"
};

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-1 inline-flex items-center justify-center rounded-full w-5 h-5 bg-[color:var(--brand-gold,#f5b301)] text-black text-xs font-bold">✓</span>
      <span className="text-[15px] leading-7 text-slate-700">{children}</span>
    </li>
  );
}

export default function SeoServices({ cityName = "your area", locksmithName = "Neighbourhood Locksmiths", eta = "20–45 minutes" }: Props) {
  const phone = process.env.NEXT_PUBLIC_PHONE ?? "";
  const [tab, setTab] = useState<"res" | "com">("res");
  const [expanded, setExpanded] = useState(false);

  const titleCity = `Emergency Locksmith Services in ${cityName}`;
  const subTitle = `Comprehensive ${cityName} Locksmith Solutions`;

  const services = useMemo(
    () => [
      "Emergency lockout assistance (non-destructive entry first)",
      "Lock repairs & replacements: mortice, euro cylinder, rim/nightlatch",
      "uPVC/composite door & window mechanisms, gearboxes, handles & realignment",
      "Burglary repairs & security hardening (anti-snap cylinders, strike plates)",
      "New lock installation & upgrades (BS3621 / TS007 1–3 star)",
      "Keyed-alike & master-key options for homes, HMOs & offices",
      "Safe opening (non-destructive where possible)",
    ],
    []
  );

  // JSON-LD: listăm câteva servicii ca Service
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: locksmithName,
    areaServed: cityName,
    telephone: phone || undefined,
    serviceType: "Locksmith",
    makesOffer: services.slice(0, 6).map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s },
      areaServed: cityName,
      availableChannel: {
        "@type": "ServiceChannel",
        servicePhone: phone ? { "@type": "ContactPoint", telephone: phone } : undefined,
      },
    })),
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(800px_300px_at_10%_-5%,rgba(245,179,1,0.10),transparent_60%)]" />
      <div className="mx-auto w-full max-w-[1700px] px-4 py-14 md:py-18">
        {/* Headings */}
        <div className="max-w-4xl">
          <p className="text-[11px] tracking-[0.18em] font-semibold text-[color:var(--brand-gold,#f5b301)]">LOCKSMITH • {cityName.toUpperCase()}</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">{titleCity}</h2>
          <p className="mt-3 text-slate-600 max-w-3xl">
            Locked out of your home or business? Lost your keys? {locksmithName} offers 24/7 emergency locksmith services in {cityName}, with a typical response time of{" "}
            <strong>{eta}</strong>. We prioritise non-destructive entry and provide clear, fixed pricing before any work begins.
          </p>
        </div>

        {/* Taburi */}
        <div className="mt-8 flex items-center gap-2 rounded-xl bg-slate-100 p-1 w-fit">
          <button
            onClick={() => setTab("res")}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition
              ${tab === "res" ? "bg-white shadow text-slate-900" : "text-slate-600 hover:text-slate-800"}`}>
            Residential
          </button>
          <button
            onClick={() => setTab("com")}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition
              ${tab === "com" ? "bg-white shadow text-slate-900" : "text-slate-600 hover:text-slate-800"}`}>
            Commercial
          </button>
        </div>

        <div className="mt-6 grid lg:grid-cols-3 gap-8">
          {/* Col stânga: servicii cheie */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900">{subTitle}</h3>
            <p className="mt-2 text-slate-700">
              We deliver a full range of locksmith solutions for {tab === "res" ? "homeowners, tenants and landlords" : "shops, offices and facilities"}, executed quickly and
              cleanly by vetted, insured engineers.
            </p>

            <ul className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-2">
              {services.map((s, i) => (
                <Bullet key={i}>{s}</Bullet>
              ))}
            </ul>

            {/* Read more SEO text */}
            <div className="mt-6">
              <button onClick={() => setExpanded((v) => !v)} className="text-sm font-semibold text-slate-900 inline-flex items-center gap-2">
                {expanded ? "Show less" : "Read more about our approach"}
                <span className={`transition-transform ${expanded ? "rotate-90" : ""}`}>▸</span>
              </button>

              <div
                className={`transition-[grid-template-rows,opacity] duration-300
                  ${expanded ? "grid grid-rows-[1fr] opacity-100" : "grid grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="mt-3 text-[15px] leading-7 text-slate-700">
                    Our engineers use modern picking and decoding tools to attempt entry without damage first. Where a lock is broken or high-security features prevent bypass,
                    we’ll explain options and only drill as a last resort — then fit a compliant replacement (e.g., <strong>BS3621</strong> or <strong>TS007</strong> cylinders) so
                    your property remains secure and insurance-friendly. We also advise on cost-effective upgrades like anti-snap cylinders, reinforced keeps, hinge bolts and sash
                    jammers. Every job is documented with an invoice, and most parts include a <strong>12–24 month warranty</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Col dreapta: highlights + CTA */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h4 className="text-lg font-semibold text-slate-900">Why choose us</h4>
              <ul className="mt-3 space-y-2 text-[15px] text-slate-700">
                <li>• Transparent, fixed pricing — no hidden call-out fees</li>
                <li>
                  • {eta} typical response in {cityName}
                </li>
                <li>• DBS checked • Fully insured</li>
                <li>• Card & Cash accepted</li>
                <li>• 2-Year warranty on locks we supply</li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {phone && (
                  <a
                    href={`tel:${phone}`}
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold bg-[color:var(--brand-gold,#f5b301)] text-black hover:brightness-95">
                    📞 Call {phone}
                  </a>
                )}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold border border-slate-300 text-slate-800 bg-white hover:bg-slate-50">
                  ✉️ Get a fixed quote
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-900 text-white p-6 shadow-sm">
              <h4 className="text-lg font-semibold">Non-Destructive Entry Experts</h4>
              <p className="mt-2 text-white/80 text-[15px] leading-7">
                Locked out late at night? We prioritise rapid, damage-free access where possible. If a replacement is needed, we fit secure, warranty-backed hardware before we
                leave.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SEO structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
