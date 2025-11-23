// src/lib/locations.ts
export type City = { slug: string; name: string; eta?: string };

// acceptă și undefined, ca să nu crape la .toLowerCase()
export const slugify = (s?: string) =>
  (s ?? "")
    .toString()
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

// LISTA
const RAW: Array<{ name: string; eta?: string }> = [
  { name: "Coventry", eta: "20–40 min" },
  { name: "Warwick", eta: "30–45 min" },
  { name: "Rugby", eta: "30–45 min" },
  { name: "Hinckley", eta: "30–45 min" },
  { name: "Stratford-upon-Avon", eta: "30–45 min" },
  { name: "Nuneaton", eta: "25–40 min" },
  { name: "Leamington Spa", eta: "30–45 min" },
  { name: "Kenilworth", eta: "30–45 min" },
  { name: "Solihull", eta: "35–55 min" },

  { name: "Colchester", eta: "45–60 min" },
  { name: "Ipswich", eta: "50–70 min" },
  { name: "Clacton on Sea", eta: "50–70 min" },

  { name: "Chesterfield", eta: "35–55 min" },
  { name: "Matlock", eta: "40–60 min" },
  { name: "Staveley", eta: "35–55 min" },
  { name: "Clowne", eta: "35–55 min" },
  { name: "Bolsover", eta: "35–55 min" },
  { name: "Dronfield", eta: "35–55 min" },
  { name: "Sheffield", eta: "45–65 min" },
];

export const cities: City[] = RAW.map((r) => ({
  name: r.name,
  slug: slugify(r.name),
  eta: r.eta ?? "within the hour",
})).sort((a, b) => a.name.localeCompare(b.name));

// API
export async function getAllCities(): Promise<City[]> {
  return cities;
}

// întoarce null dacă slug e lipsă sau nu există în listă
export async function getCityOrNull(slug?: string): Promise<City | null> {
  const s = slugify(slug);
  if (!s) return null;
  return cities.find((x) => x.slug === s) ?? null;
}

// varianta care aruncă (dacă vrei să o folosești altundeva)
export async function getCity(slug?: string): Promise<City> {
  const c = await getCityOrNull(slug);
  if (!c) throw new Error("City not found");
  return c;
}
