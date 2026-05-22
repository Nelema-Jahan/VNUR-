import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatbotWidget } from "@/components/ChatbotWidget";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { resolveImage } from "@/lib/venuesApi";

export const Route = createFileRoute("/_authenticated/bookings")({
  component: BookingsPage,
  head: () => ({ meta: [{ title: "My bookings — Venova" }] }),
});

const TABS = ["All", "Pending", "Confirmed", "Completed", "Cancelled"] as const;

const statusStyles: Record<string, string> = {
  Confirmed: "bg-success/15 text-success-foreground",
  Pending: "bg-warning/20 text-warning-foreground",
  Completed: "bg-primary-soft text-primary-deep",
  Cancelled: "bg-destructive/10 text-destructive",
};

type Row = {
  id: string;
  event_date: string;
  start_time: string;
  end_time: string;
  guests: number;
  total_price: number;
  status: string;
  venues: { name: string; location: string; slug: string; image: string } | null;
};

function BookingsPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("bookings")
      .select("id,event_date,start_time,end_time,guests,total_price,status,venues(name,location,slug,image)")
      .eq("user_id", user.id)
      .order("event_date", { ascending: false })
      .then(({ data }) => {
        setRows((data as unknown as Row[]) ?? []);
        setLoading(false);
      });
  }, [user]);

  const filtered = tab === "All" ? rows : rows.filter((b) => b.status === tab);
  const totalSpent = rows.filter((r) => r.status !== "Cancelled").reduce((s, r) => s + r.total_price, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">My bookings</h1>
          <Link to="/venues" className="bg-primary text-primary-foreground rounded-md px-4 py-2 text-sm font-medium">+ New booking</Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-7">
          {[
            [String(rows.length), "Total", "text-foreground"],
            [String(rows.filter((r) => r.status === "Confirmed").length), "Confirmed", "text-success-foreground"],
            [String(rows.filter((r) => r.status === "Pending").length), "Pending", "text-warning-foreground"],
            [`৳${totalSpent.toLocaleString()}`, "Total spent", "text-primary"],
          ].map(([n, l, c]) => (
            <div key={l} className="bg-muted rounded-lg p-4 text-center">
              <div className={`text-xl font-semibold ${c}`}>{n}</div>
              <div className="text-xs text-muted-foreground mt-1">{l}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-1 border-b border-border mb-5 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`text-sm px-4 py-2 -mb-px border-b-2 transition-colors whitespace-nowrap ${
                tab === t ? "border-primary text-primary font-medium" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-muted-foreground">Loading…</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            No bookings yet. <Link to="/venues" className="text-primary hover:underline">Browse venues</Link> to make your first reservation.
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((b) => (
              <div key={b.id} className="bg-card border border-border rounded-lg p-4 grid grid-cols-[64px_1fr_auto] gap-4 items-center">
                <img src={b.venues ? resolveImage(b.venues.slug, b.venues.image) : ""} alt="" className="w-16 h-12 object-cover rounded-md" />
                <div className="min-w-0">
                  <div className="font-medium mb-1">{b.venues?.name ?? "Venue"}</div>
                  <div className="text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
                    <span>📅 {b.event_date}</span>
                    <span>🕐 {b.start_time} – {b.end_time}</span>
                    <span>📍 {b.venues?.location}</span>
                    <span>👥 {b.guests} guests</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <div className="font-medium">৳{b.total_price.toLocaleString()}</div>
                  <div className={`text-[11px] px-2.5 py-0.5 rounded-full font-medium ${statusStyles[b.status] ?? "bg-muted"}`}>{b.status}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
      <ChatbotWidget />
    </div>
  );
}
