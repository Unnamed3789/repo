import { getFooterMenu } from "@/lib/mock/menus";
import { Link } from "@/i18n/routing";

export default function Footer({ locale = "en" }: { locale?: string }) {
  const menuItems = getFooterMenu()
    .filter((item) => item.kind === "footer")
    .sort((a, b) => a.order - b.order);

  const col1 = menuItems.slice(0, 2);
  const col2 = menuItems.slice(2, 4);
  const col3 = menuItems.slice(4, 6);

  return (
    <footer className="border-t border-ash bg-card">
      <div className="mx-auto max-w-[1200px] px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="font-display text-sm font-bold tracking-[0.15em] text-accent-gold"
            >
              MONGOLIAN SECRET HISTORY
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Premium travel experiences across Mongolia.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {col1.map((item) => (
              <Link
                key={item._id}
                href={item.url}
                className="text-sm text-gray-600 transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {col2.map((item) => (
              <Link
                key={item._id}
                href={item.url}
                className="text-sm text-gray-600 transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {col3.map((item) => (
              <Link
                key={item._id}
                href={item.url}
                className="text-sm text-gray-600 transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <hr className="my-8 border-ash" />

        <p className="text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Mongolian Secret History. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
