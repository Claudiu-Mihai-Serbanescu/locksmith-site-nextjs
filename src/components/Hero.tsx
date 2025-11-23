import Image from "next/image";

/* ==== Icons (SVG) ==== */
function ChipIcon({ name }: { name: "pin" | "van" | "wrench" | "clock" }) {
  const paths = {
    pin: "M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z",
    van: "M3 8h10a4 4 0 0 1 3.2 1.6l2.2 2.9A2 2 0 0 1 21 14v4h-2a2 2 0 1 1-4 0H9a2 2 0 1 1-4 0H3V9a1 1 0 0 1 1-1Zm15.5 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM7.5 14a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z",
    wrench: "M21 5.5A5.5 5.5 0 0 1 13.8 10l-6.3 6.3a2.5 2.5 0 1 1-3.54-3.54L10.26 6.5A5.5 5.5 0 0 1 21 5.5ZM7 20h10v2H7z",
    clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 10.6 3.3 3.3-1.42 1.42L11 12.83V6h2v6.6Z",
  } as const;

  return (
    <span className="inline-flex items-center justify-center rounded-full size-7 md:size-8 lg:size-9 bg-white/10">
      <svg viewBox="0 0 24 24" className="text-white/90 size-4 md:size-[18px] lg:size-[20px]" aria-hidden>
        <path d={paths[name]} fill="currentColor" />
      </svg>
    </span>
  );
}

function Bullet({ icon, children }: { icon: "pin" | "unlock" | "clock" | "van" | "shield" | "star"; children: React.ReactNode }) {
  const bulletPaths = {
    pin: "M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z",
    unlock: "M7 10V7a5 5 0 0 1 10 0h-2a3 3 0 1 0-6 0v3h9a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h1Z",
    clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 10.6 3.3 3.3-1.42 1.42L11 12.83V6h2v6.6Z",
    van: "M3 8h10a4 4 0 0 1 3.2 1.6l2.2 2.9A2 2 0 0 1 21 14v4h-2a2 2 0 1 1-4 0H9a2 2 0 1 1-4 0H3V9a1 1 0 0 1 1-1Zm15.5 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM7.5 14a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z",
    shield: "M12 2 5 5v6c0 5.55 4.19 8.73 7 9.94 2.81-1.21 7-4.39 7-9.94V5l-7-3Zm0 14-3.5-3.5 1.41-1.41L12 12.17l3.09-3.08 1.41 1.41L12 16Z",
    star: "M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27Z",
  } as const;

  return (
    <li className="flex items-center gap-3">
      <span className="inline-flex items-center justify-center rounded-full size-7 md:size-8 lg:size-9 bg-white/10">
        <svg viewBox="0 0 24 24" className="text-white/90 size-4 md:size-[18px] lg:size-[20px]" aria-hidden>
          <path d={bulletPaths[icon]} fill="currentColor" />
        </svg>
      </span>
      <span className="text-[13.5px] md:text-[15px] lg:text-[16px] text-white/85">{children}</span>
    </li>
  );
}

