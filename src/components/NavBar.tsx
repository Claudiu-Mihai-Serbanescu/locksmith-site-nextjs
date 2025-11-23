"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/locations", label: "Locations" },
  { href: "/about", label: "About" },
  // { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-black/95 backdrop-blur border-b border-[color:var(--brand-gold)]/20">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Neighbourhood Locksmiths"
              width={360}
              height={120}
              priority
              sizes="(max-width: 640px) 120px, (max-width: 1024px) 180px, 240px"
              className="w-auto h-10 sm:h-12 md:h-[42px] lg:h-[58px] xl:h-[66px]"
            />
            <span className="sr-only">Neighbourhood Locksmiths</span>
          </Link>

          {/* burger doar pe mobil */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="ml-auto md:hidden inline-flex items-center justify-center rounded-md p-2 text-white hover:text-[color:var(--brand-gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-gold)]"
            aria-label="Open menu"
            aria-expanded={open}>
            {open ? "✕" : "☰"}
          </button>

          {/* nav desktop */}
          <nav className="ml-auto hidden md:flex items-center gap-6 text-sm">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={pathname === l.href ? "text-[color:var(--brand-gold)] font-medium" : "text-white/90 hover:text-[color:var(--brand-gold)]"}>
                {l.label}
              </Link>
            ))}
          </nav>

          <a
            href={`tel:${process.env.NEXT_PUBLIC_PHONE}`}
            className="hidden sm:inline-flex md:inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold
                       bg-[color:var(--brand-gold)] text-black shadow hover:brightness-95 ml-3">
            Call {process.env.NEXT_PUBLIC_PHONE}
          </a>
        </div>

        {/* dropdown mobil */}
        {open && (
          <div className="md:hidden border-t border-white/10">
            <div className="container mx-auto px-4 py-3 flex flex-col gap-3">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={pathname === l.href ? "text-[color:var(--brand-gold)] font-medium" : "text-white/90 hover:text-[color:var(--brand-gold)]"}>
                  {l.label}
                </Link>
              ))}
              <a
                href={`tel:${process.env.NEXT_PUBLIC_PHONE}`}
                className="mt-2 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold
                           bg-[color:var(--brand-gold)] text-black shadow hover:brightness-95">
                Call {process.env.NEXT_PUBLIC_PHONE}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
