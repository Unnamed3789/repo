import { useTranslations } from "next-intl";
import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";

export default function AboutPage() {
  const t = useTranslations("aboutPage");

  return (
    <>
      <section className="bg-canvas py-24">
        <div className="mx-auto max-w-7xl px-8">
          <FadeIn>
            <p className="mb-4 text-xs tracking-widest text-[#c084fc] uppercase">
              ABOUT
            </p>
            <h1 className="mb-16 text-5xl font-light font-display text-primary">
              {t("title")}
            </h1>
          </FadeIn>
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <FadeIn>
                <h2 className="mb-6 text-3xl font-light font-display text-primary">
                  {t("missionTitle")}
                </h2>
                <p className="font-body text-secondary leading-relaxed">
                  {t("missionDescription")}
                </p>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h2 className="mb-6 mt-16 text-3xl font-light font-display text-primary">
                  {t("valuesTitle")}
                </h2>
                <p className="font-body text-secondary leading-relaxed">
                  {t("valuesDescription")}
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={0.2}>
              <div className="aspect-[4/3] rounded-card bg-card" />
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-8">
          <FadeIn className="text-center">
            <h2 className="mb-8 text-4xl font-light font-display text-primary">
              {t("ctaTitle")}
            </h2>
            <Link
              href="/book-online"
              className="inline-flex items-center rounded-pill bg-[#c084fc] px-10 py-4 text-sm font-body text-black transition hover:opacity-90"
            >
              {t("ctaButton")}
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}


