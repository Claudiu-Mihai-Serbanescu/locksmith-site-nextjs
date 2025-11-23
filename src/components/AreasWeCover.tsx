// components/AreasWeCover.tsx
import Link from "next/link";
import { getAllCities } from "@/lib/locations";

export default async function AreasWeCover() {
  const all = await getAllCities();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50">
      {/* accent radial + “pulse” foarte discret (respectă prefers-reduced-motion) */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] rounded-full
                        bg-[radial-gradient(600px_300px_at_50%_50%,rgba(245,179,1,0.12),transparent_60%)]
                        animate-pulse"
        />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16 relative">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[color:var(--brand-gold)] text-xs tracking-[0.2em] font-semibold">AREAS WE COVER</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-slate-900">Fast Response Across the Midlands & Beyond</h2>
            <p className="mt-2 text-slate-600 max-w-2xl">Choose your area to see local ETA and services. Don’t see your town? Call us — we often travel further.</p>
          </div>

          <Link
            href="/locations"
            className="hidden md:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold
                       border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:text-slate-900
                       shadow-sm transition">
            View all locations
            <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
              <path d="M13 5l7 7-7 7M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </Link>
        </div>

        {/* grid light & lively */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {all.map((c) => (
            <Link
              key={c.slug}
              href={`/locations/${c.slug}`}
              className="group relative rounded-xl border border-slate-200 bg-white px-3 py-3 sm:px-4 sm:py-4
                         shadow-sm transition
                         hover:-translate-y-0.5 hover:shadow-lg hover:border-[color:var(--brand-gold)]/60">
              <div className="flex items-center gap-2 text-slate-900">
                <span
                  className="inline-flex items-center justify-center rounded-full size-8
                                 bg-[color:var(--brand-gold)] text-white shadow-sm">
                  {/* pin */}
                  <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
                    <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" fill="currentColor" />
                  </svg>
                </span>
                <div className="font-semibold leading-tight">{c.name}</div>
                {/* săgeată care “alunecă” pe hover */}
                <svg
                  viewBox="0 0 24 24"
                  className="ml-auto size-4 text-slate-400 opacity-0 -translate-x-1 transition-all
                             group-hover:opacity-100 group-hover:translate-x-0"
                  aria-hidden>
                  <path d="M13 5l7 7-7 7M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              <div className="mt-3">
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600">
                  ETA: <span className="ml-1 text-slate-700">{c.eta ?? "within the hour"}</span>
                </span>
              </div>

              {/* accent ring on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-slate-100 group-hover:ring-[color:var(--brand-gold)]/20" />
            </Link>
          ))}
        </div>

        {/* mobile CTA */}
        <div className="mt-6 md:hidden">
          <Link
            href="/locations"
            className="inline-flex w-full items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold
                       border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:text-slate-900 shadow-sm transition">
            View all locations
          </Link>
        </div>
      </div>
    </section>
  );
}
