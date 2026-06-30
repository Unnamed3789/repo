import { useTranslations } from "next-intl";
import FadeIn from "@/components/motion/FadeIn";
import StaggerContainer from "@/components/motion/StaggerContainer";

const steps = [
  {
    number: "01",
    title: "Tell us your dream",
    description:
      "Share your travel style, preferred dates, and what excites you — whether it's horseback riding across the steppe, exploring Buddhist monasteries, or tracking snow leopards in the Altai.",
  },
  {
    number: "02",
    title: "We craft your itinerary",
    description:
      "Our local experts design a personalized route that balances iconic highlights with hidden gems. Every detail — from ger camp bookings to guide assignments — is handled by us.",
  },
  {
    number: "03",
    title: "Book with confidence",
    description:
      "Review your tailored itinerary, get a transparent quote, and secure your trip with a simple deposit. No hidden fees, no surprises.",
  },
  {
    number: "04",
    title: "Experience Mongolia",
    description:
      "Travel knowing that 24/7 support, vetted guides, and carefully selected accommodations are in place. We stay connected throughout your journey.",
  },
];

export default function PlanTripPage() {
  const t = useTranslations("planTrip");

  return (
    <section className="bg-canvas px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <span className="mb-4 inline-block tracking-[0.2em] text-accent-gold text-xs font-medium uppercase">
            PLAN YOUR TRIP
          </span>
          <h1 className="mb-4 font-display text-4xl font-light tracking-tight text-primary md:text-5xl">
            {t("title")}
          </h1>
          <p className="mb-16 max-w-2xl text-lg text-secondary">
            {t("subtitle")}
          </p>
        </FadeIn>

        <StaggerContainer className="mb-20 grid gap-12 md:grid-cols-2">
          {steps.map((step, i) => (
            <FadeIn key={step.number} delay={i * 0.1}>
              <div className="flex gap-5">
                <span className="font-display text-5xl font-light text-accent-gold/40">
                  {step.number}
                </span>
                <div>
                  <h3 className="mb-2 font-display text-xl font-light text-primary">
                    {step.title}
                  </h3>
                  <p className="font-body text-base leading-relaxed text-secondary">
                    {step.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </StaggerContainer>

        <FadeIn>
          <div className="mx-auto max-w-2xl rounded-card bg-card p-8 shadow-sm md:p-12">
            <h2 className="mb-2 font-display text-2xl font-light text-primary">
              Start planning
            </h2>
            <p className="mb-8 text-sm text-muted">
              Fill in the details and we&apos;ll get back to you within 24
              hours.
            </p>
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-secondary">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-pill border border-ash bg-surface px-5 py-2.5 text-sm text-primary outline-none placeholder:text-muted focus:border-accent-gold/50"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-secondary">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full rounded-pill border border-ash bg-surface px-5 py-2.5 text-sm text-primary outline-none placeholder:text-muted focus:border-accent-gold/50"
                  />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-secondary">
                    Travel Dates
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Jul 2027"
                    className="w-full rounded-pill border border-ash bg-surface px-5 py-2.5 text-sm text-primary outline-none placeholder:text-muted focus:border-accent-gold/50"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-secondary">
                    Group Size
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2 adults"
                    className="w-full rounded-pill border border-ash bg-surface px-5 py-2.5 text-sm text-primary outline-none placeholder:text-muted focus:border-accent-gold/50"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-secondary">
                  Interests
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us what you're most excited about — culture, nature, adventure, photography..."
                  className="w-full rounded-card border border-ash bg-surface px-5 py-2.5 text-sm text-primary outline-none placeholder:text-muted focus:border-accent-gold/50"
                />
              </div>
              <button
                type="button"
                className="cursor-pointer rounded-pill bg-accent-gold px-8 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
              >
                Let&apos;s Plan
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
