import { getTranslations } from "next-intl/server";
import { getTours } from "@/lib/mock/tours";
import { TourCard } from "@/components/sections/TourCard";
import FadeIn from "@/components/motion/FadeIn";

export default async function ToursPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "toursPage" });
  const tours = getTours(locale);

  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-7xl px-8">
        <FadeIn>
          <p className="mb-4 text-xs tracking-widest text-[#c084fc] uppercase">
            TOURS
          </p>
          <h1 className="mb-4 text-5xl font-light font-display text-primary">
            {t("title")}
          </h1>
          <p className="mb-16 max-w-xl font-body text-secondary">
            {t("subtitle")}
          </p>
        </FadeIn>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour, i) => (
            <FadeIn key={tour._id} delay={i * 0.1}>
              <TourCard tour={tour} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

