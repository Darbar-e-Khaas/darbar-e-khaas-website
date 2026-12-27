import type { Metadata } from "next";
import Image from "next/image";
import {
  ClipboardList,
  Crown,
  Flame,
  Gem,
} from "lucide-react";
import { getContent, getSettings } from "@/lib/data";
import { Counter } from "@/components/Counter";
import { CtaBanner } from "@/components/CtaBanner";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Darbar-E-Khaas — Karachi's premium catering and luxury events team led by M. Sohail, bringing royal taste and grand celebrations to every occasion.",
};

export const dynamic = "force-dynamic";

const values = [
  {
    title: "Royal Recipes",
    description:
      "Time-honoured Pakistani recipes prepared fresh daily with premium ingredients and hand-ground spices.",
    icon: Crown,
  },
  {
    title: "Live Stations",
    description:
      "Charcoal BBQ, clay tandoor and live wok counters brought straight to your venue for theatre and aroma.",
    icon: Flame,
  },
  {
    title: "Graceful Service",
    description:
      "Trained, uniformed staff who serve every guest with warmth and attention to detail.",
    icon: Gem,
  },
  {
    title: "Custom Menus",
    description:
      "Every event is unique — our chefs design a menu around your taste, budget and guest count.",
    icon: ClipboardList,
  },
];

export default async function AboutPage() {
  const [settings, content] = await Promise.all([getSettings(), getContent()]);

  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={content.about.heading}
        subtitle={content.about.lead}
        image={content.about.image}
      />

      <section className="bg-cream py-16 sm:py-24">
        <div className="shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="relative">
            <div
              data-image-reveal
              className="relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-gold/40 shadow-royal"
            >
              <Image
                src={content.about.image || "/images/royal-spread.jpg"}
                alt={content.about.heading}
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            {content.about.badge ? (
              <div className="absolute -bottom-5 -right-3 rounded-3xl border border-gold/40 bg-maroon px-5 py-4 text-cream shadow-royal sm:-right-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">
                  Our Promise
                </p>
                <p className="mt-1 font-serif text-lg italic text-cream-light">
                  {content.about.badge}
                </p>
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow">Darbar-E-Khaas Catering</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-maroon sm:text-4xl">
              {content.about.heading}
            </h2>
            <span className="mt-5 block h-0.5 w-16 bg-gold" />
            <p className="mt-5 font-serif text-xl italic leading-relaxed text-maroon-light">
              {content.about.lead}
            </p>
            <div className="mt-5 space-y-4 font-sans text-[15px] leading-relaxed text-ink-soft">
              {content.about.body
                .split(/\n{2,}/)
                .filter(Boolean)
                .map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
            </div>
            <div className="mt-7 rounded-2xl border border-gold/30 bg-cream-light p-5 shadow-card">
              <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-maroon">
                Specialist In
              </p>
              <p className="mt-2 font-serif text-lg text-ink-soft">
                Royal Pakistani · Continental · Live BBQ · Outdoor Catering
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {content.stats.length > 0 ? (
        <section className="relative overflow-hidden bg-maroon-deeper text-cream">
          <div className="royal-pattern absolute inset-0 opacity-50" />
          <div className="shell relative z-10 grid grid-cols-2 gap-6 py-12 lg:grid-cols-4">
            {content.stats.map((stat, index) => (
              <Reveal
                key={`${stat.label}-${index}`}
                delay={index * 0.08}
                className="text-center"
              >
                <p className="font-display text-3xl font-bold text-gold-light sm:text-4xl">
                  <Counter value={stat.value} />
                </p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-cream/70">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <section className="bg-cream-dark py-16 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="What Makes Us Different"
            title="The Darbar-E-Khaas Promise"
            subtitle="Every detail — from the first welcome to the final dessert — is designed to make your celebration feel truly regal."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal
                  key={value.title}
                  delay={index * 0.07}
                  className="card-royal flex h-full flex-col p-6 text-center"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/45 bg-maroon text-gold-light">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-wide text-maroon">
                    {value.title}
                  </h3>
                  <p className="mt-2 font-serif text-base leading-relaxed text-ink-soft">
                    {value.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner cta={content.cta} whatsapp={settings.whatsapp} />
    </>
  );
}
