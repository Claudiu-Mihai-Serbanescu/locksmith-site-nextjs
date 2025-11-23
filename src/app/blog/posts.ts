// src/app/blog/posts.ts
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  tags?: string[];
  content: string; // markdown simplu (sau text)
};

export const posts: Post[] = [
  {
    slug: "non-destructive-entry-explained",
    title: "Non-Destructive Entry: How We Open Doors Without Damage",
    excerpt: "Drilling is a last resort. Here’s how picks, decoders and bypass tools help us open doors cleanly and safely — and when drilling becomes necessary.",
    date: "2025-10-10",
    tags: ["Guides", "Home"],
    content: `
  ### What is non-destructive entry?
  
  Non-destructive entry (NDE) means opening a door **without damaging** the lock, cylinder or the door itself.
  In practice, we start with:
  - **Lock picking** (single-pin/raking)
  - **Cylinder decoding & bypasses**
  - **Latch slipping** (where appropriate)
  
  > Drilling is strictly a last resort — used only when mechanisms are failed beyond recovery or when security hardware prevents a clean open.
  
  #### When drilling is necessary
  - Severely **failed gearboxes** or broken internals
  - **Hardened** anti-snap cylinders that have been compromised
  - Time-critical emergency with **immediate access** required
  `,
  },
  {
    slug: "upvc-door-gearbox-troubles",
    title: "uPVC Door Feels Stiff? It Might Be the Gearbox",
    excerpt: "Handle lifts but won’t lock, or the key turns with no result? Learn common symptoms, quick checks you can do, and when to call a locksmith.",
    date: "2025-10-05",
    tags: ["uPVC", "Repairs"],
    content: `
  ### Common symptoms
  - Handle lifts but **doesn't engage** the hooks/bolts
  - Key turns but **no movement** inside
  - Door needs **shoulder** to latch
  
  ### Quick checks
  1. Try **lifting the handle fully** before key turn
  2. Check for **door dropping** (adjust hinges/striker plates)
  3. Lubricate **points of contact**, not the cylinder keyway
  
  If issues persist, the **gearbox** is likely worn or failed and should be replaced — usually **without changing** your entire strip.
  `,
  },
  {
    slug: "anti-snap-cylinders-worth-it",
    title: "Are Anti-Snap Cylinders Worth It?",
    excerpt: "A practical look at cost vs. protection, TS007 ratings, and where anti-snap upgrades make the most sense for homes and HMOs.",
    date: "2025-09-28",
    tags: ["Security", "Upgrades"],
    content: `
  ### TL;DR
  Yes — anti-snap cylinders with **TS007 3★** or **1★ + 2★ handle** give real-world protection against snap attacks.
  
  #### What to look for
  - Correct **size** (flush with handles, no protrusion)
  - **Verified** kite-mark ratings
  - Keys supplied via **carded** systems where possible
  `,
  },
].sort((a, b) => (a.date < b.date ? 1 : -1));

export function getAllPosts() {
  return posts;
}

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug) ?? null;
}
