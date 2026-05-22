import ballroom from "@/assets/venue-ballroom.jpg";
import conference from "@/assets/venue-conference.jpg";
import rooftop from "@/assets/venue-rooftop.jpg";
import garden from "@/assets/venue-garden.jpg";

export type Venue = {
  id: string;
  name: string;
  location: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  capacity: number;
  image: string;
  badge: string;
  pills: string[];
  description: string;
};

export const venues: Venue[] = [
  {
    id: "grand-ballroom",
    name: "Grand Ballroom",
    location: "Gulshan, Dhaka",
    category: "Wedding",
    price: 45000,
    rating: 4.9,
    reviews: 128,
    capacity: 350,
    image: ballroom,
    badge: "⭐ Top rated",
    pills: ["AC", "Catering", "Stage", "Parking"],
    description:
      "An iconic ballroom featuring crystal chandeliers, marble flooring, and an in-house catering team. Perfect for grand weddings and gala dinners.",
  },
  {
    id: "skyview",
    name: "SkyView Conference Centre",
    location: "Banani, Dhaka",
    category: "Conference",
    price: 12000,
    rating: 4.7,
    reviews: 84,
    capacity: 150,
    image: conference,
    badge: "🏢 Conference",
    pills: ["WiFi", "Projector", "AC"],
    description:
      "Floor-to-ceiling windows, modular layouts, and top-tier AV equipment. Ideal for corporate summits, seminars, and product launches.",
  },
  {
    id: "altitude-rooftop",
    name: "Altitude Rooftop Cafe",
    location: "Dhanmondi, Dhaka",
    category: "Rooftop",
    price: 8500,
    rating: 4.8,
    reviews: 61,
    capacity: 80,
    image: rooftop,
    badge: "🌅 Rooftop",
    pills: ["Outdoor", "WiFi", "Bar"],
    description:
      "Sunset skyline views, string lights, and a craft cocktail bar. The perfect intimate spot for birthdays and casual mixers.",
  },
  {
    id: "emerald-gardens",
    name: "Emerald Gardens",
    location: "Banani, Dhaka",
    category: "Wedding",
    price: 38000,
    rating: 4.7,
    reviews: 92,
    capacity: 320,
    image: garden,
    badge: "🌿 Garden",
    pills: ["Outdoor", "Catering", "Lighting"],
    description:
      "Lush outdoor garden venue with fairy-light canopies, flexible seating, and dedicated event coordinators.",
  },
];

export const categories = [
  { icon: "♥", label: "Wedding" },
  { icon: "▣", label: "Conference" },
  { icon: "✦", label: "Birthday" },
  { icon: "▲", label: "Rooftop" },
  { icon: "◉", label: "Auditorium" },
  { icon: "◆", label: "Sports" },
];
