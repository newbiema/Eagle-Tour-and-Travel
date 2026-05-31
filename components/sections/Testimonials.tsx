import { Quote } from "lucide-react";

import { testimonials } from "@/lib/site-data";
import { RatingStars } from "@/components/ui/RatingStars";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section id="reviews" className="bg-mist py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Traveler Reviews"
            title="Social proof for travelers who want a reliable local partner."
            description="Clear communication, flexible plans, and warm local guidance are the patterns guests remember most."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.04}>
              <article className="h-full rounded-2xl bg-white p-6 shadow-soft">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-trust to-success text-sm font-bold text-white">
                      {testimonial.countryCode}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-navy">
                        {testimonial.name}
                      </h3>
                      <p className="text-sm font-medium text-body">{testimonial.country}</p>
                    </div>
                  </div>
                  <Quote className="h-6 w-6 text-gold" aria-hidden="true" />
                </div>
                <div className="mt-5">
                  <RatingStars rating={testimonial.rating} />
                </div>
                <p className="mt-5 leading-7 text-body">{testimonial.review}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
