import { getTours } from "@/lib/mock/tours";
import { TourCard } from "@/components/sections/TourCard";
import FadeIn from "@/components/motion/FadeIn";

export default async function ToursPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  let tours = getTours("en");

  if (q?.trim()) {
    const query = q.toLowerCase();
    tours = tours.filter(
      (tour) =>
        tour.title.toLowerCase().includes(query) ||
        tour.description.toLowerCase().includes(query) ||
        tour.location?.toLowerCase().includes(query),
    );
  }

  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-7xl px-8">
        <FadeIn>
          <p className="mb-4 text-xs tracking-widest text-[#1F56A7] uppercase">
            TOURS
          </p>
          <h1 className="mb-4 text-5xl font-light font-display text-primary">
            {q ? `Results for "${q}"` : "Our Tours"}
          </h1>
          <p className="mb-16 max-w-xl font-body text-secondary">
            Discover the best of Mongolia with our handpicked tours.
          </p>
        </FadeIn>
        {tours.length === 0 ? (
          <p className="font-body text-muted">No tours found.</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour, i) => (
              <FadeIn key={tour._id} delay={i * 0.1}>
                <TourCard tour={tour} />
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
