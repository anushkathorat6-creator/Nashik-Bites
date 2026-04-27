import { createFileRoute, redirect, Link, useRouter } from "@tanstack/react-router";
import { Navbar, Footer } from "@/components/Navbar";
import { useAuth } from "@/stores/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cuisines } from "@/data/nashik";
import { useState } from "react";
import { toast } from "sonner";
import { Package, Calendar, LogOut } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — Nashik Bites" }] }),
  beforeLoad: () => { if (!useAuth.getState().user) throw redirect({ to: "/login" }); },
  component: Profile,
});

function Profile() {
  const user = useAuth((s) => s.user)!;
  const updateProfile = useAuth((s) => s.updateProfile);
  const setPreferences = useAuth((s) => s.setPreferences);
  const logout = useAuth((s) => s.logout);
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [prefs, setPrefs] = useState<string[]>(user.preferences);

  const save = () => {
    updateProfile({ name, phone });
    setPreferences(prefs);
    toast.success("Profile updated");
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-3xl px-6 py-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-16 w-16 rounded-2xl bg-gradient-warm flex items-center justify-center text-white font-display text-2xl font-bold shadow-warm">
            {user.name[0]?.toUpperCase()}
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold">{user.name}</h1>
            <p className="text-muted-foreground text-sm">{user.email}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mb-8">
          <Link to="/orders" className="rounded-2xl bg-card p-5 shadow-card hover-lift flex items-center gap-3">
            <Package className="h-6 w-6 text-primary" />
            <div><div className="font-semibold">My Orders</div><div className="text-xs text-muted-foreground">Track & reorder</div></div>
          </Link>
          <Link to="/reservations" className="rounded-2xl bg-card p-5 shadow-card hover-lift flex items-center gap-3">
            <Calendar className="h-6 w-6 text-primary" />
            <div><div className="font-semibold">My Reservations</div><div className="text-xs text-muted-foreground">Upcoming tables</div></div>
          </Link>
        </div>

        <div className="rounded-2xl bg-card p-6 shadow-card space-y-4">
          <h2 className="font-display text-xl font-bold">Edit Profile</h2>
          <div><Label>Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 h-11 rounded-xl" /></div>
          <div><Label>Phone</Label><Input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 h-11 rounded-xl" /></div>
          <div>
            <Label>Cuisine Preferences</Label>
            <div className="mt-2 flex flex-wrap gap-2">
              {cuisines.map((c) => {
                const active = prefs.includes(c);
                return (
                  <button key={c} type="button" onClick={() => setPrefs(active ? prefs.filter((x) => x !== c) : [...prefs, c])}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium ${active ? "bg-gradient-warm text-white border-transparent" : "bg-secondary"}`}>
                    {c}
                  </button>
                );
              })}
            </div>
          </div>
          <Button onClick={save} className="bg-gradient-warm text-white rounded-xl">Save changes</Button>
        </div>

        <button onClick={() => { logout(); router.navigate({ to: "/" }); }}
          className="mt-6 w-full rounded-xl border border-destructive/30 text-destructive py-3 font-semibold hover:bg-destructive/5 flex items-center justify-center gap-2">
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>
      <Footer />
    </div>
  );
}
