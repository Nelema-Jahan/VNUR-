import { Link } from "@tanstack/react-router";
import type { Venue } from "@/lib/venues";

export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Link
      to="/venues/$venueId"
      params={{ venueId: venue.id }}
      className="group bg-card border border-border rounded-lg overflow-hidden block hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 transition-all"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={venue.image}
          alt={venue.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-surface/95 backdrop-blur-sm rounded-md px-2.5 py-1 text-xs font-medium text-primary-deep">
          {venue.badge}
        </div>
      </div>
      <div className="p-4">
        <div className="font-medium text-foreground mb-1">{venue.name}</div>
        <div className="text-xs text-muted-foreground mb-3 flex items-center gap-1">
          <span>📍</span> {venue.location}
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {venue.pills.map((p) => (
            <span key={p} className="text-[11px] bg-primary-soft text-primary-deep rounded px-2 py-0.5">
              {p}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-primary">
            ৳{venue.price.toLocaleString()} <span className="text-[11px] font-normal text-muted-foreground">/ day</span>
          </div>
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <span className="text-warning">★</span> {venue.rating}
            <span className="text-muted-foreground/70">({venue.reviews})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
