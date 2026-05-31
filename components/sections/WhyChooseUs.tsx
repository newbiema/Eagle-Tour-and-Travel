import { CheckCircle2 } from "lucide-react";

import { advantages } from "@/lib/site-data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-navy py-16 text-white md:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <Reveal className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight md:text-5xl">
              Travel planning that removes uncertainty before you arrive.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-300 md:text-lg">
              International travelers compare operators carefully. We make the decision easier
              with responsive communication, clear itineraries, and practical local support.
            </p>
            <div className="mt-8 space-y-3">
              {[
                "Clear package inclusions before payment",
                "Route planning around weather and traffic",
                "Direct WhatsApp support for fast decisions",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-slate-100">
                  <CheckCircle2 className="h-5 w-5 text-success" aria-hidden="true" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <WhatsAppButton
                message="Hi Eagle Tour, I want help choosing the best Lombok package."
                variant="light"
              >
                Compare Packages
              </WhatsAppButton>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon;
              return (
                <Reveal key={advantage.title} delay={index * 0.04}>
                  <article className="h-full rounded-2xl border border-white/10 bg-white/[0.06] p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-white">
                      {advantage.title}
                    </h3>
                    <p className="mt-3 leading-7 text-slate-300">{advantage.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
