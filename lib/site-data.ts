import {
  BadgeCheck,
  Clock3,
  CreditCard,
  Headphones,
  MapPinned,
  Route,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  WalletCards,
} from "lucide-react";

import type {
  Advantage,
  Destination,
  FAQ,
  NavItem,
  Statistic,
  Testimonial,
  TourPackage,
  Hero,
} from "@/types/site";


export const siteConfig = {
  name: "Eagle Tour & Travel",
  legalName: "Eagle Tour And Travel",
  description:
    "Premium Lombok tour operator for private trips, Gili Island escapes, Mount Rinjani experiences, and custom Indonesia travel packages.",
  url: "https://eagletourandtravel.com",
  whatsappNumber: "6282339034554",
  email: "booking@eagletourandtravel.com",
  phone: "+62 812-3907-7820",
  address: "Gili trawangan, Gili Indah, Kec. Pemenang, Kabupaten Lombok Utara, Nusa Tenggara Bar. 83350",
  mapsURL : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3947.593966312635!2d116.041688!3d-8.3430786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcddfe8084668d9%3A0x4b72c101866ac8a8!2sEagle%20tour%20and%20travel!5e0!3m2!1sid!2sid!4v1780246161385!5m2!1sid!2sid",
  socials: {
    instagram: "https://www.instagram.com/eagletourtravel",
    facebook: "https://www.facebook.com/eagletourtravel",
    tiktok: "https://www.tiktok.com/@eagletourtravel",
    youtube: "https://www.youtube.com/@eagletourtravel",
  },
};

