import type { CmsPage } from "@/types/cms";

const pages: CmsPage[] = [
  {
    _id: "page-1",
    name: "Home",
    slug: "home",
    description: "Mongolia's premier tour and travel agency",
    content: `<h1>Discover the Secret History of Mongolia</h1>
<p>Embark on an unforgettable journey through Mongolia's vast steppes, ancient traditions, and nomadic culture. From the Gobi Desert to the Altai Mountains, experience a land where history comes alive.</p>
<p>Our expertly curated tours take you off the beaten path to explore hidden monasteries, dinosaur fossil sites, and the legendary landscapes that shaped one of the world's greatest empires.</p>`,
    status: "published",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-06-01T00:00:00Z",
  },
  {
    _id: "page-2",
    name: "About",
    slug: "about",
    description: "Learn about The Mongolian Secret History",
    content: `<h2>Our Story</h2>
<p>The Mongolian Secret History was born from a passion for sharing Mongolia's hidden wonders. Founded by local travel experts, we specialize in authentic experiences that connect travelers with Mongolia's rich heritage.</p>
<p>Our team consists of experienced guides, historians, and nomadic hospitality professionals who ensure every journey is safe, educational, and transformative.</p>`,
    status: "published",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-06-01T00:00:00Z",
  },
  {
    _id: "page-3",
    name: "Tours",
    slug: "tours",
    description: "Our curated Mongolia tour packages",
    content: `<h2>Explore Our Tours</h2>
<p>From short city breaks to epic cross-country expeditions, we offer tours for every type of traveler. Each itinerary is crafted to showcase Mongolia's diverse landscapes, wildlife, and cultural treasures.</p>`,
    status: "published",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-06-01T00:00:00Z",
  },
  {
    _id: "page-4",
    name: "Accommodation",
    slug: "accommodation",
    description: "Where to stay in Mongolia",
    content: `<h2>Find Your Home on the Steppe</h2>
<p>Choose from luxury hotels in Ulaanbaatar, traditional ger camps in the countryside, and cozy guesthouses in rural villages. We partner with trusted providers to ensure comfort wherever your journey takes you.</p>`,
    status: "published",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-06-01T00:00:00Z",
  },
  {
    _id: "page-5",
    name: "Plan Your Trip",
    slug: "plan-trip",
    description: "Everything you need to plan your Mongolia adventure",
    content: `<h2>Plan Your Mongolia Adventure</h2>
<p>Prepare for your journey with our comprehensive travel guide. Learn about visa requirements, best times to visit, packing lists, cultural etiquette, and essential tips for traveling in Mongolia.</p>`,
    status: "published",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-06-01T00:00:00Z",
  },
  {
    _id: "page-6",
    name: "Pricing",
    slug: "pricing",
    description: "Transparent pricing for all our tours",
    content: `<h2>Our Pricing</h2>
<p>We believe in transparent, fair pricing. Our tour packages include all accommodation, meals, transport, guide services, and park entrance fees. No hidden costs, no surprises.</p>`,
    status: "published",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-06-01T00:00:00Z",
  },
  {
    _id: "page-7",
    name: "Testimonials",
    slug: "testimonials",
    description: "What our travelers say",
    content: `<h2>Traveler Stories</h2>
<p>Hear from travelers who have experienced Mongolia with us. Their stories capture the magic, wonder, and transformative power of exploring this incredible country.</p>`,
    status: "published",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-06-01T00:00:00Z",
  },
  {
    _id: "page-8",
    name: "Contact",
    slug: "contact",
    description: "Get in touch with us",
    content: `<h2>Contact Us</h2>
<p>Ready to start your Mongolia adventure? Reach out to our team and we'll help you plan the perfect trip.</p>`,
    status: "published",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-06-01T00:00:00Z",
  },
  {
    _id: "page-9",
    name: "Terms & Conditions",
    slug: "terms",
    description: "Our booking terms and conditions",
    content: `<h2>Terms & Conditions</h2>
<p>Please read our booking terms and conditions carefully before making a reservation. They outline cancellation policies, payment terms, and important legal information.</p>`,
    status: "published",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-06-01T00:00:00Z",
  },
];

const pageMap = new Map(pages.map((p) => [p.slug, p]));

export function getPages(_locale?: string): CmsPage[] {
  return pages;
}

export function getPageBySlug(
  slug: string,
  _locale?: string
): CmsPage | null {
  return pageMap.get(slug) ?? null;
}
