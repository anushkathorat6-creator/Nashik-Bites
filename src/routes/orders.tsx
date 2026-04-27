import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { Navbar, Footer } from "@/components/Navbar";
import { useAuth } from "@/stores/auth";
import { useOrders, type OrderStatus } from "@/stores/orders";
import { Package } from "lucide-react";

export const Route = createFileRoute("/orders")({
  head: () => ({ meta: [{ title: "My Orders — Nashik Bites" }] }),
  beforeLoad: () => {
    if (!useAuth.getState().user) throw redirect({ to: "/login" });
  },
  component: OrdersPage,
});

const statusSteps: OrderStatus[] = ["Placed", "Preparing", "Out for Delivery", "Delivered"];

function OrdersPage() {
  const user = useAuth((s) => s.user)!;
  const orders = useOrders((s) => s.orders).filter((o) => o.userId === user.id);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="font-display text-4xl font-bold mb-8">My Orders</h1>
        {orders.length === 0 ? (
          <div className="text-center py-20">
            <Package className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No orders yet.</p>
            <Link to="/explore" className="mt-4 inline-block text-primary font-semibold">Start exploring →</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => {
              const stepIdx = statusSteps.indexOf(o.status);
              return (
                <div key={o.id} className="rounded-2xl bg-card p-6 shadow-card">
                  <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
                    <div>
                      <div className="text-xs text-muted-foreground">Order #{o.id.slice(0, 8)}</div>
                      <div className="font-display text-xl font-bold mt-0.5">{o.items[0]?.placeName}</div>
                      <div className="text-xs text-muted-foreground mt-1">{new Date(o.createdAt).toLocaleString("en-IN")}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">₹{o.total}</div>
                      <span className="inline-block mt-1 rounded-full bg-primary/10 text-primary px-3 py-0.5 text-xs font-semibold">{o.status}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {statusSteps.map((s, i) => (
                      <div key={s} className={`flex-1 h-1.5 rounded-full ${i <= stepIdx ? "bg-gradient-warm" : "bg-muted"}`} />
                    ))}
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-foreground mb-3">
                    {statusSteps.map((s) => <span key={s} className="flex-1 text-center">{s}</span>)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {o.items.map((it) => `${it.quantity}× ${it.name}`).join(", ")}
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">{o.address}, {o.area} · Paid via {o.payment}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
