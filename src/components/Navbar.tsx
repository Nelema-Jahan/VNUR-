import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { useAuth } from "@/lib/auth";
import { useState } from "react";

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  function go(to: string) {
    setOpen(false);
    navigate({ to });
  }

  return (
    <nav className="sticky top-0 z-40 backdrop-blur-md bg-surface/80 border-b border-border">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Logo />
        <div className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          <Link to="/venues" className="hover:text-foreground transition-colors" activeProps={{ className: "text-foreground font-medium" }}>Venues</Link>
          {user && <Link to="/bookings" className="hover:text-foreground transition-colors" activeProps={{ className: "text-foreground font-medium" }}>Bookings</Link>}
          {user?.role === "owner" && <Link to="/owner" className="hover:text-foreground transition-colors" activeProps={{ className: "text-foreground font-medium" }}>Owner</Link>}
          {user?.role === "admin" && <Link to="/admin" className="hover:text-foreground transition-colors" activeProps={{ className: "text-foreground font-medium" }}>Admin</Link>}
          {!user && <a href="#owners" className="hover:text-foreground transition-colors">For owners</a>}
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setOpen((o) => !o)}
                className="flex items-center gap-2 bg-muted hover:bg-muted/70 rounded-full pl-1 pr-3 py-1 transition-colors"
              >
                <span className="h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center justify-center">
                  {user.name.split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase()}
                </span>
                <span className="text-sm font-medium hidden sm:inline">{user.name.split(" ")[0]}</span>
                <span className="text-[10px] uppercase tracking-wide text-primary-deep bg-primary-soft rounded px-1.5 py-0.5">{user.role}</span>
              </button>
              {open && (
                <div className="absolute right-0 mt-2 w-52 bg-surface border border-border rounded-lg shadow-[var(--shadow-soft)] overflow-hidden">
                  <div className="px-3 py-2.5 border-b border-border">
                    <div className="text-sm font-medium truncate">{user.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                  </div>
                  <button onClick={() => go("/profile")} className="w-full text-left px-3 py-2 text-sm hover:bg-muted">Profile & settings</button>
                  <button onClick={() => go("/bookings")} className="w-full text-left px-3 py-2 text-sm hover:bg-muted">My bookings</button>
                  {user.role === "owner" && <button onClick={() => go("/owner")} className="w-full text-left px-3 py-2 text-sm hover:bg-muted">Owner dashboard</button>}
                  {user.role === "admin" && <button onClick={() => go("/admin")} className="w-full text-left px-3 py-2 text-sm hover:bg-muted">Admin dashboard</button>}
                  <button
                    onClick={() => { logout(); setOpen(false); navigate({ to: "/" }); }}
                    className="w-full text-left px-3 py-2 text-sm border-t border-border text-destructive hover:bg-destructive/5"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="hidden sm:inline-flex text-sm text-muted-foreground hover:text-foreground px-3 py-2 rounded-md transition-colors">Log in</Link>
              <Link to="/signup" className="text-sm bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity shadow-[var(--shadow-soft)]">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
      {/* close suppressor */}
      {open && <div className="fixed inset-0 z-[-1]" onClick={() => setOpen(false)} />}
      {/* prevent unused warning */}
      <span className="hidden">{path}</span>
    </nav>
  );
}
