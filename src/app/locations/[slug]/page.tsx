// src/app/locations/[slug]/page.tsx
import { getAllCities, getCityOrNull } from "@/lib/locations";
import HeroLocations from "@/components/HeroLocations";
import { notFound } from "next/navigation";
import Steps from "@/components/Steps";
import SeoServices from "@/components/SeoServices";
import CallCtaStrip from "@/components/CallCtaStrip";
import ReviewsSection from "@/components/ReviewsSection";
import ServicesShowcase from "@/components/ServicesShowcase";
import Faq from "@/components/Faq";

export const dynamicParams = false;
export const dynamic = "force-static";

export async function generateStaticParams() {
  const all = await getAllCities();
  return all.map((c) => ({ slug: c.slug }));
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = await getCityOrNull(slug);
  if (!city) notFound();

  return (
    <main>
      {/* Hero specific orașului */}
      <HeroLocations name={city.name} eta={city.eta} />
      <Steps />
      <ServicesShowcase />
      <ReviewsSection cityName="Coventry" />
      <CallCtaStrip />
      <SeoServices cityName="Coventry" locksmithName="Neighbourhood Locksmiths" eta="15–30 minutes" />
      <Faq cityName={city.name} />
    </main>
  );
}
