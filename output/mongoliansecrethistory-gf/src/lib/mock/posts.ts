import type { Post } from "@/types/cms";

const posts: Post[] = [
  {
    _id: "post-1",
    title: "The Best Time to Visit Mongolia: A Seasonal Guide",
    slug: "best-time-to-visit-mongolia",
    excerpt:
      "Discover the perfect season for your Mongolian adventure, from summer Naadam festivals to winter eagle hunting.",
    content: `<h2>When to Go</h2>
<p>Mongolia's extreme continental climate means each season offers a completely different experience. Summer (June–August) is the peak travel season with warm temperatures and vibrant festivals. Spring (April–May) brings green landscapes and fewer crowds. Autumn (September–October) offers stunning golden steppes and excellent photography conditions. Winter (November–March) is for the adventurous — temperatures drop to -40°C but you'll witness the breathtaking Eagle Festival.</p>
<p>For first-time visitors, we recommend June through September when the weather is most favorable and the countryside is at its most beautiful.</p>`,
    featuredImage: { _id: "img-post-1", url: "/placeholder-blog-1.jpg", name: "Mongolia landscape" },
    status: "published",
    categories: [
      { _id: "cat-1", name: "Travel Tips", slug: "travel-tips" },
    ],
    publishedDate: "2026-05-15T00:00:00Z",
    createdAt: "2026-05-10T00:00:00Z",
    updatedAt: "2026-05-15T00:00:00Z",
  },
  {
    _id: "post-2",
    title: "Mongolian Cuisine: A Culinary Journey Through the Steppe",
    slug: "mongolian-cuisine-guide",
    excerpt:
      "From hearty buuz dumplings to airag fermented mare's milk, explore the unique flavors of Mongolia.",
    content: `<h2>Taste of Mongolia</h2>
<p>Mongolian cuisine is a reflection of its nomadic heritage — hearty, simple, and deeply satisfying. The staple dishes revolve around meat (mutton, beef, and horse) and dairy products. Buuz (steamed dumplings) are a national favorite, especially during Tsagaan Sar (Lunar New Year). Khuushuur (fried meat pastries) and khorkhog (mutton cooked with hot stones) are must-tries for any visitor.</p>
<p>Don't leave without tasting airag — a mildly alcoholic fermented mare's milk that Mongolians have enjoyed for centuries. It's an acquired taste but a true cultural experience.</p>`,
    featuredImage: { _id: "img-post-2", url: "/placeholder-blog-2.jpg", name: "Mongolian food" },
    status: "published",
    categories: [
      { _id: "cat-2", name: "Cultural", slug: "cultural" },
    ],
    publishedDate: "2026-04-20T00:00:00Z",
    createdAt: "2026-04-15T00:00:00Z",
    updatedAt: "2026-04-20T00:00:00Z",
  },
  {
    _id: "post-3",
    title: "Gobi Desert Expedition: Dinosaur Fossils and Flaming Cliffs",
    slug: "gobi-desert-expedition",
    excerpt:
      "Journey to the legendary Gobi Desert where dinosaurs once roamed and nomadic herders still thrive.",
    content: `<h2>The Gobi Awaits</h2>
<p>The Gobi Desert is one of Mongolia's most extraordinary destinations. Stretching across the southern part of the country, this vast landscape of sand dunes, rocky canyons, and dramatic cliffs holds some of the world's most important dinosaur fossil discoveries. The Flaming Cliffs (Bayanzag) are famous for the first discovery of dinosaur eggs in the 1920s.</p>
<p>Today, visitors can explore the Gobi's otherworldly terrain on guided expeditions, visit nomadic families, and camp under some of the darkest skies on Earth for unparalleled stargazing.</p>`,
    featuredImage: { _id: "img-post-3", url: "/placeholder-blog-3.jpg", name: "Gobi Desert" },
    status: "published",
    categories: [
      { _id: "cat-3", name: "Adventure", slug: "adventure" },
    ],
    publishedDate: "2026-03-10T00:00:00Z",
    createdAt: "2026-03-05T00:00:00Z",
    updatedAt: "2026-03-10T00:00:00Z",
  },
  {
    _id: "post-4",
    title: "Naadam Festival: Mongolia's Biggest Celebration",
    slug: "naadam-festival-guide",
    excerpt:
      "Experience the thrill of Mongolia's Three Manly Games — wrestling, horse racing, and archery.",
    content: `<h2>The Spirit of Naadam</h2>
<p>Naadam Festival, held annually from July 11–13, is Mongolia's most important cultural event. Known locally as "Three Manly Games," it showcases wrestling, horse racing, and archery — skills essential to the nomadic warrior tradition. The festival opens with a spectacular parade featuring athletes, musicians, and monks in colorful ceremonial robes.</p>
<p>While the main celebration takes place in Ulaanbaatar's Central Stadium, smaller Naadam festivals occur in every province, offering a more intimate experience. The horse races, featuring child jockeys aged 5–13 racing across the steppe, are particularly unforgettable.</p>`,
    featuredImage: { _id: "img-post-4", url: "/placeholder-blog-4.jpg", name: "Naadam Festival" },
    status: "published",
    categories: [
      { _id: "cat-2", name: "Cultural", slug: "cultural" },
      { _id: "cat-3", name: "Adventure", slug: "adventure" },
    ],
    publishedDate: "2026-06-01T00:00:00Z",
    createdAt: "2026-05-28T00:00:00Z",
    updatedAt: "2026-06-01T00:00:00Z",
  },
  {
    _id: "post-5",
    title: "Packing for Mongolia: Essential Gear for Every Season",
    slug: "packing-for-mongolia",
    excerpt:
      "Don't get caught unprepared — our comprehensive packing list covers everything from sun protection to winter layers.",
    content: `<h2>What to Pack</h2>
<p>Packing for Mongolia requires preparation for dramatic temperature swings. In summer, bring lightweight, breathable clothing, a warm jacket for cool evenings, sturdy hiking boots, sun protection (hat, sunglasses, SPF 50+), and a reusable water bottle. Winter demands serious cold-weather gear: thermal base layers, insulated down jacket, wool hat and gloves, and waterproof boots rated to -30°C.</p>
<p>Year-round essentials include a power bank (electricity can be limited in rural areas), a headlamp, personal toiletries, and a small first-aid kit. And don't forget your camera — Mongolia's landscapes are breathtaking.</p>`,
    featuredImage: { _id: "img-post-5", url: "/placeholder-blog-5.jpg", name: "Packing gear" },
    status: "published",
    categories: [
      { _id: "cat-1", name: "Travel Tips", slug: "travel-tips" },
    ],
    publishedDate: "2026-02-05T00:00:00Z",
    createdAt: "2026-02-01T00:00:00Z",
    updatedAt: "2026-02-05T00:00:00Z",
  },
];

const postMap = new Map(posts.map((p) => [p.slug, p]));

export function getPosts(_locale?: string): Post[] {
  return posts;
}

export function getPostBySlug(slug: string, _locale?: string): Post | null {
  return postMap.get(slug) ?? null;
}

export function getFeaturedPost(): Post | null {
  return posts[0];
}
