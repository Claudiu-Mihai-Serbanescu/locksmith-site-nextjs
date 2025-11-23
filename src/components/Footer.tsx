"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const phone = process.env.NEXT_PUBLIC_PHONE || "+44 7539 182 603";
  const email = process.env.NEXT_PUBLIC_EMAIL || "info@neighbourhoodlocksmiths.co.uk";
  const domain = process.env.NEXT_PUBLIC_DOMAIN || "neighbourhoodlocksmiths.co.uk";
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0b1220] text-slate-200 border-t border-[color:var(--brand-gold)]/20">
      {/* Top: brand + blurb + 24/7 callout */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid gap-8 md:grid-cols-[auto,1fr,auto] items-start">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Neighbourhood Locksmiths" width={160} height={48} className="h-10 w-auto" priority />
          </div>

          <p className="text-sm/6 text-slate-300">
            Neighbourhood Locksmiths provides 24/7 emergency locksmith services for residential and commercial clients: door openings, lock repairs and replacements, uPVC
            door/window specialists, high-security cylinder installation and advice. For a free, no-obligation quote, call{" "}
            <a className="text-[color:var(--brand-gold)] hover:underline" href={`tel:${phone}`}>
              {phone}
            </a>{" "}
            or email{" "}
            <a className="text-[color:var(--brand-gold)] hover:underline" href={`mailto:${email}`}>
              {email}
            </a>
            .
          </p>

          <div className="inline-flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 border border-white/10">
            <svg viewBox="0 0 24 24" className="size-5 text-[color:var(--brand-gold)]" aria-hidden>
              <path fill="currentColor" d="M12 22a9 9 0 1 1 0-18 9 9 0 0 1 0 18Zm1-8.41 3.3 3.3-1.42 1.42L11 14.83V7h2v6.59Z" />
            </svg>
            <div className="text-sm">
              <div className="font-semibold">24/7 Lock Replacement</div>
              <div className="text-slate-400">Fast • Transparent • Guaranteed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle: 4 columns */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-10 grid gap-10 md:grid-cols-4">
          {/* Contact */}
          <div>
            <h3 className="text-slate-100 font-bold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="size-4 text-[color:var(--brand-gold)]" aria-hidden>
                  <path
                    fill="currentColor"
                    d="M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.5 2.6.8 4 .8.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 7c0-.6.4-1 1-1h3.1c.6 0 1 .4 1 1 0 1.4.3 2.8.8 4 .1.4 0 .8-.3 1l-2 1.8Z"
                  />
                </svg>
                <a href={`tel:${phone}`} className="hover:text-white">
                  {phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="size-4 text-[color:var(--brand-gold)]" aria-hidden>
                  <path fill="currentColor" d="M20 4H4c-1.1 0-2 .9-2 2v12a2 2 0 0 0 2 2h16c1.1 0 2-.9 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
                </svg>
                <a href={`mailto:${email}`} className="hover:text-white">
                  {email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="size-4 text-[color:var(--brand-gold)]" aria-hidden>
                  <path
                    fill="currentColor"
                    d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7 0-.7 0-.7 1.2.1 1.8 1.3 1.8 1.3 1 1.8 2.7 1.3 3.4 1 .1-.7.4-1.2.7-1.5-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 .9-2.7 0-.2-.4-1.3.1-2.7 0 0 .8-.3 2.8 1 .8-.2 1.6-.3 2.4-.3s1.6.1 2.4.3c2-1.3 2.8-1 2.8-1 .5 1.4.1 2.5.1 2.7.6.7.9 1.6.9 2.7 0 3.9-2.4 4.8-4.6 5 .4.3.8 1 .8 2v3c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"
                  />
                </svg>
                <a href={`https://${domain}`} className="hover:text-white">
                  {domain}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-slate-100 font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/lock-replacement" className="hover:text-white">
                  Lock Replacement
                </Link>
              </li>
              <li>
                <Link href="/services/lock-repairs" className="hover:text-white">
                  Lock Repairs
                </Link>
              </li>
              <li>
                <Link href="/services/safe-opening" className="hover:text-white">
                  Safe Opening
                </Link>
              </li>
              <li>
                <Link href="/services/burglary-repair" className="hover:text-white">
                  Burglary Repair Service
                </Link>
              </li>
              <li>
                <Link href="/services/new-locks" className="hover:text-white">
                  New Locks
                </Link>
              </li>
            </ul>
          </div>

          {/* Quicklinks */}
          <div>
            <h3 className="text-slate-100 font-bold mb-4">Quicklinks</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-white">
                  Areas We Cover
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Badges & Payments */}
          <div>
            <div className="flex items-center gap-4">
              <Image src="/badges/ukla.png" alt="UK Locksmiths Association" width={72} height={72} className="h-16 w-auto rounded bg-white" />
              <Image src="/badges/google-reviews.png" alt="Google Reviews" width={120} height={48} className="h-10 w-auto" />
            </div>

            <div className="mt-6 flex items-center gap-4">
              <Image src="/badges/visa.png" alt="Visa" width={64} height={28} className="h-7 w-auto opacity-90" />
              <Image src="/badges/mastercard.png" alt="Mastercard" width={64} height={28} className="h-7 w-auto opacity-90" />
              <Image src="/badges/applepay.png" alt="Apple Pay" width={64} height={28} className="h-7 w-auto opacity-90" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>© {year} The Neighbourhood Locksmiths Ltd • All rights reserved.</div>
          <div className="flex items-center gap-4">
            <Link href="/cookies" className="hover:text-slate-200">
              Cookies
            </Link>
            <span className="opacity-40">•</span>
            <Link href="/sitemap.xml" className="hover:text-slate-200">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
