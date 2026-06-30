import { useTranslations } from "next-intl";
import FadeIn from "@/components/motion/FadeIn";
import { cn } from "@/lib/utils";
import Link from "next/link";

const plans = [
  {
    nameKey: "essential",
    price: "$1,200",
    duration: "3 days",
    description: "Basic highlights tour",
    features: [
      "Guided city tour",
      "Terelj National Park visit",
      "Airport transfers",
      "Daily breakfast",
      "Group ger camp accommodation",
    ],
    isFeatured: false,
  },
  {
    nameKey: "premium",
    price: "$2,800",
    duration: "7 days",
    description: "Guided, all inclusive",
    features: [
      "All meals included",
      "Professional English-speaking guide",
      "Domestic flights",
      "Ger camp & hotel stays",
      "Gobi Desert excursion",
      "Cultural performance evening",
    ],
    isFeatured: false,
  },
  {
    nameKey: "luxury",
    price: "$5,500",
    duration: "12 days",
    description: "Private, VIP experience",
    features: [
      "Private guide & vehicle",
      "Luxury accommodation",
      "All domestic flights",
      "Kazakh eagle hunter visit",
      "Lake Khuvsgul extension",
      "VIP airport lounge access",
      "Professional photography tour",
    ],
    isFeatured: true,
  },
] as const;

export default function PricingPage() {
  const t = useTranslations("pricing");

  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-7xl px-8">
        <FadeIn>
          <p className="mb-4 text-center text-xs tracking-widest text-[#7ecfff] uppercase">
            {t("title")}
          </p>
          <h1 className="mb-4 text-center font-display text-4xl font-light text-primary">
            {t("subtitle")}
          </h1>
        </FadeIn>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <FadeIn key={plan.nameKey} delay={index * 0.1}>
              <div
                className={cn(
                  "flex flex-col rounded-card p-8 shadow-sm",
                  plan.isFeatured
                    ? "bg-[#7ecfff] text-black"
                    : "bg-card text-primary"
                )}
              >
                <p className="mb-1 text-xs tracking-widest uppercase text-secondary">
                  {plan.duration}
                </p>
                <h3 className="mb-2 font-display text-xl font-light">
                  {t(plan.nameKey)}
                </h3>
                <p className="mb-1 font-body text-4xl font-light tracking-tight">
                  {plan.price}
                </p>
                <p className="mb-6 text-xs text-muted">{t("perPerson")}</p>
                <p className="mb-6 font-body text-sm text-secondary">
                  {plan.description}
                </p>
                <ul className="mb-8 flex flex-col gap-3 font-body text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span>•</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <Link
                    href="/book-online"
                    className="inline-flex w-full items-center justify-center rounded-pill bg-[#7ecfff] px-6 py-3 text-sm font-body text-black transition hover:opacity-90"
                  >
                    {t("getStarted")}
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}


