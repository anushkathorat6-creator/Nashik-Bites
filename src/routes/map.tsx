import { createFileRoute } from "@tanstack/react-router";
import { Navbar, Footer } from "@/components/Navbar";
import { places, isOpen, type PlaceType } from "@/data/nashik";
import { useState, useEffect, useRef } from "react";
import { Star } from "lucide-react";

export const Route = createFileRoute("/map")({
  head: () => ({ meta: [{ title: "Map — Nashik Bites" }] }),
  component: MapPage,
});

const typeColor: Record<PlaceType, string> = {
  restaurant: "#FF6B00",
  cafe: "#C0392B",
  hotel: "#2563eb",
};
const typeEmoji: Record<PlaceType, string> = {
  restaurant: "🍽️",
  cafe: "☕",
  hotel: "🏨",
};

function MapPage() {
  const [filter, setFilter] = useState<"all" | PlaceType | "open">("all");
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<unknown>(null);
  const markersRef = useRef<unknown[]>([]);

  const filtered = places.filter((p) => {
    if (filter === "all") return true;
    if (filter === "open") return isOpen(p);
    return p.type === filter;
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (typeof window === "undefined" || !containerRef.current) return;
      const L = await import("leaflet");
      if (cancelled) return;

      const mapContainer = containerRef.current as HTMLDivElement & { _leaflet_id?: number };
      if (!mapRef.current) {
        const map = L.map(mapContainer).setView([19.9975, 73.7898], 13);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap",
          maxZoom: 19,
        }).addTo(map);
        mapRef.current = map;
      }
      const map = mapRef.current as InstanceType<typeof L.Map>;

      // clear old
      (markersRef.current as InstanceType<typeof L.Marker>[]).forEach((m) => m.remove());
      markersRef.current = [];

      filtered.forEach((p) => {
        const color = typeColor[p.type];
        const icon = L.divIcon({
          className: "",
          html: `<div style="background:${color};width:36px;height:36px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 4px 14px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;border:3px solid white;"><span style="transform:rotate(45deg);font-size:16px;">${typeEmoji[p.type]}</span></div>`,
          iconSize: [36, 36], iconAnchor: [18, 36],
        });
        const open = isOpen(p);
        const marker = L.marker([p.lat, p.lng], { icon }).addTo(map);
        marker.bindPopup(
          `<div style="min-width:200px;font-family:Inter,sans-serif">
            <img src="${p.image}" style="width:100%;height:100px;object-fit:cover;border-radius:8px;margin-bottom:8px"/>
            <div style="font-weight:700;font-size:14px;margin-bottom:2px">${p.name}</div>
            <div style="font-size:11px;color:#666;margin-bottom:6px">${p.area} · ${p.cuisine.slice(0,2).join(", ")}</div>
            <div style="display:flex;gap:6px;font-size:11px;margin-bottom:8px">
              <span style="background:#FFC30033;color:#996300;padding:2px 6px;border-radius:99px">★ ${p.rating}</span>
              <span style="background:${open ? "#16a34a22" : "#C0392B22"};color:${open ? "#16a34a" : "#C0392B"};padding:2px 6px;border-radius:99px">${open ? "Open" : "Closed"}</span>
            </div>
            <a href="/place/${p.id}" style="display:block;text-align:center;background:linear-gradient(135deg,#FFC300,#FF6B00,#C0392B);color:white;padding:6px;border-radius:8px;font-weight:600;font-size:12px;text-decoration:none">View Details</a>
          </div>`
        );
        (markersRef.current as InstanceType<typeof L.Marker>[]).push(marker);
      });
    })();
    return () => { cancelled = true; };
  }, [filter, filtered]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="bg-gradient-warm text-white px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Nashik on a Map 🗺️</h1>
          <p className="text-white/85 mt-1 text-sm">Tap any pin to see details. {filtered.length} places shown.</p>
        </div>
      </div>
      <div className="px-6 py-4 border-b sticky top-16 z-30 bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl flex flex-wrap gap-2">
          {[
            { k: "all", l: "All" },
            { k: "restaurant", l: "🍽️ Restaurants" },
            { k: "cafe", l: "☕ Cafes" },
            { k: "hotel", l: "🏨 Hotels" },
            { k: "open", l: "● Open Now" },
          ].map((f) => (
            <button key={f.k} onClick={() => setFilter(f.k as typeof filter)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === f.k ? "bg-charcoal text-cream" : "bg-secondary"
              }`}>{f.l}</button>
          ))}
        </div>
      </div>
      <div className="flex-1 grid md:grid-cols-[1fr,360px] min-h-[70vh]">
        <div ref={containerRef} className="min-h-[60vh] z-0" />
        <aside className="border-l bg-background overflow-y-auto max-h-[80vh]">
          <div className="p-4 space-y-2">
            {filtered.map((p) => (
              <a key={p.id} href={`/place/${p.id}`} className="flex gap-3 rounded-xl bg-card p-3 shadow-card hover-lift">
                <img src={p.image} alt={p.name} className="h-16 w-16 rounded-lg object-cover" loading="lazy" />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm truncate">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.area}</div>
                  <div className="flex items-center gap-2 mt-1 text-xs">
                    <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-turmeric stroke-turmeric" />{p.rating}</span>
                    <span className={isOpen(p) ? "text-veg" : "text-tandoor"}>{isOpen(p) ? "Open" : "Closed"}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </aside>
      </div>
      <Footer />
    </div>
  );
}
