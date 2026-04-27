import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { Navbar, Footer } from "@/components/Navbar";
import { useAuth } from "@/stores/auth";
import { useOrders } from "@/stores/orders";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/reservations")({
  head: () => ({ meta: [{ title: "My Reservations — Nashik Bites" }] }),
  beforeLoad: () => { if (!useAuth.getState().user) throw redirect({ to: "/login" }); },
  component: Page,
});

function Page() {
  const user = useAuth((s) => s.user)!;
  const reservations = useOrders((s) => s.reservations).filter((r) => r.userId === user.id);
  const cancel = useOrders((s) => s.cancelReservation);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="font-display text-4xl font-bold mb-8">My Reservations</h1>
        {reservations.length === 0 ? (
          <div className="text-center py-20">
            <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No reservations yet.</p>
            <Link to="/explore" className="mt-4 inline-block text-primary font-semibold">Find a table →</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {reservations.map((r) => (
              <div key={r.id} className="rounded-2xl bg-card p-5 shadow-card flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-display text-xl font-bold">{r.placeName}</div>
                  <div className="text-sm text-muted-foreground">{r.date} at {r.time} · {r.guests} guest(s)</div>
                  {r.notes && <div className="text-xs text-muted-foreground mt-1 italic">"{r.notes}"</div>}
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    r.status === "Confirmed" ? "bg-veg/15 text-veg" :
                    r.status === "Cancelled" ? "bg-tandoor/15 text-tandoor" : "bg-muted"
                  }`}>{r.status}</span>
                  {r.status === "Confirmed" && (
                    <Button variant="outline" size="sm" onClick={() => { cancel(r.id); toast.success("Reservation cancelled"); }}>
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
