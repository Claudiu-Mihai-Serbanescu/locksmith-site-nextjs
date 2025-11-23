// src/app/locations/page.tsx
import { getAllCities } from "@/lib/locations";
import AreasWeCover from "@/components/AreasWeCover";
import HeroLocations from "@/components/HeroLocations";
import Faq from "@/components/Faq";

export const metadata = { title: "Service Area | Locations" };

export default async function LocationsPage() {
  const cities = await getAllCities();

  return (
    <main>
      {/* Hero generic (fără name/eta) */}
      <HeroLocations />
      <AreasWeCover />
      <Faq />
    </main>
  );
}
