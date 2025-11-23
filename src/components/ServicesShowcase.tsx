"use client";
import * as React from "react";

/** ----------------------------------------------------------------
 * ServicesShowcase
 * - Wide layout (max 1700px), airy grid, big icons, bold headings
 * - Works on / (home) and /locations/* (pass cityName)
 * - Interactive: hover lift, focus ring, expandable details
 * - No external deps; pure Tailwind transitions
 * ---------------------------------------------------------------- */

type Service = {
  key: string;
  title: string;
  short: string;
  long: string;
  icon: React.ReactNode;
  accentFrom: string; // Tailwind color (e.g. from-amber-400)
  accentTo: string; // Tailwind color (e.g. to-amber-500)
};

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7 md:size-8" aria-hidden>
      <path fill="currentColor" d="M17 8V7a5 5 0 1 0-10 0v1H5v14h14V8h-2ZM9 7a3 3 0 1 1 6 0v1H9V7Zm3 6a2 2 0 0 1 1 3.732V19h-2v-2.268A2 2 0 0 1 12 13Z" />
    </svg>
  );
}
function WrenchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7 md:size-8" aria-hidden>
      <path fill="currentColor" d="M22 7.46A6 6 0 0 1 13.8 12L5.4 20.4a3 3 0 1 1-4.24-4.24L9.56 11A6 6 0 0 1 22 7.46ZM4 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7 md:size-8" aria-hidden>
      <path fill="currentColor" d="M12 2 4 6v6c0 6.07 4.42 9.55 8 10.94 3.58-1.39 8-4.87 8-10.94V6l-8-4Zm-1 14-3-3 1.41-1.41L11 13.17l3.59-3.58L16 11l-5 5Z" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7 md:size-8" aria-hidden>
      <path fill="currentColor" d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2Zm1 11h5v-2h-4V6h-2v7Z" />
    </svg>
  );
}
function DoorIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7 md:size-8" aria-hidden>
      <path fill="currentColor" d="M5 3h11l3 3v15H5V3Zm12 5h-2V6h-6v12h8V8Zm-4 4h2v2h-2v-2Z" />
    </svg>
  );
}
function HouseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7 md:size-8" aria-hidden>
      <path fill="currentColor" d="M12 3 2 12h3v9h6v-6h2v6h6v-9h3L12 3Z" />
    </svg>
  );
}
function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7 md:size-8" aria-hidden>
      <path fill="currentColor" d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
    </svg>
  );
}
function ChipIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7 md:size-8" aria-hidden>
      <path fill="currentColor" d="M4 4h16v16H4V4Zm7 2v3H8v2h3v3h2v-3h3V9h-3V6h-2Z" />
    </svg>
  );
}

