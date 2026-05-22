import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { resolveImage } from "@/lib/venuesApi";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/_authenticated/owner")({
  component: OwnerDashboard,
  head: () => ({ meta: [{ title: "Owner dashboard — Venova" }] }),
});

type Venue = { id: string; slug: string; name: string; location: string; price: number; rating: number; image: string };
type Booking = { id: string; event_date: string; status: string; total_price: number; guests: number; venue_id: string; user_id: string; venues?: { name: string } | null; profiles?: { full_name: string | null } | null };

function OwnerDashboard() {
  const { user } = useAuth();
  if (user!.role !== "owner" && user!.role !== "admin") throw redirect({ to: "/bookings" });

  const [venues, setVenues] = useState<Venue[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showAdd, setShowAdd] = useState(false);

  async function load() {
    const { data: vs } = await supabase
      .from("venues")
      .select("id, slug, name, location, price, rating, image")
      .eq("owner_id", user!.id)
      .order("created_at", { ascending: false });
    const list = (vs ?? []).map((v) => ({ ...v, image: resolveImage(v.slug, v.image) }));
    setVenues(list);

    if (list.length) {
      const ids = list.map((v) => v.id);
      const { data: bs } = await supabase
        .from("bookings")
        .select("id, event_date, status, total_price, guests, venue_id, user_id, venues(name)")
        .in("venue_id", ids)
        .order("event_date", { ascending: false })
        .limit(20);
      // load profile names separately
      const userIds = Array.from(new Set((bs ?? []).map((b) => b.user_id)));
      const profileMap: Record<string, string> = {};
      if (userIds.length) {
        const { data: ps } = await supabase.from("profiles").select("id, full_name").in("id", userIds);
        (ps ?? []).forEach((p) => { profileMap[p.id] = p.full_name ?? ""; });
      }
      setBookings((bs ?? []).map((b) => ({ ...b, profiles: { full_name: profileMap[b.user_id] ?? "Guest" } })) as Booking[]);
    } else {
      setBookings([]);
    }
  }

  useEffect(() => { load(); }, [user]);

  const revenue = bookings.filter((b) => b.status !== "Cancelled").reduce((s, b) => s + b.total_price, 0);
  const pending = bookings.filter((b) => b.status === "Pending").length;
  const confirmed = bookings.filter((b) => b.status === "Confirmed").length;

  async function updateStatus(id: string, status: string) {
    await supabase.from("bookings").update({ status }).eq("id", id);
    load();
  }

  const stats = [
    [`৳${revenue.toLocaleString()}`, "Revenue", "", ""],
    [String(bookings.length), "Bookings", "", ""],
    [String(confirmed), "Confirmed", "", ""],
    [String(pending), "Pending", "", ""],
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-end justify-between mb-7">
          <div>
            <h1 className="text-2xl font-semibold">Owner dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome back, {user!.name.split(" ")[0]}</p>
          </div>
          <button onClick={() => setShowAdd(true)} className="bg-primary text-primary-foreground rounded-md px-4 py-2 text-sm font-medium">+ Add venue</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {stats.map(([n, l]) => (
            <div key={l} className="bg-card border border-border rounded-lg p-4">
              <div className="text-xs text-muted-foreground mb-1">{l}</div>
              <div className="text-2xl font-semibold">{n}</div>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-lg p-5 mb-4">
          <h2 className="font-medium mb-4">Recent bookings</h2>
          {bookings.length === 0 && <div className="text-sm text-muted-foreground">No bookings yet for your venues.</div>}
          <div className="space-y-2">
            {bookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <div className="text-sm font-medium">{b.profiles?.full_name || "Guest"}</div>
                  <div className="text-xs text-muted-foreground">{b.venues?.name} · {b.event_date} · {b.guests} guests · ৳{b.total_price.toLocaleString()}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] px-2 py-0.5 rounded-full ${
                    b.status === "Confirmed" ? "bg-success/15 text-success-foreground" :
                    b.status === "Pending" ? "bg-warning/20 text-warning-foreground" :
                    "bg-destructive/10 text-destructive"
                  }`}>{b.status}</span>
                  {b.status === "Pending" && (
                    <>
                      <button onClick={() => updateStatus(b.id, "Confirmed")} className="text-[11px] bg-success/15 text-success-foreground rounded px-2 py-0.5">Confirm</button>
                      <button onClick={() => updateStatus(b.id, "Cancelled")} className="text-[11px] bg-destructive/10 text-destructive rounded px-2 py-0.5">Reject</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-5">
          <h2 className="font-medium mb-4">Your venues ({venues.length})</h2>
          {venues.length === 0 && <div className="text-sm text-muted-foreground">You haven't added any venues yet.</div>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {venues.map((v) => (
              <Link key={v.id} to="/venues/$venueId" params={{ venueId: v.slug }} className="flex gap-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                <img src={v.image} alt="" className="w-20 h-16 object-cover rounded" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{v.name}</div>
                  <div className="text-xs text-muted-foreground">{v.location}</div>
                  <div className="text-xs mt-1"><span className="text-warning">★</span> {v.rating} · ৳{v.price.toLocaleString()}/day</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      {showAdd && <AddVenueModal onClose={() => setShowAdd(false)} onSaved={() => { setShowAdd(false); load(); }} ownerId={user!.id} />}
      <Footer />
    </div>
  );
}

function AddVenueModal({ onClose, onSaved, ownerId }: { onClose: () => void; onSaved: () => void; ownerId: string }) {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("Wedding");
  const [price, setPrice] = useState(50000);
  const [capacity, setCapacity] = useState(200);
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Math.random().toString(36).slice(2, 6);
    const { error } = await supabase.from("venues").insert({
      owner_id: ownerId, slug, name, location, category, price, capacity, description,
      image: "", pills: [], rating: 4.5, reviews: 0,
    });
    setBusy(false);
    if (error) { setError(error.message); return; }
    onSaved();
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <form onClick={(e) => e.stopPropagation()} onSubmit={submit} className="bg-card border border-border rounded-lg p-6 w-full max-w-md space-y-3">
        <h2 className="text-lg font-semibold">Add venue</h2>
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full h-9 border border-input rounded-md px-3 text-sm bg-surface" />
        <input required value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location (e.g. Gulshan, Dhaka)" className="w-full h-9 border border-input rounded-md px-3 text-sm bg-surface" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full h-9 border border-input rounded-md px-3 text-sm bg-surface">
          {["Wedding", "Conference", "Rooftop", "Garden", "Auditorium"].map((c) => <option key={c}>{c}</option>)}
        </select>
        <div className="grid grid-cols-2 gap-2">
          <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} placeholder="Price/day (৳)" className="h-9 border border-input rounded-md px-3 text-sm bg-surface" />
          <input type="number" value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} placeholder="Capacity" className="h-9 border border-input rounded-md px-3 text-sm bg-surface" />
        </div>
        <textarea required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" className="w-full h-24 border border-input rounded-md px-3 py-2 text-sm bg-surface" />
        {error && <div className="text-xs text-destructive">{error}</div>}
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-md border border-border">Cancel</button>
          <button disabled={busy} className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground disabled:opacity-50">{busy ? "Saving…" : "Add venue"}</button>
        </div>
      </form>
    </div>
  );
}
