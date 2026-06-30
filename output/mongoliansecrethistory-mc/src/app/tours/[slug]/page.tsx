import { notFound } from "next/navigation";
import Link from "next/link";
import { getTourBySlug } from "@/lib/mock/tours";
import FadeIn from "@/components/motion/FadeIn";

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getTourBySlug(slug, "en");

  if (!tour) {
    notFound();
  }

  return (
    <>
      <section className="bg-canvas py-24">
        <div className="mx-auto max-w-7xl px-8">
          <FadeIn>
            <Link
              href="/tours"
              className="mb-8 inline-flex items-center text-sm font-body text-muted transition hover:text-primary"
            >
              &larr; Back to Tours
            </Link>
            <h1 className="mt-4 text-5xl font-light font-display text-primary">
              {tour.name}
            </h1>
            <div className="mt-4 flex flex-wrap gap-6 font-body text-sm text-secondary">
              <span>{tour.duration}</span>
              <span className="font-medium text-[#1F56A7]">
                ${tour.price} {tour.currency}
              </span>
              {tour.difficulty && <span>{tour.difficulty}</span>}
              {tour.maxGroupSize && (
                <span>
                  Max {tour.maxGroupSize} people
                </span>
              )}
            </div>
            <p className="mt-6 max-w-3xl font-body text-secondary leading-relaxed">
              {tour.description}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-8">
          <FadeIn>
            <h2 className="mb-16 text-4xl font-light font-display text-primary">
              Itinerary
            </h2>
          </FadeIn>
          <div className="space-y-8">
            {tour.itinerary.map((day, i) => (
              <FadeIn key={day.day} delay={i * 0.05}>
                <div className="rounded-card bg-card p-8">
                  <div className="mb-2 flex items-center gap-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F56A7] text-xs font-body text-white tabular-nums">
                      {String(day.day).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-light font-display text-primary">
                      {day.title}
                    </h3>
                  </div>
                  <p className="mb-3 font-body text-secondary leading-relaxed">
                    {day.description}
                  </p>
                  {day.overnight && (
                    <p className="text-xs font-body text-muted">
                      Overnight: {day.overnight}
                    </p>
                  )}
                  {day.meals && day.meals.length > 0 && (
                    <p className="mt-1 text-xs font-body text-muted">
                      Meals: {day.meals.join(", ")}
                    </p>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-24">
        <div className="mx-auto max-w-7xl px-8">
          <FadeIn className="text-center">
            <p className="mb-4 text-xs tracking-widest text-[#1F56A7] uppercase">
              Ready to Go?
            </p>
            <h2 className="mb-8 text-4xl font-light font-display text-primary">
              Book Your Adventure Today
            </h2>
            <Link
              href="/book-online"
              className="inline-flex items-center rounded-pill bg-[#1F56A7] px-10 py-4 text-sm font-body text-white transition hover:opacity-90"
            >
              Book Now
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}


