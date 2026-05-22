import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VenueCard } from "@/components/VenueCard";
import { ChatbotWidget } from "@/components/ChatbotWidget";
import { categories, type Venue } from "@/lib/venues";
import { fetchVenues } from "@/lib/venuesApi";

export const Route = createFileRoute("/venues")({
  component: VenuesPage,
  head: () => ({
    meta: [
      { title: "Browse venues — Venova" },
      { name: "description", content: "Filter by category, price, capacity. Discover verified venues with real-time availability." },
    ],
  }),
});

function VenuesPage() {
  const [cat, setCat] = useState<string>("All");
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVenues().then((v) => { setVenues(v); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const filtered = cat === "All" ? venues : venues.filter((v) => v.category === cat);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-semibold mb-2">All venues</h1>
        <p className="text-muted-foreground mb-8">Verified spaces with real-time availability and instant booking.</p>

        <div className="flex flex-wrap gap-2 mb-8">
          {["All", ...categories.map((c) => c.label)].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`text-sm px-4 py-1.5 rounded-full border transition-colors ${
                cat === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-surface border-border text-muted-foreground hover:border-primary/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-muted-foreground">Loading venues…</div>
        ) : filtered.length === 0 ? (
          <div className="text-muted-foreground">No venues in this category yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((v) => <VenueCard key={v.id} venue={v} />)}
          </div>
        )}
      </div>
      <Footer />
      <ChatbotWidget />
    </div>
  );
}