export const navItems: NavItem[] = [
  { label: "Packages", href: "#packages" },
  { label: "Destinations", href: "#destinations" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const statistics: Statistic[] = [
  { value: "12+", label: "Years guiding Lombok trips" },
  { value: "3.8k+", label: "Travelers hosted" },
  { value: "4.9/5", label: "Average guest rating" },
  { value: "24/7", label: "Travel support" },
];

export const trustSignals = [
  { label: "Licensed Tour Operator", icon: BadgeCheck },
  { label: "Secure Booking", icon: ShieldCheck },
  { label: "Local Expert Guide", icon: MapPinned },
  { label: "Best Price Guarantee", icon: WalletCards },
];

const imageBase =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=";





export const hero: Hero = {
  image:"assets/logo.webp",
}

export const tourPackages: TourPackage[] = [
  {
    title: "Gili Islands Private Escape",
    duration: "Full day",
    price: "From USD 95 / person",
    image:
      "assets/Gili_Island.webp",
    alt: "Clear tropical water for a private Gili Islands boat tour",
    highlights: ["Private boat", "Turtle snorkeling", "Gili Trawangan, Meno, Air"],
    bookingMessage: "Hi Eagle Tour, I want to book the Gili Islands Private Escape.",
  },
  {
    title: "Mount Rinjani Soft Trek",
    duration: "2 days 1 night",
    price: "From USD 185 / person",
    image:
      "assets/Mount_Rinjani.webp",
    alt: "Mountain trekking landscape for a Mount Rinjani tour",
    highlights: ["Licensed guide", "Camping gear", "Sunrise viewpoint"],
    bookingMessage: "Hi Eagle Tour, I want a quote for the Mount Rinjani Soft Trek.",
  },
  {
    title: "South Lombok Beach Trail",
    duration: "Full day",
    price: "From USD 75 / person",
    image:
      "https://images.unsplash.com/photo-1520454974749-611b7248ffdb?auto=format&fit=crop&w=1200&q=80",
    alt: "White sand beach for a South Lombok private tour",
    highlights: ["Mandalika coast", "Hidden beaches", "Private transport"],
    bookingMessage: "Hi Eagle Tour, I want to book the South Lombok Beach Trail.",
  },
  {
    title: "Culture & Waterfall Journey",
    duration: "Full day",
    price: "From USD 69 / person",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    alt: "Lush waterfall and local culture experience in Lombok",
    highlights: ["Sasak village", "Tiu Kelep waterfall", "Local lunch"],
    bookingMessage: "Hi Eagle Tour, I want details for the Culture and Waterfall Journey.",
  },
  {
    title: "Luxury Lombok Honeymoon",
    duration: "4 days 3 nights",
    price: "From USD 420 / couple",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
    alt: "Luxury coastal escape for a Lombok honeymoon package",
    highlights: ["Private driver", "Romantic dinner", "Flexible itinerary"],
    bookingMessage: "Hi Eagle Tour, I want a honeymoon quote for Lombok.",
  },
  {
    title: "Komodo & Flores Extension",
    duration: "3 days 2 nights",
    price: "From USD 560 / person",
    image:
      "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=80",
    alt: "Island-hopping route for an Indonesia tour package extension",
    highlights: ["Flight support", "Boat cabin", "Pink Beach stop"],
    bookingMessage: "Hi Eagle Tour, I want a quote for Komodo and Flores Extension.",
  },
];

export const destinations: Destination[] = [
  {
    name: "Gili Islands",
    description: "Snorkeling, island cafes, turtle points, and clear water boat days.",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    alt: "Tropical island water at the Gili Islands",
  },
  {
    name: "Kuta Mandalika",
    description: "Lombok's scenic south coast with surf beaches and viewpoint routes.",
    image: `${imageBase}1200&q=80`,
    alt: "Blue water beach on the South Lombok coast",
  },
  {
    name: "Mount Rinjani",
    description: "Guided volcano experiences from soft scenic walks to summit treks.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
    alt: "Mountain landscape for a Mount Rinjani tour",
  },
  {
    name: "Tiu Kelep Waterfall",
    description: "A lush northern Lombok waterfall route with local guide support.",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80",
    alt: "Waterfall surrounded by green tropical forest",
  },
  {
    name: "Pink Beach",
    description: "Remote sands, snorkeling stops, and quiet boat exploration.",
    image:
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=1200&q=80",
    alt: "Remote beach for a Pink Beach Lombok trip",
  },
  {
    name: "Sade Village",
    description: "Meet Sasak culture through weaving, architecture, and local stories.",
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=80",
    alt: "Local cultural travel experience in Indonesia",
  },
];

export const advantages: Advantage[] = [
  {
    title: "Licensed Operator",
    description: "Tours are handled by an accountable local team with clear booking terms.",
    icon: BadgeCheck,
  },
  {
    title: "Local Experts",
    description: "Guides know the safest routes, best timing, and quieter photo stops.",
    icon: MapPinned,
  },
  {
    title: "Private Tours",
    description: "Most packages can be adjusted around your pace, hotel, and flight time.",
    icon: SlidersHorizontal,
  },
  {
    title: "Transparent Pricing",
    description: "You receive inclusions, exclusions, and upgrade options before payment.",
    icon: CreditCard,
  },
  {
    title: "24/7 Support",
    description: "A responsive travel desk stays reachable before and during your trip.",
    icon: Headphones,
  },
  {
    title: "Smooth Logistics",
    description: "Airport pickup, hotel transfer, boat timing, and guide coordination are arranged.",
    icon: Route,
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    country: "Australia",
    countryCode: "AU",
    rating: 5,
    review:
      "The Gili private boat day was effortless. The team adjusted the timing for our kids and still kept the snorkeling stops calm and beautiful.",
  },
  {
    name: "Daniel Koh",
    country: "Singapore",
    countryCode: "SG",
    rating: 5,
    review:
      "Fast replies, clear pricing, and a guide who knew exactly when each viewpoint would be quiet. It felt premium without being rigid.",
  },
  {
    name: "Maya Prasetyo",
    country: "Indonesia",
    countryCode: "ID",
    rating: 5,
    review:
      "Our family trip was smooth from airport pickup to the waterfall route. The itinerary was flexible and the driver was very patient.",
  },
  {
    name: "Thomas Keller",
    country: "Germany",
    countryCode: "DE",
    rating: 5,
    review:
      "We compared several operators before booking. Eagle Tour gave the clearest plan and the most helpful safety details for Rinjani.",
  },
  {
    name: "Aisha Rahman",
    country: "Malaysia",
    countryCode: "MY",
    rating: 5,
    review:
      "The honeymoon package felt personal. They handled dinner, transfers, beach stops, and a last minute schedule change without stress.",
  },
  {
    name: "Lucas Martin",
    country: "France",
    countryCode: "FR",
    rating: 5,
    review:
      "Professional communication and a warm local guide. The culture tour had real context instead of only quick photo stops.",
  },
];

export const faqs: FAQ[] = [
  {
    question: "How do I book a Lombok tour package?",
    answer:
      "Choose a package, contact us through WhatsApp, and share your travel date, hotel, group size, and preferences. We confirm availability, itinerary, inclusions, and payment steps before the booking is locked.",
  },
  {
    question: "Can I request a custom private itinerary?",
    answer:
      "Yes. Private tours can be customized for families, couples, groups, honeymoon trips, photography routes, and mixed Lombok plus Gili Island plans.",
  },
  {
    question: "What payment methods are available?",
    answer:
      "We support bank transfer and selected digital payment options. International guests can request a secure payment instruction after the itinerary is confirmed.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellation terms depend on the package, transport, accommodation, and boat arrangements. We explain the exact terms before payment so there are no surprises.",
  },
  {
    question: "Is transportation included?",
    answer:
      "Most private Lombok tours include hotel pickup and drop-off within the main tourism areas. Airport, harbor, and remote pickup can be arranged when requested.",
  },
  {
    question: "Can you arrange accommodation?",
    answer:
      "Yes. We can recommend and arrange hotels, villas, and honeymoon stays based on your budget, route, and preferred travel style.",
  },
  {
    question: "Are the tours suitable for children?",
    answer:
      "Many packages are family friendly. We adjust departure time, route length, meal stops, and activity intensity for children and older travelers.",
  },
  {
    question: "Do you provide English-speaking guides?",
    answer:
      "Yes. English-speaking guides are available for international guests. Other language support can be requested in advance.",
  },
];

export const contactOptions = [
  {
    label: "WhatsApp",
    value: siteConfig.phone,
    href: `https://wa.me/${siteConfig.whatsappNumber}`,
    icon: Clock3,
  },
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Sparkles,
  },
  {
    label: "Office",
    value: "Gili Trawangan, Lombok",
    href: "#map",
    icon: MapPinned,
  },
];
