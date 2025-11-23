// src/app/page.tsx
import Hero from "@/components/Hero";
import Steps from "@/components/Steps";
import AreasWeCover from "@/components/AreasWeCover";
import FAQ from "@/components/Faq";
import SeoServices from "@/components/SeoServices";
import CallCtaStrip from "@/components/CallCtaStrip";
import ReviewsSection from "@/components/ReviewsSection";
import ServicesShowcase from "@/components/ServicesShowcase";
// (poți adăuga și TrustBar, Reviews, Services etc. când vrei)

export default function Home() {
  return (
    <main>
      <Hero />
      <Steps />
      <ServicesShowcase />
      <CallCtaStrip />
      <ReviewsSection cityName="Coventry" />
      <SeoServices cityName="Coventry" locksmithName="Neighbourhood Locksmiths" eta="15–30 minutes" />
      <AreasWeCover />
      <FAQ />
    </main>
  );
}
