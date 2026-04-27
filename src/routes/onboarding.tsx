import { createFileRoute, useRouter, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/stores/auth";
import { cuisines } from "@/data/nashik";
import { Flame, Utensils, Calendar, Compass, Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [{ title: "Your Preferences — Nashik Bites" }] }),
  beforeLoad: () => {
    const u = useAuth.getState().user;
    if (!u) throw redirect({ to: "/login" });
  },
  component: Onboarding,
});

function Onboarding() {
  const router = useRouter();
  const setPreferences = useAuth((s) => s.setPreferences);
  const user = useAuth((s) => s.user);
  const [selected, setSelected] = useState<string[]>(user?.preferences ?? []);
  const [intent, setIntent] = useState<"order" | "reserve" | "explore">();

  const toggle = (c: string) =>
    setSelected((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));

  const finish = () => {
    if (selected.length === 0) {
      toast.error("Pick at least one cuisine you love!");
      return;
    }
    setPreferences(selected, intent);
    toast.success("Preferences saved! Welcome to your Nashik 🌶️");
    router.navigate({ to: "/dashboard" });
  };

  const intents = [
    { key: "order" as const, icon: Flame, title: "Order Food", desc: "Hot from kitchen to door" },
    { key: "reserve" as const, icon: Calendar, title: "Reserve Table", desc: "Plan your night out" },
    { key: "explore" as const, icon: Compass, title: "Explore", desc: "Just browsing for now" },
  ];

  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-warm shadow-glow mb-4">
            <Utensils className="h-6 w-6 text-white" />
          </div>
          <h1 className="font-display text-4xl font-bold">Hey {user?.name?.split(" ")[0]} 👋</h1>
          <p className="text-muted-foreground mt-2">Let's personalize your Nashik feed.</p>
        </div>

        <div className="rounded-3xl bg-card shadow-card p-8">
          <h2 className="font-display text-2xl font-bold mb-1">What cuisines do you love?</h2>
          <p className="text-sm text-muted-foreground mb-5">Pick all that apply</p>
          <div className="flex flex-wrap gap-2 mb-10">
            {cuisines.map((c) => {
              const active = selected.includes(c);
              return (
                <button key={c} onClick={() => toggle(c)} type="button"
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? "bg-gradient-warm text-white border-transparent shadow-warm"
                      : "bg-secondary border-border hover:border-primary/40"
                  }`}>
                  {active && <Check className="inline h-3.5 w-3.5 mr-1" />}
                  {c}
                </button>
              );
            })}
          </div>

          <h2 className="font-display text-2xl font-bold mb-1">What brings you here?</h2>
          <p className="text-sm text-muted-foreground mb-5">Pick your vibe</p>
          <div className="grid sm:grid-cols-3 gap-3 mb-8">
            {intents.map((i) => {
              const active = intent === i.key;
              const Icon = i.icon;
              return (
                <button key={i.key} type="button" onClick={() => setIntent(i.key)}
                  className={`rounded-2xl border-2 p-5 text-left transition-all ${
                    active ? "border-primary bg-primary/5 shadow-warm" : "border-border hover:border-primary/40"
                  }`}>
                  <Icon className={`h-6 w-6 mb-2 ${active ? "text-primary" : "text-muted-foreground"}`} />
                  <div className="font-semibold">{i.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{i.desc}</div>
                </button>
              );
            })}
          </div>

          <Button onClick={finish} className="w-full h-12 bg-gradient-warm text-white shadow-warm rounded-xl text-base">
            Take me to my Nashik →
          </Button>
        </div>
      </div>
    </div>
  );
}
