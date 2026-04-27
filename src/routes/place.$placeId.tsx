import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Navbar, Footer } from "@/components/Navbar";
import { getPlaceById, isOpen, priceLabel } from "@/data/nashik";
import { Button } from "@/components/ui/button";
import { useCart } from "@/stores/cart";
import { useAuth } from "@/stores/auth";
import { useOrders } from "@/stores/orders";
import { Star, MapPin, Phone, Clock, Plus, Calendar, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/place/$placeId")({
  loader: ({ params }) => {
    const place = getPlaceById(params.placeId);
    if (!place) throw notFound();
    return { place };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.place.name} — Nashik Bites` },
      { name: "description", content: `${loaderData?.place.name} in ${loaderData?.place.area}, Nashik. ${loaderData?.place.cuisine.join(", ")}.` },
      { property: "og:title", content: `${loaderData?.place.name} — Nashik Bites` },
      { property: "og:description", content: `${loaderData?.place.cuisine.join(", ")} in ${loaderData?.place.area}` },
      { property: "og:image", content: loaderData?.place.image },
    ],
  }),
  component: PlacePage,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center"><h1 className="font-display text-3xl">Place not found</h1>
        <Link to="/explore" className="text-primary mt-4 inline-block">← Back to Explore</Link></div>
    </div>
  ),
});

function PlacePage() {
  const data = Route.useLoaderData() as { place: NonNullable<ReturnType<typeof getPlaceById>> };
  const { place } = data;
  const [tab, setTab] = useState<"menu" | "reserve" | "info">("menu");
  const addItem = useCart((s) => s.addItem);
  const open = isOpen(place);
  const cats = Array.from(new Set(place.menu.map((m) => m.category)));

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero gallery */}
      <div className="relative h-[55vh]">
        <img src={place.image} alt={place.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-8">
          <div className="mx-auto max-w-7xl text-cream">
            <div className="flex gap-2 mb-3">
              <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${open ? "bg-veg text-white" : "bg-tandoor text-white"}`}>
                {open ? "● Open Now" : "Closed"}
              </span>
              <span className="rounded-full bg-white/20 backdrop-blur px-3 py-1 text-xs font-bold uppercase">{place.type}</span>
              {place.tags.slice(0, 2).map((t) => (
                <span key={t} className="rounded-full bg-white/20 backdrop-blur px-3 py-1 text-xs font-medium">{t}</span>
              ))}
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold">{place.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-cream/85">
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-turmeric stroke-turmeric" /> <strong>{place.rating}</strong></span>
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {place.area}</span>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {place.timings}</span>
              <span>{priceLabel(place)} · {place.cuisine.join(" · ")}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-2 border-b mb-6">
            {[
              { k: "menu", l: "Menu" },
              { k: "reserve", l: "Reserve a Table" },
              { k: "info", l: "Info & Reviews" },
            ].map((t) => (
              <button key={t.k} onClick={() => setTab(t.k as typeof tab)}
                className={`px-5 py-3 text-sm font-semibold border-b-2 -mb-px transition ${
                  tab === t.k ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}>{t.l}</button>
            ))}
          </div>

          {tab === "menu" && (
            <div className="space-y-8">
              {cats.map((cat) => (
                <div key={cat}>
                  <h2 className="font-display text-2xl font-bold mb-4">{cat}</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {place.menu.filter((m) => m.category === cat).map((item) => (
                      <div key={item.id} className="flex gap-4 rounded-2xl bg-card p-4 shadow-card hover-lift">
                        {item.image && (
                          <img src={item.image} alt={item.name} className="h-24 w-24 rounded-xl object-cover shrink-0" loading="lazy" />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`inline-block h-3 w-3 rounded-sm border-2 ${item.veg ? "border-veg" : "border-nonveg"}`}>
                              <span className={`block h-1 w-1 m-auto mt-0.5 rounded-full ${item.veg ? "bg-veg" : "bg-nonveg"}`} />
                            </span>
                            <h3 className="font-semibold">{item.name}</h3>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="font-bold">₹{item.price}</span>
                            <Button size="sm" onClick={() => { addItem(item, place.id, place.name); toast.success(`${item.name} added 🛒`); }}
                              className="rounded-full h-8 bg-gradient-warm text-white">
                              <Plus className="h-3 w-3 mr-1" /> Add
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "reserve" && <ReserveForm placeId={place.id} placeName={place.name} />}

          {tab === "info" && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="rounded-2xl bg-card p-6 shadow-card">
                  <h3 className="font-display text-xl font-bold mb-3">About</h3>
                  <p className="text-sm text-muted-foreground">{place.cuisine.join(", ")} place in {place.area}.</p>
                  <div className="mt-4 space-y-2 text-sm">
                    <p className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /> {place.address}</p>
                    <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> {place.phone}</p>
                    <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> {place.timings}</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-card p-6 shadow-card">
                  <h3 className="font-display text-xl font-bold mb-3">Reviews</h3>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl font-display font-bold">{place.rating}</span>
                    <div className="flex">
                      {[1,2,3,4,5].map((i) => (
                        <Star key={i} className={`h-5 w-5 ${i <= Math.round(place.rating) ? "fill-turmeric stroke-turmeric" : "stroke-border"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground italic">"Loved every bite — true Nashik flavour!"</p>
                </div>
              </div>
              <iframe
                title="Map"
                className="rounded-2xl w-full h-[400px] border"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${place.lng - 0.01},${place.lat - 0.01},${place.lng + 0.01},${place.lat + 0.01}&marker=${place.lat},${place.lng}`}
              />
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

function ReserveForm({ placeId, placeName }: { placeId: string; placeName: string }) {
  const user = useAuth((s) => s.user);
  const addReservation = useOrders((s) => s.addReservation);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [notes, setNotes] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast.error("Please login to reserve"); return; }
    if (!date) { toast.error("Pick a date"); return; }
    addReservation({ userId: user.id, userName: user.name, placeId, placeName, date, time, guests, notes });
    toast.success(`Table booked at ${placeName} ✨`);
    setNotes("");
  };

  const slots = ["12:00", "13:00", "14:00", "19:00", "20:00", "21:00", "22:00"];

  return (
    <form onSubmit={submit} className="max-w-2xl rounded-2xl bg-card p-8 shadow-card space-y-5">
      <h2 className="font-display text-2xl font-bold">Reserve a Table</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-semibold flex items-center gap-1"><Calendar className="h-4 w-4" /> Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().slice(0,10)}
            className="mt-1 w-full rounded-xl border bg-background h-11 px-3" required />
        </div>
        <div>
          <label className="text-sm font-semibold flex items-center gap-1"><Users className="h-4 w-4" /> Guests</label>
          <input type="number" min={1} max={20} value={guests} onChange={(e) => setGuests(+e.target.value)}
            className="mt-1 w-full rounded-xl border bg-background h-11 px-3" />
        </div>
      </div>
      <div>
        <label className="text-sm font-semibold">Time slot</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {slots.map((s) => (
            <button key={s} type="button" onClick={() => setTime(s)}
              className={`rounded-full px-4 py-2 text-sm font-medium border ${time === s ? "bg-gradient-warm text-white border-transparent" : "bg-secondary"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="text-sm font-semibold">Special requests (optional)</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={300}
          className="mt-1 w-full rounded-xl border bg-background p-3" rows={3} placeholder="Window seat, anniversary cake..." />
      </div>
      <Button type="submit" className="w-full h-12 bg-gradient-warm text-white rounded-xl">Confirm Reservation</Button>
    </form>
  );
}
