"use client";
import Image from "next/image";

export default function Steps() {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP || "https://wa.me/";
  return (
    <section className="relative overflow-hidden">
      {/* fundal deschis, subtil */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white to-slate-50" />

      <div className="container mx-auto px-4 py-14 md:py-20">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center">
          Get Your Fixed Price in <span className="text-[color:var(--brand-gold)]">Three Easy Steps</span>
        </h2>

        {/* cards */}
        <div className="mt-10 grid gap-6 sm:gap-8 md:grid-cols-3">
          {/* Step 1 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-7 shadow-[0_10px_30px_rgba(2,6,23,0.06)]">
            <div className="flex items-center justify-center">
              <Image
                src="/steps/take-photo.png" // pune aici icon-ul tău
                alt="Take a photo"
                width={144}
                height={144}
                className="h-24 w-24 md:h-28 md:w-28"
                priority
              />
            </div>
            <h3 className="mt-5 text-center text-xl font-bold text-slate-900">1. Take a Photo</h3>
            <p className="mt-2 text-center text-slate-600">Snap a clear picture of the lock or issue.</p>
          </div>

          {/* Step 2 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-7 shadow-[0_10px_30px_rgba(2,6,23,0.06)]">
            <div className="flex items-center justify-center">
              <Image
                src="/steps/whatsapp.png" // icon WhatsApp
                alt="Send it on WhatsApp"
                width={144}
                height={144}
                className="h-24 w-24 md:h-28 md:w-28"
              />
            </div>
            <h3 className="mt-5 text-center text-xl font-bold text-slate-900">2. Send It On WhatsApp</h3>
            <p className="mt-2 text-center text-slate-600">Share it with us instantly via WhatsApp.</p>
          </div>

          {/* Step 3 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-7 shadow-[0_10px_30px_rgba(2,6,23,0.06)]">
            <div className="flex items-center justify-center">
              <Image
                src="/steps/fixed-quote.png" // icon quote
                alt="Get a fixed price"
                width={144}
                height={144}
                className="h-24 w-24 md:h-28 md:w-28"
              />
            </div>
            <h3 className="mt-5 text-center text-xl font-bold text-slate-900">3. Get a Fixed Price</h3>
            <p className="mt-2 text-center text-slate-600">Receive your no-obligation fixed quote straight away.</p>
          </div>
        </div>

        {/* CTA WhatsApp */}
        <div className="mt-10 flex justify-center">
          <a
            href={wa}
            className="inline-flex items-center gap-2 rounded-full px-6 md:px-8 py-3 md:py-3.5 text-base md:text-lg font-semibold
                       bg-[#25D366] text-white shadow hover:brightness-95 transition"
            aria-label="Open WhatsApp">
            <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden>
              <path
                fill="currentColor"
                d="M19.1 17.2c-.3-.2-1.7-.8-1.9-.9s-.4-.1-.6.1-.7.9-.9 1.1-.3.2-.6.1a7.9 7.9 0 0 1-2.3-1.4 8.2 8.2 0 0 1-1.5-1.8c-.2-.3 0-.4.1-.6l.4-.5c.1-.1.1-.3.2-.5s0-.3 0-.4-.6-1.6-.8-2.1-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.1s1 2.4 1.1 2.5 2 3 4.8 4.2c.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4s-.3-.2-.6-.4zM16 4a12 12 0 0 0-10.2 18l-1.7 6 6.2-1.6A12 12 0 1 0 16 4z"
              />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
