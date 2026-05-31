import { BadgeCheck, Compass, Goal, HeartHandshake } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const values = [
  {
    title: "Our Story",
    description:
      "Eagle Tour & Travel was built by Lombok locals who wanted visitors to experience the island with comfort, safety, and honest guidance.",
    icon: HeartHandshake,
  },
  {
    title: "Our Vision",
    description:
      "To become the most trusted private tour partner for travelers exploring Lombok, the Gili Islands, and wider Indonesia.",
    icon: Compass,
  },
  {
    title: "Our Mission",
    description:
      "Design clear, flexible, and well-supported journeys that help every guest travel confidently from arrival to departure.",
    icon: Goal,
  },
  {
    title: "Our Standard",
    description:
      "Responsive planning, professional drivers, local guides, transparent pricing, and careful route coordination.",
    icon: BadgeCheck,
  },
];

export function About() {
  return (
    <section id="about" className="bg-white py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
          <Reveal className="min-w-0">
            <SectionHeading
              eyebrow="About Company"
              title="A local travel team with international service standards."
              description="We combine Lombok knowledge with structured planning so travelers can compare, book, and travel without uncertainty."
              align="left"
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton message="Hi Eagle Tour, I want to discuss a private tour plan.">
                Talk to a Planner
              </WhatsAppButton>
              <WhatsAppButton
                message="Hi Eagle Tour, please send package recommendations for my Lombok trip."
                variant="secondary"
              >
                Ask for Advice
              </WhatsAppButton>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 0.05}>
                  <article className="h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-soft">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-trust">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-navy">
                      {value.title}
                    </h3>
                    <p className="mt-3 leading-7 text-body">{value.description}</p>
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
