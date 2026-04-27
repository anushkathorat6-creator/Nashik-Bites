import { createFileRoute } from "@tanstack/react-router";
import { Navbar, Footer } from "@/components/Navbar";
import { PlaceCard } from "@/components/PlaceCard";
import { places, isOpen, nashikLocalities, cuisines } from "@/data/nashik";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, LayoutGrid, List } from "lucide-react";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/explore")({
  head: () => ({ meta: [{ title: "Explore Nashik — Nashik Bites" }] }),
  component: Explore,
});

function Explore() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<"all" | "restaurant" | "cafe" | "hotel">("all");
  const [area, setArea] = useState("all");
  const [cuisine, setCuisine] = useState("all");
  const [sort, setSort] = useState<"rating" | "price" | "name">("rating");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [openOnly, setOpenOnly] = useState(false);

  const filtered = useMemo(() => {
    let list = places.filter((p) => {
      if (type !== "all" && p.type !== type) return false;
      if (area !== "all" && p.area !== area) return false;
      if (cuisine !== "all" && !p.cuisine.some((c) => c.toLowerCase().includes(cuisine.toLowerCase()))) return false;
      if (openOnly && !isOpen(p)) return false;
      if (q && !(`${p.name} ${p.area} ${p.cuisine.join(" ")}`).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "price") list = [...list].sort((a, b) => a.priceRange - b.priceRange);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [q, type, area, cuisine, sort, openOnly]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="bg-gradient-warm text-white px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-display text-4xl sm:text-5xl font-bold">Explore Nashik 🍴</h1>
          <p className="mt-2 text-white/85">{places.length}+ places · 13 localities · all real, all delicious</p>
          <div className="mt-6 relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-charcoal/60" />
            <Input value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Search restaurants, cuisines, areas..."
              className="pl-12 h-14 rounded-2xl bg-white text-charcoal border-0 shadow-warm" />
          </div>
        </div>
      </section>

      <section className="px-6 py-8 sticky top-16 z-30 bg-background/95 backdrop-blur border-b">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center gap-3">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <select value={type} onChange={(e) => setType(e.target.value as typeof type)}
            className="rounded-full border bg-card px-4 py-2 text-sm font-medium">
            <option value="all">All Types</option>
            <option value="restaurant">Restaurants</option>
            <option value="cafe">Cafes</option>
            <option value="hotel">Hotels</option>
          </select>
          <select value={area} onChange={(e) => setArea(e.target.value)}
            className="rounded-full border bg-card px-4 py-2 text-sm font-medium">
            <option value="all">All Areas</option>
            {nashikLocalities.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
          <select value={cuisine} onChange={(e) => setCuisine(e.target.value)}
            className="rounded-full border bg-card px-4 py-2 text-sm font-medium">
            <option value="all">All Cuisines</option>
            {cuisines.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}
            className="rounded-full border bg-card px-4 py-2 text-sm font-medium">
            <option value="rating">Top Rated</option>
            <option value="price">Price: Low to High</option>
            <option value="name">A → Z</option>
          </select>
          <button onClick={() => setOpenOnly(!openOnly)}
            className={`rounded-full border px-4 py-2 text-sm font-medium ${
              openOnly ? "bg-charcoal text-cream border-charcoal" : "bg-card"
            }`}>Open Now</button>
          <div className="ml-auto flex rounded-full border overflow-hidden">
            <button onClick={() => setView("grid")} className={`p-2 ${view === "grid" ? "bg-primary text-white" : ""}`}>
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button onClick={() => setView("list")} className={`p-2 ${view === "list" ? "bg-primary text-white" : ""}`}>
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm text-muted-foreground mb-5">{filtered.length} places found</p>
          {filtered.length === 0 ? (
            <p className="text-center py-20 text-muted-foreground">No places match. Try clearing filters.</p>
          ) : view === "grid" ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => <PlaceCard key={p.id} place={p} />)}
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((p) => (
                <a key={p.id} href={`/place/${p.id}`}
                  className="flex gap-4 rounded-2xl bg-card p-4 shadow-card hover-lift">
                  <img src={p.image} alt={p.name} className="h-24 w-24 sm:h-32 sm:w-32 rounded-xl object-cover" loading="lazy" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-xl font-bold">{p.name}</h3>
                    <p className="text-sm text-muted-foreground">{p.area} · {p.cuisine.join(", ")}</p>
                    <p className="text-xs text-muted-foreground mt-1">{p.timings}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {p.tags.slice(0, 3).map((t) => (
                        <span key={t} className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <div className="font-bold text-primary">★ {p.rating}</div>
                    <div className="text-xs text-muted-foreground mt-1">{"₹".repeat(p.priceRange)}</div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
