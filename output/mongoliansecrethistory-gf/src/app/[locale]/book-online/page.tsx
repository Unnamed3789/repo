"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getTours } from "@/lib/mock/tours";
import FadeIn from "@/components/motion/FadeIn";

const bookingSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  dates: z.string().min(1, "Preferred dates are required"),
  travelers: z.string().min(1, "Number of travelers is required"),
  tour: z.string().min(1, "Please select a tour"),
  requests: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function BookOnlinePage() {
  const t = useTranslations("booking");
  const tours = getTours();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = (data: BookingFormData) => {
    console.log("Booking submitted:", data);
  };

  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-3xl px-8">
        <FadeIn>
          <p className="mb-4 text-center text-xs tracking-widest text-[#7ecfff] uppercase">
            BOOK ONLINE
          </p>
          <h1 className="mb-4 text-center font-display text-4xl font-light text-primary">
            Reserve your Mongolia trip
          </h1>
        </FadeIn>

        <FadeIn delay={0.1}>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-16 space-y-6">
            <div>
              <input
                {...register("name")}
                placeholder={t("namePlaceholder")}
                className="w-full rounded-card border border-ash bg-card px-6 py-4 font-body text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-black/10"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <input
                  {...register("email")}
                  type="email"
                  placeholder={t("emailPlaceholder")}
                  className="w-full rounded-card border border-ash bg-card px-6 py-4 font-body text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-black/10"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder={t("phonePlaceholder")}
                  className="w-full rounded-card border border-ash bg-card px-6 py-4 font-body text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-black/10"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <input
                  {...register("dates")}
                  type="text"
                  placeholder={t("datesPlaceholder")}
                  className="w-full rounded-card border border-ash bg-card px-6 py-4 font-body text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-black/10"
                />
                {errors.dates && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.dates.message}
                  </p>
                )}
              </div>
              <div>
                <input
                  {...register("travelers")}
                  type="number"
                  placeholder={t("travelersPlaceholder")}
                  className="w-full rounded-card border border-ash bg-card px-6 py-4 font-body text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-black/10"
                />
                {errors.travelers && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.travelers.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <select
                {...register("tour")}
                className="w-full rounded-card border border-ash bg-card px-6 py-4 font-body text-sm text-primary focus:outline-none focus:ring-2 focus:ring-black/10"
              >
                <option value="">Select a tour</option>
                {tours.map((tour) => (
                  <option key={tour._id} value={tour.slug}>
                    {tour.name} — {tour.duration}
                  </option>
                ))}
              </select>
              {errors.tour && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.tour.message}
                </p>
              )}
            </div>

            <div>
              <textarea
                {...register("requests")}
                rows={4}
                placeholder={t("requestsPlaceholder")}
                className="w-full resize-none rounded-card border border-ash bg-card px-6 py-4 font-body text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-pill bg-[#7ecfff] px-8 py-4 text-sm font-body text-black transition hover:opacity-90"
            >
              {t("submit")}
            </button>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}


