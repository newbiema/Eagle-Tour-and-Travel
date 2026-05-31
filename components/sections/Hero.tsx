import Image from "next/image";

import { statistics, trustSignals } from "@/lib/site-data";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-navy pt-24 text-white lg:min-h-[94svh]"
      aria-label="Eagle Tour and Travel hero"
    >
      <Image
        src="/assets/lombok-hero.png"
        alt="Premium Lombok coastline with private boat and mountain view"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/55 to-slate-950/30" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-950/60 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
            <span className="h-2.5 w-2.5 rounded-full bg-success" aria-hidden="true" />
            Verified local Lombok tour operator
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
            Private Lombok tours built around trust, comfort, and local insight.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-100 md:text-xl">
            Plan Gili Island escapes, Mount Rinjani adventures, honeymoon routes, and custom
            Indonesia travel packages with a responsive local team.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton message="Hi Eagle Tour, I want to book a Lombok tour." variant="light">
              Book on WhatsApp
            </WhatsAppButton>
            <WhatsAppButton
              message="Hi Eagle Tour, please prepare a private Lombok tour quote for me."
              variant="secondary"
              className="border-white/60 bg-white/10 text-white hover:bg-white hover:text-navy"
            >
              Get a Quote
            </WhatsAppButton>
          </div>

          <div className="mt-10 grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
            {statistics.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/15 bg-white/10 p-4">
                <p className="font-display text-2xl font-bold text-white md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm leading-5 text-slate-200">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {trustSignals.map((signal) => {
            const Icon = signal.icon;
            return (
              <div
                key={signal.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100 backdrop-blur"
              >
                <Icon className="h-4 w-4 text-gold" aria-hidden="true" />
                {signal.label}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
