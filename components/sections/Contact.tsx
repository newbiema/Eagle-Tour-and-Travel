import { Mail, MapPin, Phone } from "lucide-react";

import { contactOptions, siteConfig } from "@/lib/site-data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ContactForm } from "@/components/sections/ContactForm";

export function Contact() {

  const mapSrc = siteConfig.mapsURL;

  return (
    <section id="contact" className="bg-mist py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Start with a quick WhatsApp message or quote request."
            description="Share your date, hotel, group size, and preferred travel style. The booking desk will reply with a clear itinerary and next steps."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <Reveal className="min-w-0">
            <div className="space-y-5">
              {contactOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <a
                    key={option.label}
                    href={option.href}
                    className="flex min-w-0 items-center gap-4 rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trust"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-trust">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-body">
                        {option.label}
                      </span>
                      <span className="mt-1 block font-display text-lg font-bold text-navy [overflow-wrap:anywhere]">
                        {option.value}
                      </span>
                    </span>
                  </a>
                );
              })}

              <div className="rounded-2xl bg-navy p-6 text-white">
                <h3 className="font-display text-2xl font-bold">Need a fast answer?</h3>
                <p className="mt-3 leading-7 text-slate-300">
                  WhatsApp is the fastest way to check availability, pickup time, and custom
                  itinerary options.
                </p>
                <div className="mt-5">
                  <WhatsAppButton
                    message="Hi Eagle Tour, I need quick help planning a Lombok tour."
                    variant="light"
                  >
                    WhatsApp Booking Desk
                  </WhatsAppButton>
                </div>
              </div>

              <address className="rounded-2xl bg-white p-6 not-italic shadow-sm">
                <h3 className="font-display text-xl font-bold text-navy">Office Address</h3>
                <div className="mt-4 space-y-3 text-body">
                  <p className="flex gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-trust" aria-hidden="true" />
                    {siteConfig.address}
                  </p>
                  <p className="flex gap-3">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-trust" aria-hidden="true" />
                    <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
                  </p>
                  <p className="flex gap-3">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-trust" aria-hidden="true" />
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  </p>
                </div>
              </address>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <ContactForm />
          </Reveal>
        </div>

        <Reveal className="mt-8">
          <div id="map" className="overflow-hidden rounded-2xl bg-white shadow-soft">
            <iframe
              title="Eagle Tour and Travel office location in Lombok"
              src={mapSrc}
              className="h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
