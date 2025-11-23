// src/components/Faq.tsx
"use client";
import * as React from "react";

type FaqItem = { q: string; a: string };

function buildFaq(cityName?: string): FaqItem[] {
  const kw = cityName ? `locksmith in ${cityName}` : "locksmith";
  const area = cityName ?? "your area";
  return [
    {
      q: `How quickly can a ${kw} realistically arrive, and what factors might change the ETA?`,
      a: `For most callouts in ${area}, our typical ETA is 20–45 minutes. This window can vary based on live traffic, peak hours, weather conditions, and the distance to the nearest on-call engineer. For emergency lockouts (children alone inside, keys left in the door, broken keys), we prioritise the closest ${kw} and update you by phone with a precise time. You will always receive a clear arrival estimate before we dispatch, plus an SMS/phone confirmation if requested.`,
    },

    {
      q: `Are your locksmiths vetted, insured and able to provide documentation for landlords/businesses?`,
      a: `Yes. All engineers are DBS-checked and fully insured. We provide invoices/receipts suitable for landlords, agents and business records, and we can include detailed notes of works and parts used on request. Our supplied parts typically carry a 12–24 month warranty; workmanship is guaranteed as standard.`,
    },
    {
      q: `Do you accept cards and digital payments, and can you provide multiple keys or master-key options?`,
      a: `We accept major debit/credit cards and cash, and can email or print invoices on site. For convenience, we can supply keyed-alike cylinders (one key for multiple locks) and arrange master-key systems for homes, HMOs and offices. Extra keys can be organised via local cutting or by supplying additional cylinders keyed to the same profile.`,
    },
    {
      q: `I’m locked out late at night in ${area}—how does your 24/7 emergency service work?`,
      a: `Call us any time. We triage emergencies and dispatch the nearest on-call engineer. You’ll receive a firm ETA and price confirmation before attendance. On arrival, we attempt non-destructive entry first to save you the cost of new hardware. If a replacement is needed, we fit a secure, warranty-backed lock before we leave.`,
    },
    {
      q: `Can you advise on security upgrades—like anti-snap cylinders, sash jammers or door viewers?`,
      a: `Yes. We can assess your current setup and recommend practical upgrades: anti-snap/anti-bump cylinders, reinforced strike plates, sash jammers for uPVC, door viewers, letterbox cages and hinge bolts. We’ll prioritise improvements that give the best security-per-pound and comply with insurer requirements, then install them cleanly in one visit whenever possible.`,
    },
  ];
}

/* ---------- UI ---------- */

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={`size-5 transition-transform ${open ? "rotate-90" : ""}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M7 5l6 5-6 5V5z" />
    </svg>
  );
}

/* --- în FaqItemRow --- */
function FaqItemRow({ item, index }: { item: FaqItem; index: number }) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();

  return (
    <li className="group rounded-2xl border border-slate-200 bg-white/80 backdrop-blur shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_16px_40px_rgba(15,23,42,0.10)] transition-shadow">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => setOpen((o) => !o)}
        /* 👇 acum e centrat pe verticală */
        className="w-full flex items-center justify-between gap-6 px-6 py-5">
        {/* 👇 centrare verticală + înălțime minimă egală pentru card */}
        <div className="flex items-center gap-4 text-left min-h-[60px]">
          {/* bulina mai mare */}
          <span
            className="inline-flex items-center justify-center rounded-full w-10 h-10 md:w-11 md:h-11
                       bg-[color:var(--brand-gold,#f5b301)] text-black text-base md:text-lg font-bold">
            {index + 1}
          </span>

          <span className="text-[15px] md:text-lg font-semibold text-slate-900 leading-normal">{item.q}</span>
        </div>

        {/* 👇 și chevron-ul e centrat pe verticală */}
        <span className="flex items-center text-slate-500 group-hover:text-slate-700">
          <Chevron open={open} />
        </span>
      </button>

      <div
        id={`${id}-panel`}
        className={`px-6 pb-6 text-[15px] leading-7 text-slate-700 transition-[grid-template-rows,opacity]
                    ${open ? "grid grid-rows-[1fr] opacity-100" : "grid grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">{item.a}</div>
      </div>
    </li>
  );
}

/* ---------- Component ---------- */

export default function Faq({
  cityName,
  title = "Frequently Asked Questions",
  className = "",
  limit = 7,
}: {
  cityName?: string;
  title?: string;
  className?: string;
  limit?: number;
}) {
  const items = React.useMemo(() => buildFaq(cityName), [cityName]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.slice(0, limit).map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };

  return (
    <section className={`w-full bg-slate-50/60 py-2 md:py-16 ${className}`}>
      {/* >>> Setezi lățimea aici: max-w-[1700px] <<< */}
      <div className="mx-auto w-full max-w-[1700px] px-2">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">{title}</h2>
        <p className="text-center text-slate-600 max-w-[1100px] mx-auto mb-8 md:mb-10">
          Answers to the most common things people ask a {cityName ? `locksmith in ${cityName}` : "locksmith"} — pricing, response times, non-destructive entry, uPVC repairs,
          upgrades and more.
        </p>

        {/* listă lată până la 1700px */}
        <ul className="mx-auto w-full max-w-[1700px] space-y-4">
          {items.slice(0, limit).map((item, i) => (
            <FaqItemRow key={i} item={item} index={i} />
          ))}
        </ul>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}

export { buildFaq };
