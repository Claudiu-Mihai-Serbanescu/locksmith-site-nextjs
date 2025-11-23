"use client";
import { useEffect, useMemo, useState } from "react";

type Review = { name: string; rating: number; text: string; date?: string; source?: "Google" | "Customer"; url?: string };

export default function ReviewsSection({ title = "TESTIMONIALS", cityName, reviews }: { title?: string; cityName?: string; reviews?: Review[] }) {
  const gLink = process.env.NEXT_PUBLIC_GOOGLE_LINK || "#";
  const gRating = parseFloat(process.env.NEXT_PUBLIC_GOOGLE_RATING || "4.9");
  const gCount = process.env.NEXT_PUBLIC_GOOGLE_REVIEWS || "280+";
  const hasGoogleLink = gLink !== "#";

  const data = useMemo<Review[]>(
    () =>
      reviews ?? [
        {
          name: "Lewis C.",
          rating: 5,
          text: "Called out for a locked door at my flat. Arrived quickly, gained entry non-destructively and advised on a better cylinder. Clear price, friendly and professional.",
          date: "15/10/2025",
          source: "Customer",
        },
        {
          name: "Amelia R.",
          rating: 5,
          text: "Replaced two locks and realigned a uPVC door. Closes perfectly now. Tidy workmanship and great communication throughout. Highly recommend.",
          date: "11/10/2025",
          source: "Customer",
        },
        {
          name: "James M.",
          rating: 5,
          text: "Lost keys late at night. Arrived in ~25 minutes and gained entry without drilling. Fitted an anti-snap cylinder as an upgrade. Top service.",
          date: "03/10/2025",
          source: "Customer",
        },
        {
          name: "Priya S.",
          rating: 5,
          text: "Fixed the multipoint mechanism on our front door. No need to replace the whole strip which saved money. Door works smoothly again.",
          date: "28/09/2025",
          source: "Customer",
        },
        {
          name: "Martin L.",
          rating: 5,
          text: "Office door latch kept sticking. Quickly diagnosed the issue, replaced the part and provided an invoice on-site. Very efficient.",
          date: "24/09/2025",
          source: "Customer",
        },
        {
          name: "Hannah W.",
          rating: 5,
          text: "Transparent fixed price agreed before starting, no hidden fees. Whole job took under 30 minutes. Very impressed.",
          date: "19/09/2025",
          source: "Customer",
        },
        {
          name: "Ben T.",
          rating: 5,
          text: "Fast response to a shop lockout. Opened the shutter lock and fitted a new cylinder before opening time. Life saver!",
          date: "12/09/2025",
          source: "Customer",
        },
        {
          name: "Olivia P.",
          rating: 5,
          text: "Rekeyed all external doors and supplied keyed-alike cylinders. Clear advice on security and insurance requirements. Excellent work.",
          date: "08/09/2025",
          source: "Customer",
        },
      ],
    [reviews]
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Neighbourhood Locksmiths",
    areaServed: cityName || "West Midlands",
    aggregateRating: { "@type": "AggregateRating", ratingValue: gRating, reviewCount: gCount.toString().replace(/[^\d]/g, "") || "280" },
    review: data
      .slice(0, 6)
      .map((r) => ({
        "@type": "Review",
        author: { "@type": "Person", name: r.name },
        reviewRating: { "@type": "Rating", ratingValue: r.rating },
        reviewBody: r.text,
        datePublished: r.date,
        url: r.url,
      })),
  };

  return (
    <section className="bg-slate-50">
      <div className="mx-auto w-full max-w-[1700px] px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-wide text-slate-900">{title}</h2>
          <p className="mt-3 text-slate-600">
            Based near the Spaghetti Junction, I cover the whole West Midlands. Typical response time is 20–45 minutes. Pricing is transparent and does not depend on distance.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4">
            <SummaryCard rating={gRating} count={gCount} link={gLink} hasLink={hasGoogleLink} cityName={cityName} />
          </div>
          <div className="lg:col-span-8">
            <ReviewsSlider reviews={data} hasGoogleLink={hasGoogleLink} />
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}

/* ==================== Slider (reviews only) ==================== */
function ReviewsSlider({ reviews, hasGoogleLink }: { reviews: Review[]; hasGoogleLink: boolean }) {
  const [perView, setPerView] = useState(1);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const md = matchMedia("(min-width:768px)"),
      xl = matchMedia("(min-width:1280px)");
    const upd = () => setPerView(xl.matches ? 3 : md.matches ? 2 : 1);
    upd();
    md.addEventListener("change", upd);
    xl.addEventListener("change", upd);
    return () => {
      md.removeEventListener("change", upd);
      xl.removeEventListener("change", upd);
    };
  }, []);

  const maxIndex = Math.max(0, reviews.length - perView);
  useEffect(() => setIndex((i) => Math.min(i, maxIndex)), [perView, reviews.length]);

  return (
    <div className="relative">
      <NavBtn side="left" disabled={index === 0} onClick={() => setIndex((i) => Math.max(0, i - 1))} />
      <NavBtn side="right" disabled={index === maxIndex} onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))} />

      <div className="overflow-hidden">
        <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * (100 / perView)}%)` }}>
          {reviews.map((r, i) => (
            <div key={i} className="px-2 shrink-0" style={{ width: `${100 / perView}%` }}>
              <ReviewCard review={r} hasGoogleLink={hasGoogleLink} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-slate-900" : "w-2.5 bg-slate-300 hover:bg-slate-400"}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ==================== Cards ==================== */
function SummaryCard({ rating, count, link, hasLink, cityName }: { rating: number; count: string; link: string; hasLink: boolean; cityName?: string }) {
  return (
    <article className="h-full rounded-2xl bg-white border border-slate-200 shadow-sm p-6 text-center flex flex-col items-center justify-between">
      <div className="mb-4 flex items-center justify-center">
        <div className="relative h-14 w-14 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden">
          <span className="absolute inset-0 flex items-center justify-center text-slate-700 text-2xl">🔒</span>
        </div>
      </div>
      <h3 className="text-[16px] font-bold text-slate-900">Neighbourhood Locksmiths {cityName || "West Midlands"}</h3>
      <div className="mt-2">
        <div className="text-[20px] font-extrabold text-amber-500">{rating.toFixed(1)}</div>
        <div className="mt-1 flex items-center justify-center gap-1">
          <Stars n={5} />
        </div>
        <p className="mt-2 text-sm text-slate-500">Based on {count} reviews</p>
        {!hasLink && <p className="text-[11px] text-slate-400 mt-1">Public links coming soon</p>}
      </div>
      {hasLink && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-[#1a73e8] text-white text-sm font-semibold shadow hover:brightness-110">
          review us on Google
        </a>
      )}
    </article>
  );
}

function ReviewCard({ review, hasGoogleLink }: { review: Review; hasGoogleLink: boolean }) {
  const [open, setOpen] = useState(false);
  const collapsed = "max-h-[7.2rem]"; // ~4 linii cu leading-7

  return (
    <article className="h-full rounded-3xl bg-white border border-slate-200 shadow-[0_10px_28px_rgba(2,6,23,0.06)] p-6 md:p-7">
      <div className="flex items-center gap-3">
        <Avatar name={review.name} />
        <div className="min-w-0">
          <div className="font-semibold text-slate-900">{review.name}</div>
          <div className="flex items-center gap-1">
            <Stars n={review.rating} />
          </div>
        </div>
      </div>

      <div className={`mt-4 text-[15px] leading-7 text-slate-700 overflow-hidden transition-[max-height] duration-300 ${open ? "max-h-[2000px]" : collapsed}`}>{review.text}</div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="text-[14px] font-medium text-[#1a73e8] hover:underline" onClick={() => setOpen((s) => !s)}>
            {open ? "Read less" : "Read more"}
          </button>
          {hasGoogleLink && (
            <a className="text-[14px] font-medium text-[#1a73e8] hover:underline" href={review.url || "#"} target="_blank" rel="noopener noreferrer">
              View on Google
            </a>
          )}
        </div>
        <span className="text-xs text-slate-500">
          {review.source ?? "Customer"}
          {review.date ? ` • ${review.date}` : ""}
        </span>
      </div>
    </article>
  );
}

/* ==================== UI bits & helpers ==================== */
function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" width="16" height="16" className={i < n ? "text-amber-400" : "text-slate-300"}>
          <path d="M10 1.6 12.6 7l6 .9-4.3 4.2 1 6L10 15.9 4.7 18.9l1-6L1.4 7.9l6-.9L10 1.6z" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}
function Avatar({ name }: { name: string }) {
  const l = (name?.trim()?.[0] || "U").toUpperCase();
  return <div className="h-12 w-12 rounded-full bg-gradient-to-br from-fuchsia-500 to-indigo-600 text-white flex items-center justify-center font-bold">{l}</div>;
}
function Chevron({ side }: { side: "left" | "right" }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" className="text-slate-700" aria-hidden>
      <path d={side === "left" ? "M12.5 3 6 9.5 12.5 16 14 14.5 9 9.5 14 4.5z" : "M7.5 3 14 9.5 7.5 16 6 14.5 11 9.5 6 4.5z"} fill="currentColor" />
    </svg>
  );
}
function NavBtn({ side, onClick, disabled }: { side: "left" | "right"; onClick: () => void; disabled: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={side === "left" ? "Previous" : "Next"}
      className={`hidden md:flex absolute ${side === "left" ? "-left-3" : "-right-3"} top-1/2 -translate-y-1/2 z-10 size-11 items-center justify-center rounded-full
                 bg-white/95 border border-slate-200 shadow hover:shadow-md disabled:opacity-40 disabled:cursor-not-allowed`}>
      <Chevron side={side} />
    </button>
  );
}
