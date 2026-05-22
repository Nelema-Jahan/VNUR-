import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { useState, useEffect } from "react";
import { useAuth, type Role } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({ meta: [{ title: "Log in — Venova" }] }),
});

function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (user) navigate({ to: user.role === "admin" ? "/admin" : user.role === "owner" ? "/owner" : "/bookings" });
  }, [user, navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    const { error } = await login(email, password, role);
    setBusy(false);
    if (error) setErr(error);
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-primary-soft">
        <Logo />
        <div className="max-w-sm">
          <div className="text-3xl font-semibold text-primary-deep mb-3">Book smarter,<br />event better.</div>
          <p className="text-secondary-foreground/80">Find and reserve the perfect venue — powered by AI.</p>
        </div>
        <div className="space-y-2.5">
          {[["🛡","Secure booking","256-bit SSL encrypted"],["✦","AI recommendations","Personalised to your events"],["⚡","Real-time availability","Instant slot confirmation"]].map(([i, t, s]) => (
            <div key={t} className="bg-surface/70 backdrop-blur border border-primary/15 rounded-xl p-3 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary-soft border border-primary/20 text-primary flex items-center justify-center">{i}</div>
              <div>
                <div className="text-sm font-medium text-primary-deep">{t}</div>
                <div className="text-xs text-primary">{s}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center p-8 md:p-12 max-w-md w-full mx-auto">
        <div className="lg:hidden mb-6"><Logo /></div>
        <h1 className="text-2xl font-semibold mb-1">Welcome back</h1>
        <p className="text-sm text-muted-foreground mb-7">Log in to your Venova account</p>

        <form className="space-y-4" onSubmit={submit}>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="w-full h-10 border border-input rounded-md px-3 text-sm outline-none focus:border-primary bg-surface" />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required className="w-full h-10 border border-input rounded-md px-3 text-sm outline-none focus:border-primary bg-surface" />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Sign in as</label>
            <div className="grid grid-cols-3 gap-2">
              {(["user", "owner", "admin"] as Role[]).map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setRole(r)}
                  className={`rounded-md p-2.5 text-center text-xs font-medium capitalize transition-colors ${
                    role === r ? "bg-primary-soft border border-primary/30 text-primary-deep" : "bg-muted border border-transparent text-muted-foreground hover:border-border"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          {err && <div className="text-sm text-destructive bg-destructive/10 rounded-md p-2.5">{err}</div>}
          <button type="submit" disabled={busy} className="w-full h-10 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50">
            {busy ? "Signing in…" : "Log in"}
          </button>
        </form>

        <div className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account? <Link to="/signup" className="text-primary hover:underline">Sign up free</Link>
        </div>
        <div className="text-center text-xs text-muted-foreground mt-4">
          <Link to="/" className="hover:text-foreground">← Back home</Link>
        </div>
      </div>
    </div>
  );
}
