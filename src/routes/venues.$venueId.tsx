import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatbotWidget } from "@/components/ChatbotWidget";
import { resolveImage } from "@/lib/venuesApi";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/venues/$venueId")({
  component: VenueDetail,
  head: ({ params }) => ({
    meta: [
      { title: `${params.venueId} — Venova` },
    ],
  }),
});

type DbVenue = {
  id: string;
  slug: string;
  name: string;
  location: string;
  category: string;
  price: number;
  capacity: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  pills: string[];
};

function VenueDetail() {
  const { venueId } = Route.useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [venue, setVenue] = useState<DbVenue | null>(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState<string>(() => new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10));
  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("18:00");
  const [guests, setGuests] = useState(120);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    supabase.from("venues").select("*").eq("slug", venueId).maybeSingle().then(({ data }) => {
      if (data) setVenue({ ...data, image: resolveImage(data.slug, data.image), pills: data.pills ?? [] });
      setLoading(false);
    });
  }, [venueId]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading…</div>;
  if (!venue) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-semibold mb-2">Venue not found</h1>
        <Link to="/venues" className="text-primary hover:underline">Browse all venues</Link>
      </div>
    </div>
  );

  const subtotal = venue.price;
  const fee = Math.round(venue.price * 0.05);
  const deposit = 2000;
  const total = subtotal + fee + deposit;

  async function reserve() {
    if (!user) { navigate({ to: "/login" }); return; }
    if (!venue) return;
    setBusy(true);
    setMsg(null);
    const { error } = await supabase.from("bookings").insert({
      user_id: user.id,
      venue_id: venue.id,
      event_date: date,
      start_time: start,
      end_time: end,
      guests,
      total_price: total,
      status: "Pending",
    });
    setBusy(false);
    if (error) { setMsg(error.message); return; }
    navigate({ to: "/bookings" });
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="text-xs text-muted-foreground mb-4">
          <Link to="/venues" className="text-primary hover:underline">Venues</Link> › <span className="text-primary">{venue.category}</span> › {venue.name}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-xl overflow-hidden h-72 md:h-96 relative">
          <img src={venue.image} alt={venue.name} className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-lg p-5">
            <h1 className="text-2xl font-semibold mb-3">{venue.name}</h1>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground mb-4">
              <span>📍 {venue.location}</span>
              <span><span className="text-warning">★</span> {venue.rating} ({venue.reviews} reviews)</span>
              <span>👥 Up to {venue.capacity} guests</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {venue.pills.map((p) => (
                <span key={p} className="bg-primary-soft text-primary-deep rounded px-2.5 py-1 text-xs">{p}</span>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-5">
            <h2 className="font-medium mb-3">About this venue</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{venue.description}</p>
          </div>
        </div>

        <div>
          <div className="bg-card border border-border rounded-lg p-5 sticky top-24">
            <div className="text-2xl font-semibold">৳{venue.price.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground mb-4">per day · All amenities included</div>
            <div className="space-y-3 mb-4">
              <div>
                <label className="block text-xs text-muted-foreground mb-1">Event date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full h-9 border border-input rounded-md px-3 text-sm bg-surface" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">Start</label>
                  <input type="time" value={start} onChange={(e) => setStart(e.target.value)} className="w-full h-9 border border-input rounded-md px-2 text-sm bg-surface" />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">End</label>
                  <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} className="w-full h-9 border border-input rounded-md px-2 text-sm bg-surface" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">Guests</label>
                <input type="number" value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full h-9 border border-input rounded-md px-3 text-sm bg-surface" />
              </div>
            </div>
            <div className="border-t border-border pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground"><span>৳{venue.price.toLocaleString()} × 1 day</span><span>৳{subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Service fee (5%)</span><span>৳{fee.toLocaleString()}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Security deposit</span><span>৳{deposit.toLocaleString()}</span></div>
              <div className="flex justify-between font-semibold pt-2"><span>Total</span><span>৳{total.toLocaleString()}</span></div>
            </div>
            {msg && <div className="mt-3 text-xs text-destructive">{msg}</div>}
            <button onClick={reserve} disabled={busy} className="mt-4 w-full h-10 bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-opacity disabled:opacity-50">
              {busy ? "Reserving…" : user ? "Reserve now" : "Log in to reserve"}
            </button>
            <div className="text-center text-[11px] text-muted-foreground mt-3">You won't be charged until confirmed</div>
          </div>
        </div>
      </div>

      <Footer />
      <ChatbotWidget />
    </div>
  );
}
