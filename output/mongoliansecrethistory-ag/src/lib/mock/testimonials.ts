import type { Testimonial } from "@/types/cms";

const testimonials: Testimonial[] = [
  {
    _id: "test-1",
    name: "Sarah Thompson",
    title: "Adventure Traveler, Australia",
    review:
      "The Classic Mongolia Express tour was the trip of a lifetime. Our guide was knowledgeable, the ger camps were comfortable, and the Gobi Desert was beyond anything I could have imagined. I cannot recommend this team enough. Every detail was taken care of, from airport transfers to dietary requirements.",
    avatar: { _id: "img-avatar-1", url: "/placeholder-avatar-1.jpg", name: "Sarah Thompson" },
    rating: 5,
  },
  {
    _id: "test-2",
    name: "James & Emily Chen",
    title: "Family Travelers, Singapore",
    review:
      "We travelled as a family with two teenagers and the Nomadic Life Experience was perfect. Our hosts welcomed us like family, the horse riding was a highlight, and our kids learned so much about a different way of life. This is not just a vacation — it's an education in humanity and resilience.",
    avatar: { _id: "img-avatar-2", url: "/placeholder-avatar-2.jpg", name: "Chen Family" },
    rating: 5,
  },
  {
    _id: "test-3",
    name: "Michael Rodríguez",
    title: "Photographer, Spain",
    review:
      "I have travelled to over 50 countries and Mongolia stands out as one of the most photogenic places on Earth. The Grand Circuit tour gave me access to landscapes and cultural moments I could never have found on my own. The eagle hunters in the Altai Mountains were the highlight of my professional career.",
    avatar: { _id: "img-avatar-3", url: "/placeholder-avatar-3.jpg", name: "Michael Rodríguez" },
    rating: 5,
  },
];

export function getTestimonials(): Testimonial[] {
  return testimonials;
}