function makeServices(cityName?: string): Service[] {
  const kw = cityName ? `locksmith in ${cityName}` : "locksmith";
  const area = cityName ?? "your area";

  return [
    {
      key: "emergency",
      title: "Emergency Locksmith 24/7",
      short: "Locked out or need urgent help? Rapid, damage-first approach, day or night.",
      long: `Rapid response ${kw} for lockouts, broken keys, failed cylinders or nightlatches. We prioritise non-destructive entry, provide clear pricing before work, and secure the property before we leave. Typical ETA in ${area}: 20–45 minutes depending on traffic and time of day.`,
      icon: <ClockIcon />,
      accentFrom: "from-amber-400",
      accentTo: "to-amber-500",
    },
    {
      key: "repairs",
      title: "Lock Repairs",
      short: "Fixing jammed, sticking or failed locks across all common brands.",
      long: "We diagnose and repair cylinders, latches, keeps and gearboxes. Common fixes include misalignment, worn cams, sticking nightlatches and failed multipoint gearboxes. We carry spares for popular brands (Yale, ERA, Chubb, Union, Brisant) to complete work in one visit.",
      icon: <WrenchIcon />,
      accentFrom: "from-sky-400",
      accentTo: "to-sky-500",
    },
    {
      key: "replacements",
      title: "Lock Replacements & Upgrades",
      short: "High-security cylinders and British Standard locks fitted same day.",
      long: "Move-in rekeying, anti-snap/anti-bump cylinders (TS007/3★), BS3621 mortice locks, rim cylinders and thumb-turn options. We explain good-better-best choices so you can balance security, convenience and budget—fully insurer-friendly.",
      icon: <ShieldIcon />,
      accentFrom: "from-emerald-400",
      accentTo: "to-emerald-500",
    },
    {
      key: "entry",
      title: "Gaining Entry (Locked Out)",
      short: "Non-destructive entry wherever possible for homes and businesses.",
      long: "Keys inside, lost or snapped? We pick, decode or bypass using professional tools before considering drilling. If drilling is necessary on high-security cylinders, we refit quality hardware immediately so you’re safe the same visit.",
      icon: <DoorIcon />,
      accentFrom: "from-fuchsia-400",
      accentTo: "to-fuchsia-500",
    },
    {
      key: "upvc",
      title: "uPVC & Composite Door/Window Repair",
      short: "Gearboxes, multi-point strips, keeps, handles and alignment.",
      long: "We restore smooth operation on uPVC/composite doors: lifting handles that don’t engage, doors that catch, or locks that won’t throw. We adjust hinges/keeps and replace worn parts to extend lifespan and security.",
      icon: <HouseIcon />,
      accentFrom: "from-indigo-400",
      accentTo: "to-indigo-500",
    },
    {
      key: "burglary",
      title: "Burglary Repairs & Boarding",
      short: "Secure again fast with reinforced hardware and proper documentation.",
      long: "We board, repair and re-secure damaged doors/frames, replace compromised locks and can recommend upgrades. Invoices and written notes provided for insurance claims. Priority attendance to restore peace of mind quickly.",
      icon: <BoltIcon />,
      accentFrom: "from-rose-400",
      accentTo: "to-rose-500",
    },
    {
      key: "residential-commercial",
      title: "Residential & Commercial",
      short: "From home rekeys to master-keyed systems and access control.",
      long: "Landlords, shops, offices and HMOs: rekeys, keyed-alike suites, master-key systems, fire-door compliant hardware and regular maintenance. Clear scheduling and tidy, discreet workmanship.",
      icon: <LockIcon />,
      accentFrom: "from-violet-400",
      accentTo: "to-violet-500",
    },
    {
      key: "smart",
      title: "Smart & Digital Locks",
      short: "Keypads, smart cylinders and access control advice and installs.",
      long: "We fit and support reputable smart/digital solutions (keypad/rim/euro). We’ll advise where smart makes sense, how to keep mechanical fail-safes, and how to stay within insurer requirements.",
      icon: <ChipIcon />,
      accentFrom: "from-cyan-400",
      accentTo: "to-cyan-500",
    },
  ];
}

function ServiceCard({ s }: { s: Service }) {
  const [open, setOpen] = React.useState(false);
  return (
    <article
      className="group relative rounded-2xl border border-slate-200 bg-white p-6 md:p-7 shadow-[0_10px_28px_rgba(2,6,23,0.06)]
                 hover:shadow-[0_16px_44px_rgba(2,6,23,0.10)] transition-shadow">
      {/* Accent bar */}
      <div className={`absolute -inset-x-0 -top-px h-1 rounded-t-2xl bg-gradient-to-r ${s.accentFrom} ${s.accentTo}`} />

      <div className="flex items-start gap-4">
        <div
          className={`shrink-0 rounded-xl p-3 text-white bg-gradient-to-br ${s.accentFrom} ${s.accentTo}
                      shadow-[0_8px_24px_rgba(2,6,23,0.15)]`}>
          {s.icon}
        </div>

        <div className="min-w-0">
          <h3 className="text-lg md:text-xl font-extrabold text-slate-900">{s.title}</h3>
          <p className="mt-1 text-slate-600">{s.short}</p>
        </div>
      </div>

      {/* expandable */}
      <div className={`mt-4 text-[15px] leading-7 text-slate-700 overflow-hidden transition-[max-height] duration-300 ${open ? "max-h-[1200px]" : "max-h-[0px]"}`}>
        <p>{s.long}</p>
      </div>

      <div className="mt-4">
        <button
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-900
                     bg-slate-100 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-400">
          {open ? "Show less" : "Read more"}
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden className={`transition-transform ${open ? "rotate-90" : ""}`}>
            <path d="M7 5l6 5-6 5V5z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </article>
  );
}

export default function ServicesShowcase({ cityName, title = "Our Locksmith Services", className = "" }: { cityName?: string; title?: string; className?: string }) {
  const list = React.useMemo(() => makeServices(cityName), [cityName]);

  // SEO: ItemList of services
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: list.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Service", name: s.title, description: `${s.short} ${s.long}`.slice(0, 300) },
    })),
  };

  return (
    <section className={`w-full bg-slate-50/60 py-12 md:py-16 ${className}`}>
      <div className="mx-auto w-full max-w-[1700px] px-4">
        {/* header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            {title} {cityName ? `in ${cityName}` : ""}
          </h2>
          <p className="mt-3 text-slate-600">
            Fast, transparent and insurance-friendly work from a local {cityName ? `locksmith in ${cityName}` : "locksmith"}—non-destructive entry first, quality parts, and tidy
            finishes.
          </p>
        </div>

        {/* grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((s) => (
            <ServiceCard key={s.key} s={s} />
          ))}
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
