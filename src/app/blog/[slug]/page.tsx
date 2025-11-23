// src/app/blog/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "../posts";

// pentru static export
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

// 👇 Observă tipul: params este Promise<{ slug: string }>
type Props = { params: Promise<{ slug: string }> };

// 👇 devine async și "await params"
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Neighbourhood Locksmiths`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `/blog/${post.slug}`,
    },
  };
}

// 👇 și componenta devine async
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-slate-900" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(1000px_500px_at_10%_-10%,rgba(245,179,1,0.18),transparent_60%)]" />
        <div className="mx-auto w-full max-w-[1100px] px-4 py-16 md:py-24 text-white">
          <p className="text-[11px] tracking-[0.18em] font-semibold text-[color:var(--brand-gold,#f5b301)]">ARTICLE</p>
          <h1 className="mt-2 text-3xl md:text-5xl font-extrabold">{post.title}</h1>
          <p className="mt-3 text-white/85">{new Date(post.date).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}</p>
        </div>
      </section>

      {/* CONTENT (simplu) */}
      <section className="mx-auto w-full max-w-[1100px] px-4 py-10 md:py-14">
        <article className="prose max-w-none prose-slate">
          {post.content.split("\n").map((line, i) => {
            if (line.startsWith("### "))
              return (
                <h3 key={i} className="mt-8">
                  {line.replace("### ", "")}
                </h3>
              );
            if (line.startsWith("#### "))
              return (
                <h4 key={i} className="mt-6">
                  {line.replace("#### ", "")}
                </h4>
              );
            if (line.startsWith("> ")) return <blockquote key={i}>{line.replace("> ", "")}</blockquote>;
            if (line.trim() === "") return <br key={i} />;
            return <p key={i}>{line}</p>;
          })}
        </article>
      </section>

      {/* Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            datePublished: post.date,
            url: `/blog/${post.slug}`,
            description: post.excerpt,
          }),
        }}
      />
    </main>
  );
}
