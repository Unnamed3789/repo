import { useTranslations } from "next-intl";
import FadeIn from "@/components/motion/FadeIn";

export default function TermsPage() {
  const t = useTranslations("terms");

  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-3xl px-8">
        <FadeIn>
          <p className="mb-3 text-xs tracking-widest text-accent-gold uppercase">
            TERMS &amp; CONDITIONS
          </p>
          <h1 className="mb-3 text-4xl font-light font-display text-primary">
            {t("title")}
          </h1>
          <p className="mb-12 text-sm font-body text-muted">
            {t("lastUpdated")}
          </p>
        </FadeIn>

        <div className="flex flex-col gap-10 font-body text-secondary leading-relaxed">
          <FadeIn>
            <h2 className="text-2xl font-light font-display text-primary">
              1. Introduction
            </h2>
            <p className="mt-4">
              Welcome to Mongolian Secret History. These Terms &amp; Conditions
              govern your use of our website and the booking of tours, travel
              packages, and related services provided by Mongolian Secret History
              (hereinafter &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;).
              By accessing our website or making a booking, you agree to be bound
              by these terms. If you do not agree with any part of these terms,
              please refrain from using our services.
            </p>
            <p className="mt-4">
              Mongolian Secret History is a tour operator registered in
              Ulaanbaatar, Mongolia. We specialize in cultural, adventure, and
              nature tours across Mongolia&rsquo;s diverse regions, including but
              not limited to the Gobi Desert, Lake Kh&ouml;vsg&ouml;l, the Altai
              Mountains, and the Orkhon Valley.
            </p>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h2 className="text-2xl font-light font-display text-primary">
              2. Booking &amp; Payments
            </h2>
            <p className="mt-4">
              All tour bookings are subject to availability. A non-refundable
              deposit of 30% of the total tour price is required at the time of
              booking to secure your reservation. The remaining balance must be
              paid no later than 30 days prior to the tour start date.
            </p>
            <p className="mt-4">
              Payments can be made via bank transfer, credit card, or online
              payment platforms as listed on our website. All prices are quoted
              in United States Dollars (USD) unless otherwise stated. We reserve
              the right to amend prices due to currency fluctuations, fuel
              surcharges, or changes in government taxes and levies.
            </p>
            <p className="mt-4">
              Upon receipt of your deposit, we will issue a confirmation invoice
              and a detailed itinerary. Please verify all details immediately and
              inform us of any discrepancies within 7 days of receipt.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="text-2xl font-light font-display text-primary">
              3. Cancellation Policy
            </h2>
            <p className="mt-4">
              Cancellations must be submitted in writing via email. The
              following cancellation charges apply:
            </p>
            <ul className="mt-4 flex list-inside list-disc flex-col gap-2 pl-4">
              <li>
                More than 60 days before departure: full refund minus the
                non-refundable deposit.
              </li>
              <li>
                30&ndash;60 days before departure: 50% of the total tour price
                is forfeited.
              </li>
              <li>
                Less than 30 days before departure: no refund will be issued.
              </li>
              <li>
                No-shows on the day of departure are not eligible for any
                refund.
              </li>
            </ul>
            <p className="mt-4">
              We strongly recommend purchasing comprehensive travel insurance
              at the time of booking to cover unforeseen circumstances.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <h2 className="text-2xl font-light font-display text-primary">
              4. Travel Insurance
            </h2>
            <p className="mt-4">
              All travelers are required to have valid travel insurance that
              covers medical expenses, emergency evacuation, trip cancellation,
              and personal liability. Mongolian Secret History is not
              responsible for any costs arising from accidents, injuries,
              illnesses, or lost belongings during your tour.
            </p>
            <p className="mt-4">
              We recommend that your insurance policy includes coverage for
              adventure activities such as horseback riding, hiking at altitude,
              and off-road vehicle travel, which may be part of your itinerary.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h2 className="text-2xl font-light font-display text-primary">
              5. Liability
            </h2>
            <p className="mt-4">
              Mongolian Secret History acts as an organizer of travel
              arrangements and shall not be held liable for any loss, damage,
              injury, delay, or inconvenience caused by events beyond our
              control, including but not limited to natural disasters, political
              unrest, strikes, weather conditions, mechanical failures, or
              actions of third-party suppliers.
            </p>
            <p className="mt-4">
              Participants join tours at their own risk. By booking with us, you
              acknowledge that travel in Mongolia may involve inherent risks
              including rugged terrain, extreme weather, and remote locations
              with limited access to medical facilities.
            </p>
            <p className="mt-4">
              Our maximum liability for any claim arising from a booking is
              limited to the total amount paid for the tour in question.
            </p>
          </FadeIn>

          <FadeIn delay={0.25}>
            <h2 className="text-2xl font-light font-display text-primary">
              6. Privacy
            </h2>
            <p className="mt-4">
              We collect and process your personal information in accordance
              with our Privacy Policy. By using our services, you consent to
              the collection and use of your data as described therein. We do
              not sell or share your personal information with third parties for
              marketing purposes without your explicit consent.
            </p>
            <p className="mt-4">
              We may use your contact information to send you relevant updates,
              promotional offers, and travel advice related to Mongolia. You may
              opt out of these communications at any time.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
