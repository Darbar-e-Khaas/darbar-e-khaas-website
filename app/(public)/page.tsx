import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Quote, Star } from "lucide-react";
import {
  getContent,
  getGallery,
  getMenu,
  getServices,
  getSettings,
  getTestimonials,
} from "@/lib/data";
import { Counter } from "@/components/Counter";
import { CtaBanner } from "@/components/CtaBanner";
import { HomeHero } from "@/components/HomeHero";
import { Marquee } from "@/components/Marquee";
import { MenuExplorer } from "@/components/MenuExplorer";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceIcon } from "@/components/ServiceIcon";
import { TiltCard } from "@/components/TiltCard";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, content, menu, services, gallery, testimonials] =
    await Promise.all([
      getSettings(),
      getContent(),
      getMenu(),
      getServices(),
      getGallery(),
      getTestimonials(),
    ]);

  const featuredGallery = gallery.filter((image) => image.isFeatured);
  const galleryPreview = (
    featuredGallery.length >= 4 ? featuredGallery : gallery
  ).slice(0, 8);
  const approvedTestimonials = testimonials
    .filter((item) => item.isApproved)
    .slice(0, 3);
  const marqueeItems = [
    ...services.map((service) => service.title),
    "Taste That Makes Memories",
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.brandName,
    description: settings.seo.description,
    image: "/images/hero.jpg",
    telephone: settings.phones.join(", "),
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karachi",
      addressCountry: "PK",
      streetAddress: settings.address,
    },
    servesCuisine: ["Pakistani", "BBQ", "Continental", "Chinese"],
    areaServed: "Karachi, Pakistan",
    url: "https://darbarekhaas.app",
    priceRange: "$$",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HomeHero hero={content.hero} phone={settings.phones[0]} />

      {content.stats.length > 0 ? (
        <section className="relative border-b border-gold/20 bg-cream-dark">
          <div className="shell grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
            {content.stats.map((stat, index) => (
              <Reveal
                key={`${stat.label}-${index}`}
                delay={index * 0.08}
                className="text-center"
              >
                <p className="font-display text-3xl font-bold text-maroon sm:text-4xl">
                  <Counter value={stat.value} />
                </p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                  {stat.label}
                </p>
                <span className="mx-auto mt-3 block h-0.5 w-8 rounded-full bg-gold/70" />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <section className="relative overflow-hidden bg-cream py-20 sm:py-24">
        <div className="pointer-events-none absolute -left-24 top-1/4 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="shell relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative order-2 lg:order-1">
            <div
              data-image-reveal
              className="relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-gold/40 shadow-royal"
            >
              <Image
                src={content.about.image || "/images/royal-spread.jpg"}
                alt={content.about.heading}
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deeper/30 via-transparent to-transparent" />
            </div>
            {content.about.badge ? (
              <div className="absolute -bottom-6 -right-2 hidden rounded-2xl border border-gold/40 bg-maroon px-6 py-4 text-cream shadow-royal sm:block lg:-right-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">
                  Our Promise
                </p>
                <p className="mt-1 font-serif text-lg italic text-cream-light">
                  {content.about.badge}
                </p>
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <p className="eyebrow">About Darbar-E-Khaas</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-maroon sm:text-4xl">
              {content.about.heading}
            </h2>
            <p className="mt-4 font-serif text-xl italic leading-relaxed text-maroon-light">
              {content.about.lead}
            </p>
            <div className="mt-4 space-y-4 font-sans text-[15px] leading-relaxed text-ink-soft">
              {content.about.body
                .split(/\n{2,}/)
                .filter(Boolean)
                .map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
            </div>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {[
                "Fresh daily preparation",
                "Live BBQ & tandoor stations",
                "Royal Pakistani & continental menus",
                "Trained, uniformed service team",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-sm font-semibold text-maroon"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-maroon mt-8">
              Discover Our Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {marqueeItems.length > 0 ? (
        <div className="overflow-hidden bg-cream py-6">
          <div className="-rotate-1 scale-[1.04]">
            <Marquee items={marqueeItems} />
          </div>
        </div>
      ) : null}

      <section className="relative overflow-hidden bg-maroon-dark py-20 text-cream sm:py-24">
        <div className="royal-pattern absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 animate-pulse-soft rounded-full border border-gold/15" />
        <div className="pointer-events-none absolute -left-20 bottom-10 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />

        <div className="shell relative z-10">
          <SectionHeading
            light
            eyebrow="What We Do"
            title={content.sections.services.title}
            subtitle={content.sections.services.subtitle}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal
                key={service._id}
                delay={(index % 4) * 0.06}
                className="h-full"
              >
                <TiltCard
                  intensity={6}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/20 bg-maroon-deeper/60 transition duration-300 hover:border-gold/60 hover:bg-maroon-deeper/85 hover:shadow-glow"
                >
                  <div className="relative h-36 overflow-hidden">
                    {service.imageUrl ? (
                      <Image
                        src={service.imageUrl}
                        alt={service.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-100"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-maroon-deeper via-maroon-deeper/35 to-transparent" />
                    <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-maroon-deeper/90 text-gold-light">
                      <ServiceIcon title={service.title} className="h-5 w-5" />
                    </div>
                    <span className="absolute right-4 top-2 font-display text-4xl font-bold text-cream/10">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-base font-semibold tracking-wide text-cream-light">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 font-serif text-base leading-relaxed text-cream/70">
                      {service.description}
                    </p>
                    <Link
                      href={`/services#${service.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-light transition-all duration-300 group-hover:gap-2.5"
                    >
                      Learn More
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          {services.length === 0 ? (
            <p className="mt-10 text-center font-serif text-lg text-cream/70">
              Services are being updated. Please contact us for details.
            </p>
          ) : null}
        </div>
      </section>

      <section className="bg-cream-dark py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Our Menu"
            title={content.sections.menu.title}
            subtitle={content.sections.menu.subtitle}
          />
          <div className="mt-10">
            <MenuExplorer
              categories={menu.categories}
              items={menu.items}
              showPrices={settings.showPrices}
              currency={settings.currency}
              variant="home"
            />
          </div>
          <div className="mt-10 text-center">
            <Link href="/menu" className="btn-maroon">
              View Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {galleryPreview.length > 0 ? (
        <section className="bg-cream py-20 sm:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Our Gallery"
              title={content.sections.gallery.title}
              subtitle={content.sections.gallery.subtitle}
            />
            <div className="mt-12 grid auto-rows-[170px] grid-cols-2 gap-4 sm:auto-rows-[190px] md:grid-cols-4">
              {galleryPreview.map((image, index) => (
                <Reveal
                  key={image._id}
                  delay={(index % 4) * 0.05}
                  className={cn(
                    "group hover-glow relative overflow-hidden rounded-3xl border border-gold/25 bg-maroon-dark/10 shadow-card",
                    index === 0 && "col-span-2 row-span-2",
                    index === 5 && "md:col-span-2"
                  )}
                >
                  <Image
                    src={image.imageUrl}
                    alt={image.title || image.eventType}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-deeper/85 via-transparent to-transparent opacity-85 transition group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">
                      {image.eventType}
                    </p>
                    {image.title ? (
                      <p className="mt-0.5 font-display text-sm font-semibold text-cream-light">
                        {image.title}
                      </p>
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/gallery" className="btn-maroon">
                View Full Gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {approvedTestimonials.length > 0 ? (
        <section className="relative overflow-hidden bg-maroon-deeper py-20 text-cream sm:py-24">
          <div className="royal-pattern absolute inset-0 opacity-50" />
          <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full border border-gold/10" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
          <div className="shell relative z-10">
            <SectionHeading
              light
              eyebrow="Testimonials"
              title={content.sections.testimonials.title}
              subtitle={content.sections.testimonials.subtitle}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {approvedTestimonials.map((testimonial, index) => (
                <Reveal
                  key={testimonial._id}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <TiltCard
                    intensity={5}
                    className="relative flex h-full flex-col rounded-3xl border border-gold/25 bg-maroon-dark/60 p-7 shadow-royal transition duration-300 hover:border-gold/50"
                  >
                    <Quote className="h-8 w-8 text-gold/70" />
                    <div className="mt-3 flex gap-1 text-gold-light">
                      {Array.from({ length: testimonial.rating }).map(
                        (_, starIndex) => (
                          <Star
                            key={starIndex}
                            className="h-4 w-4 fill-current"
                          />
                        )
                      )}
                    </div>
                    <p className="mt-4 flex-1 font-serif text-lg leading-relaxed text-cream/85">
                      &ldquo;{testimonial.message}&rdquo;
                    </p>
                    <div className="mt-6 border-t border-gold/15 pt-4">
                      <p className="font-display text-sm font-semibold tracking-wide text-cream-light">
                        {testimonial.clientName}
                      </p>
                      {testimonial.eventType ? (
                        <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                          {testimonial.eventType}
                        </p>
                      ) : null}
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner cta={content.cta} whatsapp={settings.whatsapp} />
    </>
  );
}
