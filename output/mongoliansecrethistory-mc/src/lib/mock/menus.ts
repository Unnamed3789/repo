import type { NavItem } from "@/types/cms";

const headerMenu: NavItem[] = [
  { _id: "nav-h-1", label: "Home", url: "/", order: 1, kind: "header" },
  { _id: "nav-h-2", label: "Tours", url: "/tours", order: 2, kind: "header" },
  { _id: "nav-h-3", label: "About", url: "/about", order: 3, kind: "header" },
  { _id: "nav-h-4", label: "Blog", url: "/blog", order: 4, kind: "header" },
  {
    _id: "nav-h-5",
    label: "Accommodation",
    url: "/accommodation",
    order: 5,
    kind: "header",
  },
  {
    _id: "nav-h-6",
    label: "Plan Your Trip",
    url: "/plan-trip",
    order: 6,
    kind: "header",
  },
];

const footerMenu: NavItem[] = [
  { _id: "nav-f-1", label: "About", url: "/about", order: 1, kind: "footer" },
  {
    _id: "nav-f-2",
    label: "Testimonials",
    url: "/testimonials",
    order: 2,
    kind: "footer",
  },
  { _id: "nav-f-3", label: "Terms", url: "/terms", order: 3, kind: "footer" },
  {
    _id: "nav-f-4",
    label: "Contact Us",
    url: "/contact",
    order: 4,
    kind: "footer",
  },
  {
    _id: "nav-f-5",
    label: "Book Online",
    url: "/tours",
    order: 5,
    kind: "footer",
  },
  { _id: "nav-f-6", label: "Blog", url: "/blog", order: 6, kind: "footer" },
];

export function getHeaderMenu(): NavItem[] {
  return headerMenu;
}

export function getFooterMenu(): NavItem[] {
  return footerMenu;
}
