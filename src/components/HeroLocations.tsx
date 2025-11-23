// src/components/HeroLocations.tsx
import Image from "next/image";

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/25 text-white bg-white/10 backdrop-blur-md shadow-[0_6px_20px_rgba(0,0,0,0.35)] text-[12px] md:text-[13px]">
      {children}
    </div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3">
      <span className="inline-flex items-center justify-center rounded-full size-7 md:size-8 lg:size-9 bg-white/10">
        <svg viewBox="0 0 24 24" className="text-white/90 size-4 md:size-[18px] lg:size-[20px]" aria-hidden>
          <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" fill="currentColor" />
        </svg>
      </span>
      <span className="text-[13.5px] md:text-[15px] lg:text-[16px] text-white/85">{children}</span>
    </li>
  );
}

export default function HeroLocations({
  name,
  eta,
  leftImg = "/hero-left.jpg",
  rightImg = "/locksmith-coventry.jpg",
}: {
  name?: string;
  eta?: string;
  leftImg?: string;
  rightImg?: string;
}) {
  const phone = process.env.NEXT_PUBLIC_PHONE || "";
  const email = process.env.NEXT_PUBLIC_EMAIL || "";
  const wa = process.env.NEXT_PUBLIC_WHATSAPP || "";
  const gLink = process.env.NEXT_PUBLIC_GOOGLE_LINK || "#";
  const gRating = process.env.NEXT_PUBLIC_GOOGLE_RATING || "5.0";
  const gCount = process.env.NEXT_PUBLIC_GOOGLE_REVIEWS || "300+";

  const hasCity = !!name;
  const title = hasCity ? `${name} Locksmith — Emergency Locksmith Near You` : "Find a Local Locksmith — Fast. Reliable. Secure.";
  const lead = hasCity
    ? `Your local locksmith in ${name}, providing fast, non-destructive entry, lock repairs and uPVC door/window solutions. Typical ETA: `
    : "We cover your area with fast, non-destructive entry, lock repairs and uPVC door/window solutions. Typical ETA: ";

  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      {/* strat de bază (dark) */}
      <div className="absolute inset-0 -z-20 bg-slate-950" aria-hidden />

      {/* imagini + overlay-uri */}
      <div className="absolute inset-0 -z-10 grid md:grid-cols-2">
        <div className="relative">
          <Image src={leftImg} alt="" fill priority className="object-cover object-center" />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>
        <div className="relative">
          <Image src={rightImg} alt="Neighbourhood Locksmiths van" fill priority className="object-cover object-left" />
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />
        </div>
      </div>

      {/* content */}
      <div className="relative z-10 container mx-auto px-4 pt-28 pb-10 md:py-20 grid md:grid-cols-2 gap-30 md:gap-10">
        {/* LEFT */}
        <div className="max-w-2xl pb-6 sm:pb-1 md:pb-0">
          <p className="text-[11px] md:text-[12px] tracking-[0.18em] font-semibold text-[color:var(--brand-gold,#f5b301)]">FAST. RELIABLE. SECURE.</p>

          <h1 className="mt-2 font-extrabold leading-tight text-[clamp(2.2rem,4.5vw,3.6rem)]">{title}</h1>

          <p className="mt-4 text-[14px] md:text-[16px] lg:text-[17px] leading-7 text-white/85">
            {lead}
            <span className="font-semibold text-white">{eta ?? "within the hour"}</span>.
          </p>

          <div className="mt-7 flex flex-wrap gap-1">
            {!!phone && (
              <a
                href={`tel:${phone}`}
                className="w-full sm:w-auto inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold bg-[color:var(--brand-gold,#f5b301)] text-black shadow hover:brightness-95">
                <span aria-hidden>📞</span> Call {phone}
              </a>
            )}
            {!!email && (
              <a
                href={`mailto:${email}`}
                className="w-full sm:w-auto inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold border border-white/30 text-white bg-white/5 hover:bg-white/10">
                <span aria-hidden>✉️</span> Email
              </a>
            )}
            {!!wa && (
              <a
                href={wa}
                className="w-full sm:w-auto inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold border border-white/30 text-white bg-white/5 hover:bg-white/10">
                <span aria-hidden>💬</span> WhatsApp
              </a>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative -mt-8 sm:-mt-10 md:mt-0 md:min-h-[320px] py-10">
          {/* chips */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:absolute md:top-0 md:left-0 md:right-0 md:px-4">
            <Chip>24/7 Locksmith Service</Chip>
            <Chip>Transparent Pricing</Chip>
            <Chip>Card &amp; Cash</Chip>
            <Chip>uPVC Specialists</Chip>
          </div>

          {/* badges */}
          <div className="mt-2 md:mt-0 md:absolute md:top-36 md:left-0 md:right-0 md:px-4">
            <div className="rounded-xl bg-black/50 backdrop-blur-md border border-white/15 px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-5 inline-flex flex-wrap items-center gap-4 md:gap-6 shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
              <div className="bg-white rounded-md px-2.5 py-2 sm:px-3 sm:py-2.5 shadow-sm">
                <Image src="/badges/dbs.png" alt="DBS Checked" width={260} height={120} className="h-12 sm:h-14 lg:h-[96px] w-auto" />
              </div>
              <div className="bg-white rounded-md px-2.5 py-2 sm:px-3 sm:py-2.5 shadow-sm">
                <Image src="/badges/ukla.png" alt="UK Locksmiths Association" width={260} height={120} className="h-12 sm:h-14 lg:h-[80px] w-auto" />
              </div>
              <div className="bg-white rounded-md px-2.5 py-2 sm:px-3 sm:py-2.5 shadow-sm">
                <Image src="/badges/checkatrade.png" alt="Checkatrade" width={320} height={140} className="h-10 sm:h-12 lg:h-[88px] w-auto" />
              </div>
            </div>
          </div>

          {/* google badge */}
          <a
            href={gLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-3 rounded-xl bg-white text-slate-900 px-4 py-3 shadow-lg hover:shadow-xl transition md:mt-0 md:absolute md:left-4 md:bottom-4"
            aria-label="See Google reviews">
            <svg viewBox="0 0 256 262" width="22" height="22" aria-hidden>
              <path
                fill="#4285F4"
                d="M255.68 133.5c0-10.6-.86-18.3-2.73-26.3H130.5v47.6h71.7c-1.45 11.8-9.27 29.5-26.6 41.3l-.24 1.6 38.6 29.9 2.67.27c24.5-22.6 38.05-55.9 38.05-94.9z"
              />
              <path
                fill="#34A853"
                d="M130.5 261.1c34.7 0 63.8-11.4 85.1-31.1l-40.6-31.4c-10.9 7.5-25.4 12.7-44.5 12.7-34 0-62.8-22.6-73.1-53.8l-1.5.13-39.7 30.6-.52 1.5C35.9 233.4 79.7 261.1 130.5 261.1z"
              />
              <path fill="#FBBC05" d="M57.4 157.5c-2.74-8-4.31-16.6-4.31-25.5s1.57-17.5 4.31-25.5l-.07-1.7L17.2 73.9l-1.3.6C6.1 94.2 0 116.5 0 132s6.1 37.8 15.9 57.5l41.5-32z" />
              <path
                fill="#EB4335"
                d="M130.5 50.7c24.2 0 40.4 10.4 49.7 19.1l36.3-35.5C194.2 12.3 165.2 0 130.5 0 79.7 0 35.9 27.7 15.9 74.5l41.5 32c10.3-31.2 39.1-55.8 73.1-55.8z"
              />
            </svg>
            <div className="flex flex-col leading-tight ">
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold">{gRating}</span>
                <div className="flex gap-0.5" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} viewBox="0 0 20 20" width="16" height="16">
                      <path d="M10 1.5 12.9 7l6.1.9-4.4 4.3 1 6.1L10 15.9 4.4 18.3l1-6.1L1 7.9 7.1 7z" fill="#f6ad02" />
                    </svg>
                  ))}
                </div>
              </div>
              <span className="text-xs text-slate-600">{gCount} reviews</span>
            </div>
          </a>
        </div>

        {/* BENEFITS */}
        <ul className="hidden md:grid mt-6 md:mt-8 grid-cols-2 gap-x-10 gap-y-3 md:col-span-2">
          <Bullet>Local Coverage</Bullet>
          <Bullet>We Open ANY Door</Bullet>
          <Bullet>Fast Response • 24/7</Bullet>
          <Bullet>30 mins to your door</Bullet>
          <Bullet>2-Year Warranty on Locks</Bullet>
          <Bullet>DBS Checked • 5★ Google</Bullet>
        </ul>
      </div>
    </section>
  );
}
