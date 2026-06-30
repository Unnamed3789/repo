type AccommodationCardProps = {
  name: string;
  description: string;
};

export function AccommodationCard({ name, description }: AccommodationCardProps) {
  return (
    <div className="overflow-hidden rounded-card bg-card shadow-sm transition-shadow hover:shadow-lg">
      <div className="h-40 bg-gray-200" />
      <div className="p-6">
        <h3 className="mb-2 text-lg font-light font-display text-primary">
          {name}
        </h3>
        <p className="text-sm font-body text-secondary line-clamp-3">
          {description}
        </p>
      </div>
    </div>
  );
}
