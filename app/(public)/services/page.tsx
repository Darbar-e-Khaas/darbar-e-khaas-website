import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getContent, getServices, getSettings } from "@/lib/data";
import { CtaBanner } from "@/components/CtaBanner";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";

export const metadata: Metadata = {
  title: "Catering Services",
  description:
    "Darbar-E-Khaas catering services in Karachi: weddings & walima, mehndi & mayoon, corporate events, private dawats, live BBQ & tandoor, royal Pakistani cuisine, continental & Chinese and customized event menus.",
};

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const [settings, services, content] = await Promise.all([
    getSettings(),
    getServices(),
    getContent(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title={content.sections.services.title}
        subtitle={content.sections.services.subtitle}
        image="/images/wedding-reception.jpg"
      />

      <section className="bg-cream py-16 sm:py-24">
        <div className="shell space-y-16 lg:space-y-24">
          {services.map((service, index) => (
            <Reveal key={service._id}>
              <div
                id={service.slug}
                className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                <div
                  data-image-reveal
                  className={
                    index % 2 === 1
                      ? "group relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-gold/35 shadow-royal lg:order-2"
                      : "group relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-gold/35 shadow-royal"
                  }
                >
                  <Image
                    src={service.imageUrl || "/images/royal-spread.jpg"}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 92vw, 45vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-deeper/50 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-maroon-deeper/90 text-gold-light">
                    <ServiceIcon title={service.title} className="h-5 w-5" />
                  </span>
                </div>
                <div>
                  <p className="eyebrow">
                    Service {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-wide text-maroon sm:text-3xl">
                    {service.title}
                  </h2>
                  <span className="mt-4 block h-0.5 w-14 bg-gold" />
                  <p className="mt-4 font-serif text-lg leading-relaxed text-ink-soft">
                    {service.description}
                  </p>
                  {service.features.length > 0 ? (
                    <ul className="mt-5 space-y-2.5">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm font-semibold text-maroon"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <Link href="/contact" className="btn-maroon mt-7">
                    Enquire About This Service
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
          {services.length === 0 ? (
            <p className="text-center font-serif text-lg text-ink-soft">
              Services are being updated. Please contact us for details.
            </p>
          ) : null}
        </div>
      </section>

      <CtaBanner cta={content.cta} whatsapp={settings.whatsapp} />
    </>
  );
}
