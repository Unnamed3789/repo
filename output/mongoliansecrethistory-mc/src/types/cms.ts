export interface Media {
  _id: string;
  url: string;
  name?: string;
  type?: string;
  size?: number;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  order?: number;
}

export interface Tag {
  _id: string;
  name: string;
  slug: string;
}

export type PostStatus = "draft" | "published" | "archived";

export interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  featuredImage?: Media;
  status: PostStatus;
  categories?: Category[];
  tags?: Tag[];
  publishedDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NavItem {
  _id: string;
  label: string;
  url: string;
  order: number;
  kind: "header" | "footer";
  parentId?: string;
  children?: NavItem[];
}

export interface CmsPage {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  content?: string;
  featuredImage?: Media;
  status: PostStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  overnight?: string;
  meals?: string[];
}

export interface Tour {
  _id: string;
  name: string;
  slug: string;
  duration: string;
  price: number;
  currency?: string;
  description: string;
  itinerary: ItineraryDay[];
  images: Media[];
  maxGroupSize?: number;
  difficulty?: string;
  included?: string[];
  excluded?: string[];
}

export interface TourDetail extends Tour {
  highlights?: string[];
  faqs?: { question: string; answer: string }[];
}

export interface Accommodation {
  _id: string;
  name: string;
  slug: string;
  type: "luxury-hotel" | "ger-camp" | "guesthouse" | "resort";
  description: string;
  images: Media[];
  amenities?: string[];
  priceRange?: { min: number; max: number; currency: string };
  location?: string;
  rating?: number;
}

export interface Testimonial {
  _id: string;
  name: string;
  title?: string;
  review: string;
  avatar?: Media;
  rating?: number;
}

export interface PricingPlan {
  _id: string;
  name: string;
  slug: string;
  price: number;
  currency?: string;
  interval?: "monthly" | "yearly" | "one-time";
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel?: string;
}
