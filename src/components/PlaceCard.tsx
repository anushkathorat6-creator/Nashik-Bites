import { Link } from "@tanstack/react-router";
import { Star, Clock, MapPin } from "lucide-react";
import { type Place, isOpen, priceLabel } from "@/data/nashik";

export function PlaceCard({ place }: { place: Place }) {
  const open = isOpen(place);
  return (
    <Link
      to="/place/$placeId"
      params={{ placeId: place.id }}
      className="group block overflow-hidden rounded-2xl bg-card shadow-card hover-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={place.image}
          alt={place.name}
          loading="lazy"
          className="h-full w-full object-cover img-zoom"
        />
        <div className="absolute inset-0 bg-gradient-overlay opacity-90" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
            open ? "bg-veg/90 text-white" : "bg-tandoor/90 text-white"
          }`}>
            {open ? "● Open" : "Closed"}
          </span>
          <span className="rounded-full glass-dark px-2.5 py-1 text-[10px] font-bold uppercase text-white tracking-wide">
            {place.type}
          </span>
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-xs font-bold text-charcoal">
          <Star className="h-3 w-3 fill-turmeric stroke-turmeric" />
          {place.rating}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="font-display text-xl font-bold leading-tight">{place.name}</h3>
          <div className="mt-1 flex items-center gap-2 text-xs text-white/85">
            <MapPin className="h-3 w-3" />
            <span>{place.area}</span>
            <span>•</span>
            <span>{priceLabel(place)}</span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {place.cuisine.slice(0, 3).map((c) => (
            <span key={c} className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-secondary-foreground">
              {c}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{place.timings}</span>
          </div>
          <span className="font-semibold text-primary group-hover:translate-x-1 transition-transform">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
