import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";

export type Role = "user" | "owner" | "admin";
export type User = { id: string; name: string; email: string; role: Role };

type AuthCtx = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string, role?: Role) => Promise<{ error?: string }>;
  signup: (name: string, email: string, password: string, role: Role) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);

async function loadProfile(userId: string, email: string): Promise<User> {
  const [{ data: profile }, { data: roles }] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", userId).maybeSingle(),
    supabase.from("user_roles").select("role").eq("user_id", userId),
  ]);
  const roleList = (roles ?? []).map((r) => r.role as Role);
  const role: Role = roleList.includes("admin") ? "admin" : roleList.includes("owner") ? "owner" : "user";
  return { id: userId, email, name: profile?.full_name || email.split("@")[0], role };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setTimeout(() => {
          loadProfile(session.user.id, session.user.email ?? "").then(setUser);
        }, 0);
      } else {
        setUser(null);
      }
    });
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) setUser(await loadProfile(session.user.id, session.user.email ?? ""));
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  async function login(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message };
  }

  async function signup(name: string, email: string, password: string, role: Role) {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: typeof window !== "undefined" ? window.location.origin : undefined,
        data: { full_name: name, role },
      },
    });
    return { error: error?.message };
  }

  async function logout() {
    await supabase.auth.signOut();
  }

  return <Ctx.Provider value={{ user, loading, login, signup, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used within AuthProvider");
  return c;
}
