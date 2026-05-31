import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";

import "./globals.css";
import { siteConfig } from "@/lib/site-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Eagle Tour & Travel | Premium Lombok Tour Packages",
    template: "%s | Eagle Tour & Travel",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Lombok Tour",
    "Lombok Travel Package",
    "Lombok Private Tour",
    "Indonesia Tour Package",
    "Gili Island Tour",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Eagle Tour & Travel | Premium Lombok Tour Packages",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: "/assets/lombok-hero.png",
        width: 1792,
        height: 1024,
        alt: "Premium Lombok coastline with private boat and mountain view",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eagle Tour & Travel | Premium Lombok Tour Packages",
    description: siteConfig.description,
    images: ["/assets/lombok-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F172A",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
