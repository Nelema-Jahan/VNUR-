import { createFileRoute, redirect } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminDashboard,
  head: () => ({ meta: [{ title: "Admin — Venova" }] }),
});

type Booking = { id: string; status: string; total_price: number; event_date: string; venues?: { name: string } | null };
type Profile = { id: string; full_name: string | null; created_at: string };
type Venue = { id: string; name: string; location: string; category: string; created_at: string };

function AdminDashboard() {
  const { user } = useAuth();
  if (user!.role !== "admin") throw redirect({ to: "/bookings" });

  const [venues, setVenues] = useState<Venue[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [roles, setRoles] = useState<Record<string, string[]>>({});

  async function load() {
    const [{ data: vs }, { data: ps }, { data: bs }, { data: rs }] = await Promise.all([
      supabase.from("venues").select("id, name, location, category, created_at").order("created_at", { ascending: false }),
      supabase.from("profiles").select("id, full_name, created_at").order("created_at", { ascending: false }).limit(50),
      supabase.from("bookings").select("id, status, total_price, event_date, venues(name)").order("created_at", { ascending: false }).limit(50),
      supabase.from("user_roles").select("user_id, role"),
    ]);
    setVenues(vs ?? []);
    setProfiles(ps ?? []);
    setBookings((bs ?? []) as Booking[]);
    const rmap: Record<string, string[]> = {};
    (rs ?? []).forEach((r) => { (rmap[r.user_id] ||= []).push(r.role); });
    setRoles(rmap);
  }

  useEffect(() => { load(); }, []);

  const revenue = bookings.filter((b) => b.status === "Confirmed").reduce((s, b) => s + b.total_price, 0);
  const pendingBookings = bookings.filter((b) => b.status === "Pending");

  async function setBookingStatus(id: string, status: string) {
    await supabase.from("bookings").update({ status }).eq("id", id);
    load();
  }

  const stats = [
    [String(venues.length), "Total venues"],
    [String(profiles.length), "Users"],
    [`৳${revenue.toLocaleString()}`, "Confirmed revenue"],
    [String(pendingBookings.length), "Pending bookings"],
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-7">
          <h1 className="text-2xl font-semibold">Platform admin</h1>
          <p className="text-sm text-muted-foreground">Live data from your backend.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {stats.map(([n, l]) => (
            <div key={l} className="bg-card border border-border rounded-lg p-4">
              <div className="text-xs text-muted-foreground mb-1">{l}</div>
              <div className="text-2xl font-semibold">{n}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-lg p-5">
            <h2 className="font-medium mb-3">Pending bookings</h2>
            {pendingBookings.length === 0 && <div className="text-sm text-muted-foreground">Nothing pending.</div>}
            {pendingBookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
                <div>
                  <div className="text-sm font-medium">{b.venues?.name}</div>
                  <div className="text-xs text-muted-foreground">{b.event_date} · ৳{b.total_price.toLocaleString()}</div>
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => setBookingStatus(b.id, "Confirmed")} className="text-xs bg-success/15 text-success-foreground rounded px-2.5 py-1">Approve</button>
                  <button onClick={() => setBookingStatus(b.id, "Cancelled")} className="text-xs bg-destructive/10 text-destructive rounded px-2.5 py-1">Reject</button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-lg p-5">
            <h2 className="font-medium mb-3">Recent users ({profiles.length})</h2>
            {profiles.slice(0, 8).map((p) => {
              const r = roles[p.id]?.[0] ?? "user";
              const name = p.full_name || "Unnamed";
              return (
                <div key={p.id} className="flex items-center gap-2.5 py-2.5 border-b border-border last:border-0">
                  <div className="h-8 w-8 rounded-full bg-primary-soft text-primary text-xs font-medium flex items-center justify-center">{name.split(" ").map((s) => s[0]).slice(0, 2).join("")}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{name}</div>
                    <div className="text-xs text-muted-foreground truncate">{new Date(p.created_at).toLocaleDateString()}</div>
                  </div>
                  <span className="text-[10px] uppercase text-primary bg-primary-soft rounded px-1.5 py-0.5">{r}</span>
                </div>
              );
            })}
          </div>

          <div className="bg-card border border-border rounded-lg p-5">
            <h2 className="font-medium mb-3">All venues ({venues.length})</h2>
            {venues.slice(0, 10).map((v) => (
              <div key={v.id} className="py-2.5 border-b border-border last:border-0">
                <div className="text-sm font-medium">{v.name}</div>
                <div className="text-xs text-muted-foreground">{v.location} · {v.category}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
