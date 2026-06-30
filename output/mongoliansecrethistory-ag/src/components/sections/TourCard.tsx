import { Link } from "@/i18n/routing";
import type { Tour } from "@/types/cms";

type TourCardProps = {
  tour: Tour;
};

export function TourCard({ tour }: TourCardProps) {
  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="group block overflow-hidden rounded-card bg-card shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="h-48 bg-gray-200" />
      <div className="p-6">
        <h3 className="mb-2 text-xl font-light font-display text-primary">
          {tour.name}
        </h3>
        <p className="mb-3 text-sm font-body text-muted">{tour.duration}</p>
        <p className="text-sm font-body text-secondary line-clamp-2">
          {tour.description}
        </p>
        <p className="mt-4 font-body text-sm font-medium text-[#c084fc]">
          ${tour.price}
        </p>
      </div>
    </Link>
  );
}

