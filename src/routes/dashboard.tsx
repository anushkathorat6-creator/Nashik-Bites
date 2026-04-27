import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { Navbar, Footer } from "@/components/Navbar";
import { PlaceCard } from "@/components/PlaceCard";
import { useAuth } from "@/stores/auth";
import { places, isOpen } from "@/data/nashik";
import { Flame, TrendingUp, Coffee, Hotel, Utensils, MapPin } from "lucide-react";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Home — Nashik Bites" }] }),
  beforeLoad: () => {
    const u = useAuth.getState().user;
    if (!u) throw redirect({ to: "/login" });
  },
  component: Dashboard,
});

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}

function Dashboard() {
  const user = useAuth((s) => s.user)!;
  const [tab, setTab] = useState<"all" | "restaurant" | "cafe" | "hotel">("all");
  const [filter, setFilter] = useState<"none" | "open" | "top" | "budget">("none");

  const filtered = useMemo(() => {
    let list = places;
    if (tab !== "all") list = list.filter((p) => p.type === tab);
    if (filter === "open") list = list.filter((p) => isOpen(p));
    if (filter === "top") list = [...list].sort((a, b) => b.rating - a.rating);
    if (filter === "budget") list = list.filter((p) => p.priceRange <= 2);
    return list;
  }, [tab, filter]);

  const recommendations = useMemo(() => {
    if (!user.preferences.length) return places.slice(0, 8);
    const matched = places.filter((p) =>
      p.cuisine.some((c) => user.preferences.some((pref) =>
        c.toLowerCase().includes(pref.toLowerCase()) || pref.toLowerCase().includes(c.toLowerCase())))
    );
    return (matched.length ? matched : places).slice(0, 8);
  }, [user.preferences]);

  const tabs = [
    { key: "all" as const, label: "All", icon: Utensils },
    { key: "restaurant" as const, label: "Restaurants", icon: Flame },
    { key: "cafe" as const, label: "Cafes", icon: Coffee },
    { key: "hotel" as const, label: "Hotels", icon: Hotel },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="bg-gradient-warm text-white px-6 pt-12 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 80%, white 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-white/85 text-sm font-medium">{greeting()},</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-1">
            {user.name.split(" ")[0]} 👋
          </h1>
          <p className="mt-3 text-white/85 max-w-md">
            Hungry? Here's what's hot in Nashik right now.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-white/80">
            <MapPin className="h-4 w-4" /> Nashik, Maharashtra
          </div>
        </div>
      </section>

      {/* OFFER BANNERS */}
      <section className="px-6 -mt-20 relative z-10">
        <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-4">
          {[
            { title: "50% OFF First Order", sub: "Use code NASHIK50", color: "from-tandoor to-saffron" },
            { title: "Free Delivery", sub: "On orders above ₹299", color: "from-saffron to-turmeric" },
            { title: "Reserve & Save 20%", sub: "Mon-Thu evenings", color: "from-turmeric to-saffron" },
          ].map((o, i) => (
            <div key={i} className={`rounded-2xl p-5 text-white shadow-card bg-gradient-to-br ${o.color}`}>
              <p className="text-xs font-bold uppercase tracking-wider opacity-90">Offer</p>
              <h3 className="font-display text-2xl font-bold mt-1">{o.title}</h3>
              <p className="text-sm opacity-90 mt-1">{o.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RECOMMENDATIONS */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="font-display text-3xl font-bold">Made for you</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommendations.map((p) => <PlaceCard key={p.id} place={p} />)}
          </div>
        </div>
      </section>

      {/* CATEGORY TABS */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-bold mb-6">Browse by category</h2>

          <div className="flex flex-wrap gap-2 mb-4">
            {tabs.map((t) => {
              const active = tab === t.key;
              const Icon = t.icon;
              return (
                <button key={t.key} onClick={() => setTab(t.key)}
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                    active ? "bg-gradient-warm text-white shadow-warm" : "bg-secondary hover:bg-muted"
                  }`}>
                  <Icon className="h-4 w-4" /> {t.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {[
              { k: "none", l: "All" },
              { k: "open", l: "Open Now" },
              { k: "top", l: "Top Rated" },
              { k: "budget", l: "Budget-Friendly" },
            ].map((f) => (
              <button key={f.k} onClick={() => setFilter(f.k as typeof filter)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  filter === f.k ? "bg-charcoal text-cream border-charcoal" : "border-border hover:border-primary/40"
                }`}>
                {f.l}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => <PlaceCard key={p.id} place={p} />)}
          </div>

          <div className="mt-10 text-center">
            <Link to="/explore" className="inline-flex rounded-full bg-secondary px-6 py-3 font-semibold hover:bg-muted">
              See full Explore →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
