import { Facebook, Instagram, Music2, Plane, Youtube } from "lucide-react";
import Link from "next/link";

import { navItems, siteConfig } from "@/lib/site-data";

const socials = [
  { label: "Instagram", href: siteConfig.socials.instagram, icon: Instagram },
  { label: "Facebook", href: siteConfig.socials.facebook, icon: Facebook },
  { label: "TikTok", href: siteConfig.socials.tiktok, icon: Music2 },
  { label: "YouTube", href: siteConfig.socials.youtube, icon: Youtube },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-trust">
                <Plane className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-xl font-bold">{siteConfig.name}</p>
                <p className="text-sm text-slate-300">Premium Lombok private tours</p>
              </div>
            </div>
            <p className="mt-6 max-w-xl leading-7 text-slate-300">{siteConfig.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-slate-200 transition hover:border-trust hover:bg-trust hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold">Explore</h2>
            <div className="mt-5 grid gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold">Booking Desk</h2>
            <address className="mt-5 space-y-3 not-italic text-sm leading-6 text-slate-300">
              <p>{siteConfig.address}</p>
              <p>
                <a className="transition hover:text-white" href={`tel:${siteConfig.phone}`}>
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a className="transition hover:text-white" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 {siteConfig.legalName}. All rights reserved.</p>
          <p>Lombok Tour, Gili Island Tour, Indonesia Tour Package.</p>
        </div>
      </div>
    </footer>
  );
}
