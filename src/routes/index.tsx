import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatbotWidget } from "@/components/ChatbotWidget";
import { VenueCard } from "@/components/VenueCard";
import { venues, categories } from "@/lib/venues";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Venova — AI-powered venue booking portal" },
      { name: "description", content: "Discover and book wedding halls, conference rooms, rooftops & more. Real-time availability, AI recommendations, instant confirmation." },
      { property: "og:title", content: "Venova — AI-powered venue booking" },
      { property: "og:description", content: "Find the perfect venue for every occasion." },
    ],
  }),
});

function Index() {
  const [q, setQ] = useState("");
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 opacity-40 pointer-events-none"
             style={{ background: "radial-gradient(60% 50% at 50% 0%, oklch(0.95 0.05 285) 0%, transparent 70%)" }} />
        <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-surface border border-primary/20 rounded-full px-4 py-1.5 text-xs text-primary mb-7 shadow-sm">
            ✦ AI-powered recommendations
          </div>
          <h1 className="text-5xl md:text-6xl font-semibold text-primary-deep leading-[1.1] mb-5">
            Find the perfect <span className="text-primary">venue</span><br />
            for every occasion
          </h1>
          <p className="text-base text-secondary-foreground/80 max-w-xl mx-auto mb-10 leading-relaxed">
            Browse hundreds of wedding halls, conference rooms, rooftops & more —
            book in minutes with real-time availability.
          </p>

          <div className="bg-surface border border-primary/20 rounded-xl p-2 pl-5 max-w-2xl mx-auto flex items-center gap-2 shadow-[var(--shadow-soft)]">
            <span className="text-muted-foreground">⌕</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Wedding hall, conference room, rooftop…"
              className="flex-1 bg-transparent outline-none text-sm py-2"
            />
            <div className="hidden sm:block h-5 w-px bg-border" />
            <select className="hidden sm:block bg-transparent text-sm text-muted-foreground outline-none cursor-pointer">
              <option>Dhaka</option><option>Chittagong</option><option>Sylhet</option>
            </select>
            <Link to="/venues" className="bg-primary text-primary-foreground rounded-md px-5 py-2 text-sm font-medium flex items-center gap-1.5 hover:opacity-90 transition-opacity">
              Search
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 justify-center mt-6">
            {categories.map((c) => (
              <span key={c.label} className="bg-surface/70 backdrop-blur border border-primary/20 rounded-full px-3.5 py-1.5 text-xs text-primary">
                {c.icon} {c.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-surface">
        <div className="max-w-5xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ["1,200+", "Verified venues"],
            ["48k+", "Bookings made"],
            ["98%", "Satisfaction rate"],
            ["24/7", "AI support"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="text-2xl font-semibold text-foreground">{n}</div>
              <div className="text-xs text-muted-foreground mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-6 py-14">
        <h2 className="text-lg font-medium mb-5">Browse by category</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-10">
          {categories.map((c) => (
            <button key={c.label} className="bg-muted border border-border rounded-lg p-5 text-center hover:border-primary/40 hover:-translate-y-0.5 transition-all">
              <div className="text-2xl text-primary mb-2">{c.icon}</div>
              <div className="text-xs text-muted-foreground">{c.label}</div>
            </button>
          ))}
        </div>

        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-lg font-medium">Popular venues</h2>
          <Link to="/venues" className="text-sm text-primary hover:underline">See all →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {venues.slice(0, 3).map((v) => (
            <VenueCard key={v.id} venue={v} />
          ))}
        </div>
      </section>

      {/* AI Banner */}
      <section className="max-w-7xl mx-auto px-6 pb-10">
        <div className="rounded-2xl p-7 md:p-8 flex flex-col md:flex-row items-center gap-5 text-white shadow-[var(--shadow-glow)]"
             style={{ background: "var(--gradient-brand)" }}>
          <div className="h-14 w-14 rounded-xl bg-white/15 flex items-center justify-center text-3xl shrink-0">✦</div>
          <div className="flex-1 w-full">
            <h3 className="text-lg font-medium mb-1">AI venue assistant</h3>
            <p className="text-sm text-white/70 mb-4">Describe your event in plain language — our AI finds the best matches instantly.</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                placeholder="I need a wedding hall for 300 guests under ৳50,000 in Dhaka…"
                className="flex-1 bg-white/10 border border-white/20 rounded-md px-4 py-2.5 text-sm placeholder:text-white/40 outline-none focus:bg-white/15"
              />
              <button className="bg-white text-primary rounded-md px-5 py-2.5 text-sm font-medium hover:bg-white/90 transition-colors">
                Ask AI ↗
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatbotWidget />
    </div>
  );
}
