"use client";

import { Menu, MessageCircle, Plane, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { navItems, siteConfig, hero } from "@/lib/site-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";



export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ctaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    "Hi Eagle Tour, I want to plan a Lombok tour."
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        isScrolled || isOpen ? "bg-white/95 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <Link
          href="#home"
          className={`flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trust ${
            isScrolled || isOpen ? "text-navy" : "text-white"
          }`}
        >
          <div className="h-11 w-auto flex-shrink-0 flex items-center">
            <img 
              src={hero.image} 
              alt="Eagle Tour & Travel logo" 
              className="h-full w-auto object-contain" 
              aria-hidden="true" 
            />
          </div>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold transition hover:text-trust focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trust ${
                isScrolled ? "text-slate-700" : "text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={ctaUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-trust px-5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:scale-[1.02] hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trust"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Us
          </a>
        </div>

        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trust lg:hidden ${
            isScrolled || isOpen
              ? "border-slate-200 bg-white text-navy"
              : "border-white/40 bg-white/10 text-white"
          }`}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={`overflow-hidden bg-white transition-[max-height,opacity] duration-300 lg:hidden ${
          isOpen ? "max-h-[440px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-2 px-4 pb-5 pt-2 sm:px-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-4 py-3 text-base font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-trust focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-trust"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={ctaUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-trust px-5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            WhatsApp Booking
          </a>
        </div>
      </div>
    </header>
  );
}
