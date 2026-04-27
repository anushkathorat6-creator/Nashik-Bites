import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Navbar, Footer } from "@/components/Navbar";
import { useCart } from "@/stores/cart";
import { useAuth } from "@/stores/auth";
import { useOrders } from "@/stores/orders";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { nashikLocalities } from "@/data/nashik";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — Nashik Bites" }] }),
  component: CartPage,
});

function CartPage() {
  const items = useCart((s) => s.items);
  const total = useCart((s) => s.total());
  const updateQty = useCart((s) => s.updateQty);
  const removeItem = useCart((s) => s.removeItem);
  const clear = useCart((s) => s.clear);
  const user = useAuth((s) => s.user);
  const placeOrder = useOrders((s) => s.placeOrder);
  const router = useRouter();

  const [address, setAddress] = useState("");
  const [area, setArea] = useState(nashikLocalities[0]);
  const [payment, setPayment] = useState<"UPI" | "Card" | "COD">("UPI");
  const [coupon, setCoupon] = useState("");
  const [confirmed, setConfirmed] = useState<string | null>(null);

  const discount = coupon.toUpperCase() === "NASHIK50" ? Math.floor(total * 0.5) : 0;
  const delivery = total > 299 || total === 0 ? 0 : 30;
  const grand = total - discount + delivery;

  const checkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast.error("Please login first"); router.navigate({ to: "/login" }); return; }
    if (items.length === 0) return;
    if (!address.trim()) { toast.error("Add your delivery address"); return; }
    const order = placeOrder({
      userId: user.id, userName: user.name, items, total: grand, address, area, payment,
    });
    clear();
    setConfirmed(order.id);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="mx-auto max-w-xl px-6 py-20 text-center">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-veg/15 text-veg mb-6 animate-float">
            <Check className="h-10 w-10" />
          </div>
          <h1 className="font-display text-4xl font-bold">Order placed! 🎉</h1>
          <p className="text-muted-foreground mt-2">We're firing up the tandoor. Track it on My Orders.</p>
          <p className="text-xs text-muted-foreground mt-4">Order ID: {confirmed.slice(0, 8)}</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/orders"><Button className="bg-gradient-warm text-white rounded-full px-6">View Orders</Button></Link>
            <Link to="/explore"><Button variant="outline" className="rounded-full px-6">Order more</Button></Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="font-display text-4xl font-bold mb-8">Your Cart 🛒</h1>
        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Link to="/explore"><Button className="mt-6 bg-gradient-warm text-white rounded-full">Browse menu</Button></Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr,400px] gap-8">
            <div className="space-y-3">
              {items.map((it) => (
                <div key={it.id} className="flex items-center gap-4 rounded-2xl bg-card p-4 shadow-card">
                  {it.image && <img src={it.image} alt={it.name} className="h-16 w-16 rounded-xl object-cover" />}
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold">{it.name}</div>
                    <div className="text-xs text-muted-foreground">{it.placeName}</div>
                    <div className="text-sm font-bold mt-1">₹{it.price}</div>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border px-2 py-1">
                    <button onClick={() => updateQty(it.id, it.quantity - 1)}><Minus className="h-3 w-3" /></button>
                    <span className="w-6 text-center text-sm font-semibold">{it.quantity}</span>
                    <button onClick={() => updateQty(it.id, it.quantity + 1)}><Plus className="h-3 w-3" /></button>
                  </div>
                  <button onClick={() => removeItem(it.id)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={checkout} className="rounded-2xl bg-card p-6 shadow-card space-y-4 h-fit sticky top-24">
              <h2 className="font-display text-xl font-bold">Checkout</h2>
              <div>
                <label className="text-sm font-semibold">Delivery Address</label>
                <textarea value={address} onChange={(e) => setAddress(e.target.value)} maxLength={300}
                  className="mt-1 w-full rounded-xl border bg-background p-3 text-sm" rows={2}
                  placeholder="Flat, building, street..." required />
              </div>
              <div>
                <label className="text-sm font-semibold">Area</label>
                <select value={area} onChange={(e) => setArea(e.target.value)}
                  className="mt-1 w-full rounded-xl border bg-background h-11 px-3 text-sm">
                  {nashikLocalities.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold">Coupon</label>
                <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Try NASHIK50"
                  className="mt-1 w-full rounded-xl border bg-background h-11 px-3 text-sm" />
              </div>
              <div>
                <label className="text-sm font-semibold">Payment</label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(["UPI", "Card", "COD"] as const).map((p) => (
                    <button key={p} type="button" onClick={() => setPayment(p)}
                      className={`rounded-xl border py-2 text-sm font-medium ${payment === p ? "bg-gradient-warm text-white border-transparent" : "bg-secondary"}`}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="border-t pt-3 space-y-1 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span>₹{total}</span></div>
                {discount > 0 && <div className="flex justify-between text-veg"><span>Discount</span><span>−₹{discount}</span></div>}
                <div className="flex justify-between"><span>Delivery</span><span>{delivery === 0 ? "FREE" : `₹${delivery}`}</span></div>
                <div className="flex justify-between font-bold text-base pt-2 border-t mt-2">
                  <span>Total</span><span>₹{grand}</span>
                </div>
              </div>
              <Button type="submit" className="w-full h-12 bg-gradient-warm text-white rounded-xl">Place Order 🔥</Button>
            </form>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
