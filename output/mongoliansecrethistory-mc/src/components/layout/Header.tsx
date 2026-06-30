"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { getHeaderMenu } from "@/lib/mock/menus";
import HeaderClient from "./HeaderClient";
import SearchBar from "./SearchBar";

export default function Header() {
  const pathname = usePathname();
  const menuItems = getHeaderMenu()
    .filter((item) => item.kind === "header")
    .sort((a, b) => a.order - b.order);

  return (
    <header className="sticky top-0 z-40 border-b border-ash bg-canvas/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4">
        <Link
          href="/"
          className="font-display text-sm font-bold tracking-wider"
        >
          MSH
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {menuItems.map((item) => {
            const isActive =
              pathname === item.url ||
              (item.url !== "/" && pathname.startsWith(item.url));
            return (
              <Link
                key={item._id}
                href={item.url}
                className={`text-sm transition-colors duration-fast ${
                  isActive
                    ? "border-b border-accent-gold text-accent-gold"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <SearchBar />
          <HeaderClient />
        </div>
      </div>
    </header>
  );
}
