import { Link, useRouter } from "@tanstack/react-router";
import { ShoppingBag, MapPin, User as UserIcon, LogOut, Menu, X, Flame } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/stores/cart";
import { useAuth } from "@/stores/auth";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const count = useCart((s) => s.count());
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/explore", label: "Explore" },
    { to: "/map", label: "Map" },
    ...(user ? [{ to: "/dashboard", label: "Home" }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 glass border-b border-border/50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-warm shadow-glow">
            <Flame className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">
            Nashik <span className="text-gradient-warm">Bites</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/cart" className="relative rounded-full p-2 hover:bg-muted transition-colors">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground animate-float">
                {count}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/profile" className="rounded-full p-2 hover:bg-muted">
                <UserIcon className="h-5 w-5" />
              </Link>
              <Button variant="ghost" size="sm" onClick={() => { logout(); router.navigate({ to: "/" }); }}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link to="/signup">
                <Button size="sm" className="bg-gradient-warm text-white shadow-warm hover:opacity-90">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur">
          <div className="flex flex-col gap-1 p-4">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">
                {l.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link to="/profile" onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Profile</Link>
                <Link to="/orders" onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">My Orders</Link>
                <Link to="/reservations" onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">My Reservations</Link>
                <button onClick={() => { logout(); setOpen(false); router.navigate({ to: "/" }); }}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-muted">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Login</Link>
                <Link to="/signup" onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium bg-gradient-warm text-white">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-warm">
              <Flame className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-lg font-bold">Nashik Bites</span>
          </div>
          <p className="text-sm text-cream/70">Nashik's finest food, at your fingertips.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-cream">Discover</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li><Link to="/explore">Restaurants</Link></li>
            <li><Link to="/explore">Cafes</Link></li>
            <li><Link to="/explore">Hotels</Link></li>
            <li><Link to="/map">Map</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-cream">Account</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Sign up</Link></li>
            <li><Link to="/profile">Profile</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-cream">Nashik, Maharashtra</h4>
          <p className="text-sm text-cream/70 flex items-start gap-2">
            <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
            Serving 13+ localities across Nashik city
          </p>
        </div>
      </div>
      <div className="border-t border-cream/10 py-4 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Nashik Bites — Made with 🔥 in Nashik
      </div>
    </footer>
  );
}
