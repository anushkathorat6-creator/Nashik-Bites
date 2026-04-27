import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { Navbar, Footer } from "@/components/Navbar";
import { useAuth } from "@/stores/auth";
import { useOrders, type OrderStatus } from "@/stores/orders";
import { places } from "@/data/nashik";
import { Button } from "@/components/ui/button";
import { Flame, Calendar, Utensils, IndianRupee, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Nashik Bites" }] }),
  beforeLoad: () => {
    const u = useAuth.getState().user;
    if (!u) throw redirect({ to: "/login" });
    if (!u.isAdmin) throw redirect({ to: "/" });
  },
  component: Admin,
});

const nextStatus: Record<OrderStatus, OrderStatus | null> = {
  "Placed": "Preparing",
  "Preparing": "Out for Delivery",
  "Out for Delivery": "Delivered",
  "Delivered": null,
};

function Admin() {
  const orders = useOrders((s) => s.orders);
  const reservations = useOrders((s) => s.reservations);
  const updateStatus = useOrders((s) => s.updateStatus);
  const cancelReservation = useOrders((s) => s.cancelReservation);
  const todayRes = reservations.filter((r) => r.date === new Date().toISOString().slice(0, 10));
  const revenue = orders.reduce((s, o) => s + o.total, 0);

  const stats = [
    { label: "Total Orders", value: orders.length, icon: Flame, color: "from-saffron to-tandoor" },
    { label: "Reservations Today", value: todayRes.length, icon: Calendar, color: "from-turmeric to-saffron" },
    { label: "Active Listings", value: places.length, icon: Utensils, color: "from-tandoor to-saffron" },
    { label: "Revenue", value: `₹${revenue.toLocaleString("en-IN")}`, icon: IndianRupee, color: "from-saffron to-turmeric" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Admin</p>
            <h1 className="font-display text-4xl font-bold">Nashik Bites Dashboard</h1>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className={`rounded-2xl p-5 text-white shadow-card bg-gradient-to-br ${s.color}`}>
                <Icon className="h-6 w-6 opacity-90" />
                <div className="font-display text-3xl font-bold mt-3">{s.value}</div>
                <div className="text-sm opacity-90">{s.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-10">
          <div className="rounded-2xl bg-card p-6 shadow-card">
            <h2 className="font-display text-2xl font-bold mb-4">Recent Orders</h2>
            {orders.length === 0 && <p className="text-sm text-muted-foreground">No orders yet.</p>}
            <div className="space-y-3 max-h-[420px] overflow-y-auto">
              {orders.slice(0, 20).map((o) => (
                <div key={o.id} className="flex items-center justify-between rounded-xl border p-3">
                  <div className="min-w-0">
                    <div className="font-semibold text-sm truncate">{o.userName} · {o.items[0]?.placeName}</div>
                    <div className="text-xs text-muted-foreground">₹{o.total} · {o.status}</div>
                  </div>
                  {nextStatus[o.status] && (
                    <Button size="sm" variant="outline" onClick={() => updateStatus(o.id, nextStatus[o.status]!)}>
                      → {nextStatus[o.status]} <ChevronRight className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-card p-6 shadow-card">
            <h2 className="font-display text-2xl font-bold mb-4">Reservations</h2>
            {reservations.length === 0 && <p className="text-sm text-muted-foreground">No reservations yet.</p>}
            <div className="space-y-3 max-h-[420px] overflow-y-auto">
              {reservations.slice(0, 20).map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-xl border p-3">
                  <div>
                    <div className="font-semibold text-sm">{r.userName} → {r.placeName}</div>
                    <div className="text-xs text-muted-foreground">{r.date} · {r.time} · {r.guests} guests · {r.status}</div>
                  </div>
                  {r.status === "Confirmed" && (
                    <Button size="sm" variant="outline" onClick={() => cancelReservation(r.id)}>Cancel</Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-card p-6 shadow-card">
          <h2 className="font-display text-2xl font-bold mb-4">Listings ({places.length})</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[500px] overflow-y-auto">
            {places.map((p) => (
              <Link key={p.id} to="/place/$placeId" params={{ placeId: p.id }}
                className="flex gap-3 rounded-xl border p-3 hover:border-primary">
                <img src={p.image} alt={p.name} className="h-14 w-14 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm truncate">{p.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{p.area} · {p.type} · ★ {p.rating}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
