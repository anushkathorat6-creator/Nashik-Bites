import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/stores/auth";
import { toast } from "sonner";
import { AuthShell } from "./signup";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — Nashik Bites" }] }),
  component: Login,
});

function Login() {
  const router = useRouter();
  const login = useAuth((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      const u = useAuth.getState().user;
      toast.success(`Welcome back, ${u?.name}! 🍴`);
      router.navigate({ to: u?.isAdmin ? "/admin" : "/dashboard" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to continue your Nashik journey">
      <form onSubmit={handle} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                 placeholder="you@nashik.com" className="h-11 rounded-xl" required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                 className="h-11 rounded-xl" required />
        </div>
        <Button type="submit" disabled={loading} className="w-full h-11 bg-gradient-warm text-white shadow-warm hover:opacity-90 rounded-xl">
          {loading ? "Signing in..." : "Login"}
        </Button>
      </form>
      <div className="mt-4 rounded-xl border border-dashed border-border p-3 text-xs text-muted-foreground">
        <strong>Admin demo:</strong> admin@gmail.com / password1
      </div>
      <p className="text-center text-sm text-muted-foreground mt-6">
        New here? <Link to="/signup" className="text-primary font-semibold">Create an account</Link>
      </p>
    </AuthShell>
  );
}
