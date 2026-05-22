import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { useState } from "react";
import { useAuth, type Role } from "@/lib/auth";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
  head: () => ({ meta: [{ title: "Sign up — Venova" }] }),
});

function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    const { error } = await signup(name, email, password, role);
    setBusy(false);
    if (error) { setErr(error); return; }
    navigate({ to: role === "admin" ? "/admin" : role === "owner" ? "/owner" : "/bookings" });
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-primary-soft">
        <Logo />
        <div className="max-w-sm">
          <div className="text-3xl font-semibold text-primary-deep mb-3">Join 48,000+<br />event organisers.</div>
          <p className="text-secondary-foreground/80">Create an account and book your first venue in under 2 minutes.</p>
        </div>
        <div className="text-xs text-primary">© 2025 Venova</div>
      </div>

      <div className="flex flex-col justify-center p-8 md:p-12 max-w-md w-full mx-auto">
        <div className="lg:hidden mb-6"><Logo /></div>
        <h1 className="text-2xl font-semibold mb-1">Create your account</h1>
        <p className="text-sm text-muted-foreground mb-7">Free forever for personal bookings</p>

        <form className="space-y-4" onSubmit={submit}>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Full name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full h-10 border border-input rounded-md px-3 text-sm outline-none focus:border-primary bg-surface" placeholder="Jane Doe" />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="w-full h-10 border border-input rounded-md px-3 text-sm outline-none focus:border-primary bg-surface" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required minLength={6} className="w-full h-10 border border-input rounded-md px-3 text-sm outline-none focus:border-primary bg-surface" placeholder="At least 6 characters" />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">I am a…</label>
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
            {busy ? "Creating account…" : "Create account"}
          </button>
        </form>

        <div className="text-center text-sm text-muted-foreground mt-6">
          Already have an account? <Link to="/login" className="text-primary hover:underline">Log in</Link>
        </div>
      </div>
    </div>
  );
}
