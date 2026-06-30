import type { Accommodation } from "@/types/cms";

const accommodations: Accommodation[] = [
  {
    _id: "acc-1",
    name: "Steppe Palace Hotel",
    slug: "steppe-palace-hotel",
    type: "luxury-hotel",
    description:
      "A five-star hotel in the heart of Ulaanbaatar offering world-class amenities, elegant rooms, and panoramic city views. Features include a spa, fitness center, fine dining restaurant, and conference facilities. The perfect base for exploring the capital.",
    images: [
      { _id: "img-acc-1", url: "/placeholder-hotel-1.jpg", name: "Steppe Palace" },
    ],
    amenities: ["Free WiFi", "Spa", "Restaurant", "Bar", "Concierge", "Parking"],
    priceRange: { min: 150, max: 400, currency: "USD" },
    location: "Ulaanbaatar City Center",
    rating: 4.8,
  },
  {
    _id: "acc-2",
    name: "Golden Eagle Ger Camp",
    slug: "golden-eagle-ger-camp",
    type: "ger-camp",
    description:
      "Experience authentic nomadic accommodation without sacrificing comfort. Our traditional Mongolian gers (yurts) feature comfortable beds, heating, and attached bathroom facilities. Set in a stunning valley with spectacular mountain views. Communal dining serves delicious local cuisine.",
    images: [
      { _id: "img-acc-2", url: "/placeholder-ger-1.jpg", name: "Ger Camp" },
    ],
    amenities: ["Heating", "Restaurant", "Hot shower", "Campfire", "Horse riding"],
    priceRange: { min: 80, max: 200, currency: "USD" },
    location: "Terelj National Park",
    rating: 4.6,
  },
  {
    _id: "acc-3",
    name: "Nomad's Nest Guesthouse",
    slug: "nomads-nest-guesthouse",
    type: "guesthouse",
    description:
      "A cozy family-run guesthouse in the Khuvsgul Lake region. Warm hospitality, home-cooked meals, and an authentic insight into rural Mongolian life. Ideal for budget-conscious travelers who don't want to miss out on local charm.",
    images: [
      { _id: "img-acc-3", url: "/placeholder-guesthouse-1.jpg", name: "Nomad's Nest" },
    ],
    amenities: ["Free WiFi", "Home-cooked meals", "Laundry", "Bicycle rental"],
    priceRange: { min: 30, max: 70, currency: "USD" },
    location: "Khuvsgul Lake Region",
    rating: 4.4,
  },
  {
    _id: "acc-4",
    name: "Gobi Oasis Resort",
    slug: "gobi-oasis-resort",
    type: "resort",
    description:
      "An eco-friendly desert resort at the edge of the Gobi Desert. Solar-powered luxury gers with en-suite bathrooms, a central lounge with bar, and guided excursions into the surrounding desert. Stargazing from the resort's observatory deck is unforgettable.",
    images: [
      { _id: "img-acc-4", url: "/placeholder-resort-1.jpg", name: "Gobi Oasis" },
    ],
    amenities: [
      "Solar power",
      "Restaurant",
      "Bar",
      "Observatory deck",
      "Camel treks",
      "Laundry",
    ],
    priceRange: { min: 120, max: 300, currency: "USD" },
    location: "Gobi Desert, near Dalanzadgad",
    rating: 4.7,
  },
];

export function getAccommodations(_locale?: string): Accommodation[] {
  return accommodations;
}
