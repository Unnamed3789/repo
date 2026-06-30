import FadeIn from "@/components/motion/FadeIn";

export default function ContactPage() {
  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-7xl px-8">
        <FadeIn>
          <p className="mb-4 text-center text-xs tracking-widest text-[#1F56A7] uppercase">
            CONTACT
          </p>
          <h1 className="mb-4 text-center font-display text-4xl font-light text-primary">
            Get in touch
          </h1>
        </FadeIn>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <FadeIn direction="left" delay={0.1}>
            <div className="space-y-8">
              <div>
                <h3 className="mb-2 font-display text-lg font-light text-primary">
                  Address
                </h3>
                <p className="font-body text-sm text-secondary">
                  Ulaanbaatar, Mongolia
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-display text-lg font-light text-primary">
                  Phone
                </h3>
                <p className="font-body text-sm text-secondary">
                  +976 7000 1234
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-display text-lg font-light text-primary">
                  Email
                </h3>
                <p className="font-body text-sm text-secondary">
                  hello@mongoliansecrethistory.com
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.2}>
            <div className="space-y-6">
              <input
                placeholder="Your Name"
                className="w-full rounded-card border border-ash bg-card px-6 py-4 font-body text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-black/10"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full rounded-card border border-ash bg-card px-6 py-4 font-body text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-black/10"
              />
              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full resize-none rounded-card border border-ash bg-card px-6 py-4 font-body text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-black/10"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-pill bg-[#1F56A7] px-8 py-4 text-sm font-body text-white transition hover:opacity-90"
              >
                Send Message
              </button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
