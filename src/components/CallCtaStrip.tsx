// src/components/CallCtaStrip.tsx
"use client";

export default function CallCtaStrip() {
  const phone = process.env.NEXT_PUBLIC_PHONE ?? "";

  return (
    <section className="relative isolate overflow-hidden bg-[color:var(--brand-gold,#f5b301)] text-slate-900">
      {/* decorații subtile */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/25 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(1200px_400px_at_10%_0%,rgba(255,255,255,0.25),transparent_60%)]" />
      </div>

      <div className="mx-auto w-full max-w-[1700px] px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-12 md:py-16">
          {/* STÂNGA – titlu + sub */}
          <div className="text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">Call us today to see what we can do for you</h3>
            <p className="mt-2 text-[15px] md:text-base text-slate-800/90">Fast response • Fixed pricing • Non-destructive entry first</p>

            {/* BUTON PHONE – mare, cu puls */}
            {phone && (
              <a
                href={`tel:${phone}`}
                className="group mt-5 inline-flex items-center gap-3 rounded-2xl px-6 py-4 text-[15px] md:text-base font-semibold
                           bg-slate-900 text-white shadow-[0_12px_30px_rgba(0,0,0,0.25)] hover:brightness-110 relative">
                {/* puls cerc */}
                <span className="absolute -inset-1 rounded-2xl bg-black/10 blur-md opacity-0 group-hover:opacity-100 transition" />
                <span className="relative flex items-center justify-center size-9 rounded-full bg-white/10 ring-1 ring-white/30">
                  <PhoneIcon className="size-5 text-white animate-pulse" />
                </span>
                <span className="relative">{phone}</span>
              </a>
            )}
          </div>

          {/* DREAPTA – badge-uri */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full md:w-auto">
            <Badge title="12-Month Warranty" desc="Parts we supply" />
            <Badge title="DBS Checked" desc="Vetted & insured" />
            <Badge title="24/7 Service" desc="Day & night" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Badge({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl bg-white/90 backdrop-blur border border-black/10 shadow-sm px-5 py-4 flex items-center gap-3">
      <ShieldIcon className="size-6 text-slate-800" />
      <div className="leading-tight">
        <div className="text-sm font-semibold text-slate-900">{title}</div>
        <div className="text-xs text-slate-600">{desc}</div>
      </div>
    </div>
  );
}

function PhoneIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M6.6 10.7a15.6 15.6 0 0 0 6.7 6.7l2.2-2.2a1.6 1.6 0 0 1 1.6-.4c1.8.6 3.7 1 5.7 1a1.6 1.6 0 0 1 1.6 1.6V21a1.6 1.6 0 0 1-1.6 1.6C10.9 22.6 1.4 13.1 1.4 1.6 1.4.7 2.1 0 3 0h3.6a1.6 1.6 0 0 1 1.6 1.6c0 2 .3 3.9 1 5.7.2.6 0 1.2-.4 1.6l-2.2 2.2Z" />
    </svg>
  );
}

function ShieldIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2 4 5v6c0 5.3 3.9 9 8 11 4.1-2 8-5.7 8-11V5l-8-3Zm0 14.7L8.2 13l1.4-1.4L12 14l2.4-2.4L15.8 13 12 16.7Z" />
    </svg>
  );
}
