import { useTranslations } from "next-intl";
import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";

export default function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative overflow-hidden bg-canvas py-24">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-8">
        <FadeIn>
          <p className="mb-4 text-xs tracking-widest text-[#B8860B] uppercase">
            {t("superhead")}
          </p>
          <h1 className="mb-6 text-5xl font-light leading-tight font-display text-primary">
            {t("headline")}
          </h1>
          <p className="mb-8 max-w-xl font-body text-secondary">
            {t("subheadline")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/tours"
              className="inline-flex items-center rounded-pill bg-black px-8 py-3 text-sm font-body text-white transition hover:opacity-90"
            >
              {t("ctaTours")}
            </Link>
            <Link
              href="/plan-trip"
              className="inline-flex items-center rounded-pill border border-black bg-transparent px-8 py-3 text-sm font-body text-black transition hover:bg-black/5"
            >
              {t("ctaPlan")}
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
