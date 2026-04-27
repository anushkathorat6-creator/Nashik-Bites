import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar, Footer } from "@/components/Navbar";
import { PlaceCard } from "@/components/PlaceCard";
import { Button } from "@/components/ui/button";
import { places } from "@/data/nashik";
import { ArrowRight, Sparkles, Utensils, MapPin, Star, Flame } from "lucide-react";
import heroImg from "@/assets/hero-food.jpg";
import misalImg from "@/assets/dish-misal.jpg";
import biryaniImg from "@/assets/dish-biryani.jpg";
import tandooriImg from "@/assets/dish-tandoori.jpg";
import chaiImg from "@/assets/dish-chai.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nashik Bites — Nashik's Finest, At Your Fingertips" },
      { name: "description", content: "Order food and reserve tables at Nashik's best restaurants, cafes, and hotels. Real menus, real places, real Nashik." },
      { property: "og:title", content: "Nashik Bites — Nashik's Finest, At Your Fingertips" },
      { property: "og:description", content: "Order food and reserve tables at Nashik's best restaurants, cafes, and hotels." },
    ],
  }),
  component: Landing,
});

const popularDishes = [
  { name: "Misal Pav", from: "Sadhana Misal", img: misalImg, tag: "Nashik Special", placeId: "sadhana-misal" },
  { name: "Chicken Biryani", from: "Yahoo Hotel", img: biryaniImg, tag: "Bestseller", placeId: "yahoo-hotel" },
  { name: "Tandoori Chicken", from: "Barbeque Nation", img: tandooriImg, tag: "Smoky Hot", placeId: "barbeque-nation" },
  { name: "Cutting Chai", from: "Chai Tapri", img: chaiImg, tag: "Classic", placeId: "chai-tapri" },
];

function Landing() {
  const featured = places.filter((p) => p.type === "restaurant").slice(0, 6);
  const cafes = places.filter((p) => p.type === "cafe").slice(0, 4);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[92vh] overflow-hidden flex items-center">
        <img src={heroImg} alt="Indian feast" width={1920} height={1080}
             className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/85 via-charcoal/55 to-tandoor/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 w-full">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-cream mb-6">
              <Sparkles className="h-3.5 w-3.5 text-turmeric" />
              <span>Nashik's #1 Food Discovery Platform</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-cream leading-[1.05]">
              Nashik's Finest <br />
              <span className="text-gradient-warm">At Your Fingertips.</span>
            </h1>
            <p className="mt-6 text-lg text-cream/85 max-w-xl">
              From sizzling tandoors to misal pav, biryani to vineyard cafes — order, reserve & explore the best of Nashik in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/explore">
                <Button size="lg" className="bg-gradient-warm text-white shadow-warm hover:opacity-90 rounded-full px-7 h-12 text-base">
                  <Flame className="mr-1 h-5 w-5" /> Order Now
                </Button>
              </Link>
              <Link to="/explore">
                <Button size="lg" variant="outline" className="rounded-full px-7 h-12 text-base bg-white/10 backdrop-blur border-white/30 text-cream hover:bg-white/20">
                  <Utensils className="mr-1 h-5 w-5" /> Reserve a Table
                </Button>
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6 text-cream/80 text-sm">
              <div className="flex items-center gap-2"><Star className="h-4 w-4 fill-turmeric stroke-turmeric" /> 4.5+ rated places</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-saffron" /> 13+ Nashik localities</div>
              <div className="flex items-center gap-2"><Utensils className="h-4 w-4 text-turmeric" /> {places.length}+ partners</div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DISHES */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-primary">Popular in Nashik</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-2">Trending Dishes 🔥</h2>
            </div>
            <Link to="/explore" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all">
              See all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {popularDishes.map((d) => (
              <Link key={d.name} to="/place/$placeId" params={{ placeId: d.placeId }}
                className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-card hover-lift cursor-pointer block">
                <img src={d.img} alt={d.name} loading="lazy"
                     className="h-full w-full object-cover img-zoom" />
                <div className="absolute inset-0 bg-gradient-overlay" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                <span className="absolute top-3 left-3 rounded-full bg-turmeric/95 px-2.5 py-1 text-[10px] font-bold uppercase text-charcoal">
                  {d.tag}
                </span>
                <div className="absolute bottom-0 p-5 text-white">
                  <h3 className="font-display text-2xl font-bold leading-tight">{d.name}</h3>
                  <p className="text-xs text-white/80 mt-1">at {d.from}</p>
                  <p className="text-xs text-turmeric font-semibold mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1">
                    View Restaurant →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED RESTAURANTS */}
      <section className="py-20 px-6 bg-secondary/40">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-primary">Hand-picked</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-2">Featured Restaurants</h2>
            </div>
            <Link to="/explore" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all">
              See all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => <PlaceCard key={p.id} place={p} />)}
          </div>
        </div>
      </section>

      {/* CAFES */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">Cosy & Caffeinated</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold mt-2">Top Cafes ☕</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cafes.map((p) => <PlaceCard key={p.id} place={p} />)}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-6 bg-charcoal text-cream">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-widest text-turmeric">Word on the street</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-2 mb-12">What Nashikites Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Priya S.", area: "Gangapur Road", quote: "The misal at Sadhana is unreal. Booked & reordered 3 times this week." },
              { name: "Rohit K.", area: "College Road", quote: "Reserved a rooftop table at BLVD in 30 seconds. Smooth and elegant." },
              { name: "Anjali M.", area: "Panchavati", quote: "Finally a Nashik-only app. The map made finding cafes a breeze." },
            ].map((t) => (
              <div key={t.name} className="rounded-2xl glass-dark p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-turmeric stroke-turmeric" />)}
                </div>
                <p className="text-cream/90 italic">"{t.quote}"</p>
                <p className="mt-4 text-sm font-semibold text-turmeric">{t.name}</p>
                <p className="text-xs text-cream/60">{t.area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-warm p-12 text-center shadow-warm">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">Ready to feast?</h2>
          <p className="text-white/90 mt-3 max-w-xl mx-auto">Sign up in seconds and unlock Nashik's tastiest places.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/signup">
              <Button size="lg" className="bg-white text-tandoor hover:bg-white/90 rounded-full px-8 h-12">
                Get Started
              </Button>
            </Link>
            <Link to="/explore">
              <Button size="lg" variant="outline" className="rounded-full px-8 h-12 bg-transparent border-white text-white hover:bg-white/10">
                Browse First
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
