"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { getHeaderMenu } from "@/lib/mock/menus";
import { cn } from "@/lib/utils";
import SearchBar from "./SearchBar";

export default function HeaderClient() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = getHeaderMenu()
    .filter((item) => item.kind === "header")
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <div className="hidden items-center gap-3 md:flex">
        {loading ? null : user ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">
              {user.firstName || user.email}
            </span>
            <button
              onClick={logout}
              className="cursor-pointer text-sm text-gray-500 transition-colors hover:text-primary"
            >
              Log out
            </button>
          </div>
        ) : null}

        <Link
          href={user ? "/tours" : "/login?next=/tours"}
className="cursor-pointer rounded-pill bg-accent-gold px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Book Now
          </Link>
        </div>

      <button
        onClick={() => setMobileOpen(!mobileOpen)}
          className="flex cursor-pointer flex-col gap-1 p-2 md:hidden"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
      >
        <span
          className={cn(
            "block h-0.5 w-5 bg-primary transition-transform duration-fast",
            mobileOpen && "translate-y-2 rotate-45",
          )}
        />
        <span
          className={cn(
            "block h-0.5 w-5 bg-primary transition-opacity duration-fast",
            mobileOpen && "opacity-0",
          )}
        />
        <span
          className={cn(
            "block h-0.5 w-5 bg-primary transition-transform duration-fast",
            mobileOpen && "-translate-y-2 -rotate-45",
          )}
        />
      </button>

      {mobileOpen && (
        <div className="absolute left-0 right-0 top-16 border-b border-ash bg-canvas p-4 shadow-md md:hidden">
          <nav className="flex flex-col gap-1">
            {menuItems.map((item) => {
              const isActive =
                pathname === item.url ||
                (item.url !== "/" && pathname.startsWith(item.url));
              return (
                <Link
                  key={item._id}
                  href={item.url}
                  className={`rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "text-accent-gold bg-accent-gold/10"
                      : "text-gray-600 hover:text-primary"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <SearchBar mobile />

          <hr className="my-3 border-ash" />

          {loading ? null : user ? (
            <div className="flex items-center justify-between px-3 py-2">
              <span className="text-sm text-gray-700">
                {user.firstName || user.email}
              </span>
              <button
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="text-sm text-gray-500"
              >
                Log out
              </button>
            </div>
          ) : null}

          <Link
            href={user ? "/tours" : "/login?next=/tours"}
            className="mt-2 block cursor-pointer rounded-pill bg-accent-gold px-5 py-2.5 text-center text-sm font-medium text-white"
            onClick={() => setMobileOpen(false)}
          >
            Book Now
          </Link>
        </div>
      )}
    </>
  );
}
