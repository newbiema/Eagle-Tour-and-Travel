import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Hero = {
  image : string;
}

export type Statistic = {
  value: string;
  label: string;
};

export type TourPackage = {
  title: string;
  duration: string;
  price: string;
  image: string;
  alt: string;
  highlights: string[];
  bookingMessage: string;
};

export type Destination = {
  name: string;
  description: string;
  image: string;
  alt: string;
};

export type Advantage = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Testimonial = {
  name: string;
  country: string;
  countryCode: string;
  rating: number;
  review: string;
};

export type FAQ = {
  question: string;
  answer: string;
};
