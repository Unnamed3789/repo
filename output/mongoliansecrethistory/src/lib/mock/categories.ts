import type { Category } from "@/types/cms";

const categories: Category[] = [
  { _id: "cat-1", name: "Travel Tips", slug: "travel-tips", order: 1 },
  { _id: "cat-2", name: "Cultural", slug: "cultural", order: 2 },
  { _id: "cat-3", name: "Adventure", slug: "adventure", order: 3 },
  { _id: "cat-4", name: "Food & Drink", slug: "food-drink", order: 4 },
  { _id: "cat-5", name: "History", slug: "history", order: 5 },
  { _id: "cat-6", name: "Photography", slug: "photography", order: 6 },
];

export function getCategories(): Category[] {
  return categories;
}
