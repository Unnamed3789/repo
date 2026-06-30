import FadeIn from "@/components/motion/FadeIn";

const steps = [
  { icon: "userPlus", title: "Sign Up", description: "Create your account in seconds and start exploring." },
  { icon: "calendar", title: "Schedule", description: "Pick your dates and we'll handle the rest." },
  { icon: "compass", title: "Discover", description: "Browse our curated tours and experiences." },
  { icon: "map", title: "Plan Route", description: "Customize your itinerary with local experts." },
  { icon: "smile", title: "Enjoy", description: "Travel with confidence — we've got you covered." },
];

export default function StepsSection() {
  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-7xl px-8">
        <FadeIn>
          <p className="mb-4 text-xs tracking-widest text-[#1F56A7] uppercase">
            How It Works
          </p>
          <h2 className="mb-16 text-4xl font-light font-display text-primary">
            Your Journey Starts Here
          </h2>
        </FadeIn>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <FadeIn key={step.title} delay={i * 0.1}>
              <div className="flex flex-col items-center rounded-card bg-card p-8 text-center">
                <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#1F56A7]" />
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
