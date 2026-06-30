import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";

export default function AboutPage() {
  return (
    <>
      <section className="bg-canvas py-24">
        <div className="mx-auto max-w-7xl px-8">
          <FadeIn>
            <p className="mb-4 text-xs tracking-widest text-[#1F56A7] uppercase">
              ABOUT
            </p>
            <h1 className="mb-16 text-5xl font-light font-display text-primary">
              About Us
            </h1>
          </FadeIn>
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <FadeIn>
                <h2 className="mb-6 text-3xl font-light font-display text-primary">
                  Our Mission
                </h2>
                <p className="font-body text-secondary leading-relaxed">
                  We connect travelers with Mongolia's authentic nomadic culture, breathtaking landscapes, and centuries-old traditions through thoughtfully curated experiences.
                </p>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h2 className="mb-6 mt-16 text-3xl font-light font-display text-primary">
                  Our Values
                </h2>
                <p className="font-body text-secondary leading-relaxed">
                  Sustainability, cultural respect, and genuine hospitality guide every journey we create.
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
              Ready to Begin Your Journey?
            </h2>
            <Link
              href="/book-online"
              className="inline-flex items-center rounded-pill bg-[#1F56A7] px-10 py-4 text-sm font-body text-white transition hover:opacity-90"
            >
              Book Your Adventure
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
