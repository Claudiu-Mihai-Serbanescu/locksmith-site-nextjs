// src/app/contact/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import CallCtaStrip from "@/components/CallCtaStrip";
import Steps from "@/components/Steps";
import FAQ from "@/components/Faq";

export const metadata: Metadata = {
  title: "Contact | Neighbourhood Locksmiths",
  description: "Get in touch for emergency callouts, lock repairs and uPVC services. Fast response, transparent pricing.",
};

export default function ContactPage() {
  return (
    <main className="bg-white">
      <ContactHero />
      <Steps />
      <CallCtaStrip />
      <FAQ />
    </main>
  );
}

/* ---------- Local-only hero component ---------- */
function Chip({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/25 text-white bg-white/10 backdrop-blur-md shadow-[0_6px_20px_rgba(0,0,0,0.35)] text-[12px] md:text-[13px]">
      {children}
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white bg-white/10 px-4 py-2 text-[12px] md:text-[13px]">
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
        <path fill="currentColor" d="M12 2 3 6v6c0 5.1 3.6 9.7 9 10 5.4-.3 9-4.9 9-10V6l-9-4Zm0 17.5-4.5-4.5 1.4-1.4L12 16.7l3.7-3.7 1.4 1.4L12 19.5Z" />
      </svg>
      {children}
    </span>
  );
}

function ContactHero() {
  const phone = process.env.NEXT_PUBLIC_PHONE || "";
  const email = process.env.NEXT_PUBLIC_EMAIL || "";
  const wa = process.env.NEXT_PUBLIC_WHATSAPP || "";

  return (
    <section className="relative isolate overflow-hidden text-white">
      {/* background split + gradients (same vibe as homepage) */}
      <div className="absolute inset-0 -z-10 grid md:grid-cols-2">
        <div className="relative">
          <Image src="/hero-left.jpg" alt="" fill priority className="object-cover object-center" />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>
        <div className="relative">
          <Image src="/locksmith-coventry.jpg" alt="On the road" fill priority className="object-cover object-left" />
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1700px] px-4 pt-24 pb-12 md:py-24 grid md:grid-cols-2 gap-10">
        {/* LEFT */}
        <div className="max-w-2xl">
          <p className="text-[11px] md:text-[12px] tracking-[0.18em] font-semibold text-[color:var(--brand-gold,#f5b301)]">WE’RE HERE TO HELP</p>
          <h1 className="mt-2 font-extrabold leading-tight text-[clamp(2.2rem,4.5vw,3.6rem)]">Contact Neighbourhood Locksmiths</h1>
          <p className="mt-4 text-[15px] md:text-[16px] lg:text-[17px] leading-7 text-white/85">
            Fast response across the area. Call, WhatsApp or email — we’ll confirm a clear ETA and fixed price.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {phone && (
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold
                           bg-[color:var(--brand-gold,#f5b301)] text-black shadow hover:brightness-95">
                <span aria-hidden>📞</span> {phone}
              </a>
            )}
            {email && (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold
                           border border-white/30 text-white bg-white/5 hover:bg-white/10">
                <span aria-hidden>✉️</span> Email
              </a>
            )}
            {wa && (
              <a
                href={wa}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold
                           border border-white/30 text-white bg-white/5 hover:bg-white/10">
                <span aria-hidden>💬</span> WhatsApp
              </a>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="md:pl-4">
          <div className="grid grid-cols-2 gap-3">
            <Chip>24/7 Emergency</Chip>
            <Chip>Transparent Pricing</Chip>
            <Chip>uPVC Specialists</Chip>
            <Chip>Card &amp; Cash</Chip>
          </div>

          <div className="mt-6 rounded-xl bg-white/5 border border-white/15 backdrop-blur px-4 py-4 inline-flex flex-wrap items-center gap-4 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
            <Badge>DBS Checked</Badge>
            <Badge>12–24m Parts Warranty</Badge>
            <Badge>Non-Destructive Entry First</Badge>
          </div>
        </div>
      </div>
    </section>
  );
}
