import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/stores/auth";
import { Flame } from "lucide-react";
import { toast } from "sonner";
import heroImg from "@/assets/hero-food.jpg";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Sign up — Nashik Bites" }] }),
  component: Signup,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name too short").max(80),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(10, "Enter a valid phone").max(15),
  password: z.string().min(6, "Min 6 characters").max(72),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, { message: "Passwords don't match", path: ["confirm"] });

function Signup() {
  const router = useRouter();
  const signup = useAuth((s) => s.signup);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [loading, setLoading] = useState(false);

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    try {
      await signup(form.name, form.email, form.phone, form.password);
      toast.success(`Welcome to Nashik Bites, ${form.name}! 🎉`);
      router.navigate({ to: "/onboarding" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Create your account" subtitle="Join Nashik's tastiest community">
      <form onSubmit={handle} className="space-y-4">
        <Field id="name" label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Riya Patil" />
        <Field id="email" label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="you@nashik.com" />
        <Field id="phone" label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="+91 98XXXXXXXX" />
        <Field id="password" label="Password" type="password" value={form.password} onChange={(v) => setForm({ ...form, password: v })} />
        <Field id="confirm" label="Confirm Password" type="password" value={form.confirm} onChange={(v) => setForm({ ...form, confirm: v })} />
        <Button type="submit" disabled={loading} className="w-full h-11 bg-gradient-warm text-white shadow-warm hover:opacity-90 rounded-xl">
          {loading ? "Creating..." : "Sign Up & Continue"}
        </Button>
      </form>
      <p className="text-center text-sm text-muted-foreground mt-6">
        Already have an account? <Link to="/login" className="text-primary font-semibold">Login</Link>
      </p>
    </AuthShell>
  );
}

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:block lg:w-1/2 relative">
        <img src={heroImg} alt="Nashik food" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-tandoor/80 via-charcoal/60 to-saffron/50" />
        <div className="relative z-10 flex flex-col justify-between h-full p-12 text-cream">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-warm shadow-glow">
              <Flame className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold">Nashik Bites</span>
          </Link>
          <div>
            <h2 className="font-display text-5xl font-bold leading-tight">A taste of Nashik,<br /> in every click.</h2>
            <p className="mt-4 text-cream/80 max-w-md">From wood-fire misal at Anandvalli to vineyard pasta at Sula — discover it all.</p>
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-background">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-warm shadow-glow">
              <Flame className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold">Nashik Bites</span>
          </Link>
          <h1 className="font-display text-3xl font-bold">{title}</h1>
          <p className="text-muted-foreground mt-1 mb-8">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

function Field({ id, label, value, onChange, type = "text", placeholder = "" }: {
  id: string; label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)}
             placeholder={placeholder} className="h-11 rounded-xl" required />
    </div>
  );
}
