import { useTranslations } from "next-intl";
import FadeIn from "@/components/motion/FadeIn";
import { getTours } from "@/lib/mock/tours";
import { TourCard } from "@/components/sections/TourCard";

export default function FeaturedToursSection() {
  const t = useTranslations("tours");
  const tours = getTours().slice(0, 3);

  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-7xl px-8">
        <FadeIn>
          <p className="mb-4 text-xs tracking-widest text-[#c084fc] uppercase">
            {t("sectionLabel")}
          </p>
          <h2 className="mb-16 text-4xl font-light font-display text-primary">
            {t("sectionTitle")}
          </h2>
        </FadeIn>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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

