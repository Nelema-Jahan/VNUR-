import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/_authenticated/profile")({
  component: ProfilePage,
  head: () => ({ meta: [{ title: "Profile — Venova" }] }),
});

function ProfilePage() {
  const { user } = useAuth();
  const [fullName, setFullName] = useState(user!.name);
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.from("profiles").select("full_name, phone").eq("id", user!.id).maybeSingle()
      .then(({ data }) => {
        if (data) {
          if (data.full_name) setFullName(data.full_name);
          if (data.phone) setPhone(data.phone);
        }
      });
  }, [user]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const { error } = await supabase
      .from("profiles")
      .update({ full_name: fullName, phone })
      .eq("id", user!.id);
    setSaving(false);
    if (error) { setError(error.message); return; }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="bg-card border border-border rounded-lg p-6 flex items-center gap-5 mb-6">
          <div className="h-16 w-16 rounded-full bg-primary-soft text-primary text-xl font-semibold flex items-center justify-center border-2 border-primary/30">
            {fullName.split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase()}
          </div>
          <div className="flex-1">
            <div className="text-xl font-semibold">{fullName}</div>
            <div className="text-sm text-muted-foreground mb-2">{user!.email}</div>
            <div className="flex gap-2">
              <span className="bg-primary-soft text-primary-deep rounded-full px-3 py-1 text-xs capitalize">{user!.role}</span>
              <span className="bg-success/15 text-success-foreground rounded-full px-3 py-1 text-xs">✓ Verified</span>
            </div>
          </div>
        </div>

        <form onSubmit={save} className="bg-card border border-border rounded-lg p-5 max-w-xl">
          <h2 className="font-medium border-b border-border pb-3 mb-4">Personal info</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Full name</label>
              <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full h-9 border border-input rounded-md px-3 text-sm bg-surface" />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Email address</label>
              <input value={user!.email} disabled className="w-full h-9 border border-input rounded-md px-3 text-sm bg-muted/40 text-muted-foreground" />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+880 1700 000 000" className="w-full h-9 border border-input rounded-md px-3 text-sm bg-surface" />
            </div>
          </div>
          {error && <div className="mt-3 text-xs text-destructive">{error}</div>}
          <button disabled={saving} className="mt-4 bg-primary text-primary-foreground rounded-md px-5 py-2 text-sm font-medium disabled:opacity-50">
            {saving ? "Saving…" : saved ? "✓ Saved" : "Save changes"}
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
}
