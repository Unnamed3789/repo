import { useTranslations } from "next-intl";
import { getTestimonials } from "@/lib/mock/testimonials";
import FadeIn from "@/components/motion/FadeIn";

export default function TestimonialsPage() {
  const t = useTranslations("testimonials");
  const testimonials = getTestimonials();

  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-7xl px-8">
        <FadeIn>
          <p className="mb-4 text-center text-xs tracking-widest text-[#c084fc] uppercase">
            {t("title")}
          </p>
          <h1 className="mb-4 text-center font-display text-4xl font-light text-primary">
            {t("subtitle")}
          </h1>
        </FadeIn>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <FadeIn key={testimonial._id} delay={i * 0.1}>
              <div className="flex flex-col items-center rounded-card bg-card p-8 text-center shadow-sm">
                <div className="mb-4 h-12 w-12 rounded-full bg-gray-200" />
                <h3 className="mb-1 font-display text-lg font-light text-primary">
                  {testimonial.name}
                </h3>
                {testimonial.title && (
                  <p className="mb-4 text-xs text-muted">{testimonial.title}</p>
                )}
                <p className="font-body text-sm leading-relaxed text-secondary">
                  &ldquo;{testimonial.review}&rdquo;
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

