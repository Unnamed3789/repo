import { getHeaderMenu } from "@/lib/mock/menus";
import { Link } from "@/i18n/routing";
import HeaderClient from "./HeaderClient";

export default function Header() {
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
          {menuItems.map((item) => (
            <Link
              key={item._id}
              href={item.url}
              className="text-sm text-gray-600 transition-colors duration-fast hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <HeaderClient />
        </div>
      </div>
    </header>
  );
}
