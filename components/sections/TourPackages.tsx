import { Clock, MapPin } from "lucide-react";
import Image from "next/image";

import { tourPackages } from "@/lib/site-data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function TourPackages() {
  return (
    <section id="packages" className="bg-mist py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Tour Packages"
            title="Ready-made trips that still feel personal."
            description="Choose a popular route or use it as the starting point for a custom private itinerary around Lombok and Indonesia."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {tourPackages.map((tour, index) => (
            <Reveal key={tour.title} delay={index * 0.04}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.alt}
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-gold px-4 py-2 text-sm font-bold text-navy">
                    {tour.price}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-trust">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {tour.duration}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-navy">
                    {tour.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {tour.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3 text-sm text-body">
                        <MapPin
                          className="mt-0.5 h-4 w-4 shrink-0 text-success"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-1 items-end">
                    <WhatsAppButton message={tour.bookingMessage} className="w-full">
                      Book Now
                    </WhatsAppButton>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
