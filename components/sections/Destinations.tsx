import Image from "next/image";

import { destinations } from "@/lib/site-data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Destinations() {
  return (
    <section id="destinations" className="bg-white py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Popular Destinations"
            title="Lombok highlights for every travel style."
            description="Beach days, volcano views, cultural routes, waterfalls, and island transfers can be combined into one smooth travel plan."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 auto-rows-[280px] gap-5 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination, index) => (
            <Reveal
              key={destination.name}
              delay={index * 0.04}
              className={index === 0 || index === 3 ? "lg:row-span-2" : ""}
            >
              <article className="group relative h-full overflow-hidden rounded-2xl bg-navy">
                <Image
                  src={destination.image}
                  alt={destination.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-display text-2xl font-bold">{destination.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-100">{destination.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