export default function Hero() {
  const phone = process.env.NEXT_PUBLIC_PHONE!;
  const email = process.env.NEXT_PUBLIC_EMAIL!;
  const wa = process.env.NEXT_PUBLIC_WHATSAPP!;
  const gLink = process.env.NEXT_PUBLIC_GOOGLE_LINK || "#";
  const gRating = process.env.NEXT_PUBLIC_GOOGLE_RATING || "5.0";
  const gCount = process.env.NEXT_PUBLIC_GOOGLE_REVIEWS || "300+";

  return (
    <section className="relative overflow-hidden">
      {/* background split */}
      <div className="absolute inset-0 -z-10 grid md:grid-cols-2">
        <div className="relative">
          <Image src="/hero-left.jpg" alt="" fill priority className="object-cover object-center" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>
        <div className="relative">
          <Image src="/locksmith-coventry.jpg" alt="Neighbourhood Locksmiths van" fill priority className="object-cover object-left" />
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 md:py-20 grid md:grid-cols-2 gap-30 md:gap-10">
        {/* LEFT */}
        <div className="max-w-2xl pb-6 sm:pb-1 md:pb-0">
          <p className="text-[11px] md:text-[12px] tracking-[0.18em] font-semibold text-[color:var(--brand-gold)]">FAST. RELIABLE. SECURE.</p>
          <h1 className="mt-2 font-extrabold leading-tight text-white text-[clamp(2.2rem,4.5vw,3.6rem)]">Coventry Locksmith — Emergency Locksmith Near You</h1>
          <p className="mt-4 text-[14px] md:text-[16px] lg:text-[17px] leading-7 text-white/80">
            Hello, I’m your local locksmith in Coventry, providing fast and effective solutions for lockouts, lock repairs and uPVC door/window issues. Also serving Kenilworth,
            Leamington Spa, Warwick, Nuneaton, Rugby & more.
          </p>

          <div className="mt-7 flex flex-wrap gap-1">
            <a
              href={`tel:${phone}`}
              className="w-full sm:w-auto inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold bg-[color:var(--brand-gold)] text-black shadow hover:brightness-95">
              <span aria-hidden>📞</span> Call {phone}
            </a>
            <a
              href={`mailto:${email}`}
              className="w-full sm:w-auto inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold border border-white/30 text-white bg-white/5 hover:bg-white/10">
              <span aria-hidden>✉️</span> Email
            </a>
            <a
              href={wa}
              className="w-full sm:w-auto inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold border border-white/30 text-white bg-white/5 hover:bg-white/10">
              <span aria-hidden>💬</span> WhatsApp
            </a>
          </div>
        </div>

        {/* RIGHT – mobil: flux normal; desktop: overlay exact ca înainte */}
        <div className="relative -mt-8 sm:-mt-10 md:mt-0 md:min-h-[320px] py-10">
          {/* CHIPS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12px] md:text-[13px] md:absolute md:top-0 md:left-0 md:right-0 md:px-4 md:pt-0">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/25 text-white bg-white/10 backdrop-blur-md shadow-[0_6px_20px_rgba(0,0,0,0.35)]">
              <ChipIcon name="pin" /> 24/7 Locksmith Service
            </div>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/25 text-white bg-white/10 backdrop-blur-md shadow-[0_6px_20px_rgba(0,0,0,0.35)]">
              <ChipIcon name="wrench" /> Transparent Pricing
            </div>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/25 text-white bg-white/10 backdrop-blur-md shadow-[0_6px_20px_rgba(0,0,0,0.35)]">
              <ChipIcon name="van" /> Card &amp; Cash
            </div>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/25 text-white bg-white/10 backdrop-blur-md shadow-[0_6px_20px_rgba(0,0,0,0.35)]">
              <ChipIcon name="clock" /> uPVC Specialists
            </div>
          </div>

          {/* BADGES */}
          <div className="mt-2 md:mt-0 md:absolute md:top-36 md:left-0 md:right-0 md:px-4">
            <div className="rounded-xl bg-black/35 backdrop-blur-md border border-white/15 px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-5 inline-flex md:inline-flex flex-wrap items-center gap-4 md:gap-6 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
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

          {/* GOOGLE – mobil sub badges; desktop colț stânga-jos */}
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
            <div className="flex flex-col leading-tight">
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

        {/* BENEFITS – ascunse pe ecrane mici */}
        <ul className="hidden md:grid mt-6 md:mt-8 grid-cols-2 gap-x-10 gap-y-3 md:col-span-2">
          <Bullet icon="pin">Local Locksmith in Coventry</Bullet>
          <Bullet icon="unlock">We Open ANY Door</Bullet>
          <Bullet icon="clock">Fast Response • 24/7</Bullet>
          <Bullet icon="van">30 mins to your door</Bullet>
          <Bullet icon="shield">2-Year Warranty on Locks</Bullet>
          <Bullet icon="star">DBS Checked • 5★ Google</Bullet>
        </ul>
      </div>
    </section>
  );
}
