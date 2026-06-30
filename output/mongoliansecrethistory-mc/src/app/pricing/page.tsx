import FadeIn from "@/components/motion/FadeIn";
import { cn } from "@/lib/utils";
import Link from "next/link";

const plans = [
  {
    nameKey: "essential",
    name: "Essential",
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
    name: "Premium",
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
    name: "Luxury",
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
  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-7xl px-8">
        <FadeIn>
          <p className="mb-4 text-center text-xs tracking-widest text-[#1F56A7] uppercase">
            Pricing
          </p>
          <h1 className="mb-4 text-center font-display text-4xl font-light text-primary">
            Choose the experience that suits you best.
          </h1>
        </FadeIn>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <FadeIn key={plan.nameKey} delay={index * 0.1}>
              <div
                className={cn(
                  "flex flex-col rounded-card p-8 shadow-sm",
                  plan.isFeatured
                    ? "bg-[#1F56A7] text-white"
                    : "bg-card text-primary"
                )}
              >
                <p className="mb-1 text-xs tracking-widest uppercase text-secondary">
                  {plan.duration}
                </p>
                <h3 className="mb-2 font-display text-xl font-light">
                  {plan.name}
                </h3>
                <p className="mb-1 font-body text-4xl font-light tracking-tight">
                  {plan.price}
                </p>
                <p className="mb-6 text-xs text-muted">per person</p>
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
                    className="inline-flex w-full items-center justify-center rounded-pill bg-[#1F56A7] px-6 py-3 text-sm font-body text-white transition hover:opacity-90"
                  >
                    Get Started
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
