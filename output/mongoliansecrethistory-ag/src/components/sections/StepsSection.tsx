import { useTranslations } from "next-intl";
import FadeIn from "@/components/motion/FadeIn";

export default function StepsSection() {
  const t = useTranslations("steps");
  const steps = t.raw("steps") as {
    icon: string;
    title: string;
    description: string;
  }[];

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
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <FadeIn key={step.title} delay={i * 0.1}>
              <div className="flex flex-col items-center rounded-card bg-card p-8 text-center">
                <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#c084fc]" />
                <h3 className="mb-2 text-lg font-light font-display text-primary">
                  {step.title}
                </h3>
                <p className="text-sm font-body text-secondary">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

