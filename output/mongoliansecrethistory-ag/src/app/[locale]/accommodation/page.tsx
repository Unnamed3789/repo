import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { getAccommodations } from "@/lib/mock";
import { AccommodationCard } from "@/components/sections/AccommodationCard";
import FadeIn from "@/components/motion/FadeIn";
import StaggerContainer from "@/components/motion/StaggerContainer";

export default function AccommodationPage() {
  const t = useTranslations("accommodation");
  const locale = useLocale();
  const accommodations = getAccommodations(locale);

  return (
    <section className="bg-canvas px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <span className="mb-4 inline-block tracking-[0.2em] text-amber-600 text-xs font-medium uppercase">
            ACCOMMODATION
          </span>
          <h1 className="mb-4 font-display text-4xl font-light tracking-tight text-primary md:text-5xl">
            Where you&apos;ll stay
          </h1>
          <p className="mb-4 max-w-2xl text-lg text-secondary">
            {t("subtitle")}
          </p>
          <p className="mb-12 max-w-3xl text-base leading-relaxed text-muted">
            From luxury hotels in Ulaanbaatar to traditional ger camps beneath
            the stars, we handpick every accommodation to ensure your comfort
            while keeping you close to Mongolia&apos;s wild beauty. Each
            property reflects the character of its region — whether you&apos;re
            resting after a day in the Gobi Desert or waking up to alpine views
            at Khuvsgul Lake.
          </p>
        </FadeIn>

        <StaggerContainer className="grid gap-8 sm:grid-cols-2">
          {accommodations.map((acc, i) => (
            <FadeIn key={acc._id} delay={i * 0.08}>
              <AccommodationCard name={acc.name} description={acc.description} />
            </FadeIn>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
