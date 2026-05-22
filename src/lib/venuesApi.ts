import { supabase } from "@/integrations/supabase/client";
import ballroom from "@/assets/venue-ballroom.jpg";
import conference from "@/assets/venue-conference.jpg";
import rooftop from "@/assets/venue-rooftop.jpg";
import garden from "@/assets/venue-garden.jpg";
import type { Venue } from "@/lib/venues";

const slugImage: Record<string, string> = {
  "grand-ballroom": ballroom,
  "skyview": conference,
  "altitude-rooftop": rooftop,
  "emerald-gardens": garden,
};

export function resolveImage(slug: string, fallback: string) {
  return slugImage[slug] || fallback;
}

export async function fetchVenues(): Promise<Venue[]> {
  const { data, error } = await supabase.from("venues").select("*").order("created_at");
  if (error) throw error;
  return (data ?? []).map((v) => ({
    id: v.slug,
    name: v.name,
    location: v.location,
    category: v.category,
    price: v.price,
    rating: Number(v.rating),
    reviews: v.reviews,
    capacity: v.capacity,
    image: resolveImage(v.slug, v.image),
    badge: v.badge ?? "",
    pills: v.pills ?? [],
    description: v.description,
  }));
}

export async function fetchVenueBySlug(slug: string) {
  const { data, error } = await supabase.from("venues").select("*").eq("slug", slug).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return { dbId: data.id, ...data, image: resolveImage(data.slug, data.image) };
}
