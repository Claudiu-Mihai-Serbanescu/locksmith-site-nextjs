// src/app/blog/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "./posts";

export const metadata: Metadata = {
  title: "Blog | Neighbourhood Locksmiths",
  description: "Tips on door security, uPVC maintenance, lock upgrades and practical guides.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-slate-900" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(1000px_500px_at_10%_-10%,rgba(245,179,1,0.18),transparent_60%)]" />
        <div className="mx-auto w-full max-w-[1700px] px-4 py-16 md:py-24 text-white">
          <p className="text-[11px] tracking-[0.18em] font-semibold text-[color:var(--brand-gold,#f5b301)]">TIPS & GUIDES</p>
          <h1 className="mt-2 text-3xl md:text-5xl font-extrabold">Blog</h1>
          <p className="mt-3 max-w-2xl text-white/85">Straightforward security advice and practical how-tos from a local locksmith.</p>
        </div>
      </section>

      {/* LIST */}
      <section className="mx-auto w-full max-w-[1700px] px-4 py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.slug} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-sm text-slate-500">
                {new Date(p.date).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </div>
              <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                <Link href={`/blog/${p.slug}`} className="hover:underline">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-2 text-slate-700">{p.excerpt}</p>
              {p.tags?.length ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full bg-slate-100 text-slate-700 text-xs px-2.5 py-1 border border-slate-200">
                      {t}
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="mt-5">
                <Link href={`/blog/${p.slug}`} className="inline-flex items-center gap-1 text-[14px] font-semibold text-slate-900">
                  Read more
                  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden>
                    <path d="M7 5l6 5-6 5V5z" fill="currentColor" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Schema.org list */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Neighbourhood Locksmiths Blog",
            blogPost: posts.map((p) => ({
              "@type": "BlogPosting",
              headline: p.title,
              datePublished: p.date,
              url: `/blog/${p.slug}`,
              description: p.excerpt,
            })),
          }),
        }}
      />
    </main>
  );
}
