"use client";

import { Fragment, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Phone,
  Sparkles,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Emblem } from "./Emblem";
import { telLink } from "@/lib/utils";
import type { HeroContent } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

export function HomeHero({
  hero,
  phone,
}: {
  hero: HeroContent;
  phone?: string;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const words = hero.heading.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.08 });

      tl.from(q("[data-hero-line]"), { scaleX: 0, duration: 0.7 }, 0)
        .from(
          q("[data-hero-eyebrow]"),
          { autoAlpha: 0, x: -18, duration: 0.65 },
          0.12
        )
        .from(
          q("[data-hero-word]"),
          {
            yPercent: 118,
            duration: 1.05,
            stagger: 0.06,
            ease: "power4.out",
          },
          0.28
        )
        .from(
          q("[data-hero-sub]"),
          { autoAlpha: 0, y: 24, duration: 0.8 },
          "-=0.55"
        )
        .from(
          q("[data-hero-cta]"),
          { autoAlpha: 0, y: 24, duration: 0.75 },
          "-=0.55"
        )
        .from(
          q("[data-hero-check]"),
          { autoAlpha: 0, y: 12, stagger: 0.07, duration: 0.5 },
          "-=0.45"
        )
        .from(
          q("[data-hero-phone]"),
          { autoAlpha: 0, y: 10, duration: 0.5 },
          "-=0.35"
        )
        .fromTo(
          q("[data-hero-frame]"),
          { clipPath: "inset(100% 0% 0% 0% round 38px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 38px)",
            duration: 1.25,
            ease: "power4.out",
          },
          0.3
        )
        .from(
          q("[data-hero-img] img"),
          { scale: 1.35, duration: 1.6, ease: "power3.out" },
          0.35
        )
        .from(
          q("[data-hero-badge]"),
          { autoAlpha: 0, y: 18, duration: 0.6 },
          "-=0.65"
        )
        .from(
          q("[data-hero-bracket]"),
          { autoAlpha: 0, scale: 0.4, stagger: 0.08, duration: 0.5 },
          "-=0.4"
        )
        .from(
          q("[data-hero-seal]"),
          {
            autoAlpha: 0,
            scale: 0.35,
            rotate: -25,
            duration: 0.85,
            ease: "back.out(1.6)",
          },
          "-=0.6"
        )
        .from(
          q("[data-hero-scroll]"),
          { autoAlpha: 0, y: -10, duration: 0.6 },
          "-=0.3"
        );

      gsap.to(q("[data-hero-img]"), {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(q("[data-hero-content]"), {
        y: -46,
        autoAlpha: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [hero.heading]);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden rounded-b-[2.5rem] bg-maroon-deeper text-cream sm:rounded-b-[3rem]"
    >
      {hero.image ? (
        <div className="absolute inset-0">
          <Image
            src={hero.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
        </div>
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-br from-maroon-deeper via-maroon-deeper/92 to-maroon-dark/70" />
      <div className="royal-pattern absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 animate-pulse-soft rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-10 h-2 w-2 rounded-full bg-gold-light/70 shadow-[0_0_18px_6px_rgba(230,201,111,0.35)]" />

      <div className="shell relative z-10 grid items-center gap-12 pb-20 pt-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pb-24 lg:pt-24">
        <div data-hero-content>
          <div className="flex items-center gap-3">
            <span
              data-hero-line
              className="h-px w-10 origin-left bg-gold-light"
            />
            <p data-hero-eyebrow className="eyebrow text-gold-light">
              {hero.eyebrow}
            </p>
          </div>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.14] tracking-wide text-cream-light sm:text-5xl lg:text-[2.9rem]">
            {words.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                  <span
                    data-hero-word
                    className="inline-block will-change-transform"
                  >
                    {word}
                  </span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>

          <p
            data-hero-sub
            className="mt-5 max-w-xl font-serif text-lg leading-relaxed text-cream/80 sm:text-xl"
          >
            {hero.subheading}
          </p>

          <div
            data-hero-cta
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="/contact" className="btn-gold">
              {hero.primaryCta || "Book Your Event"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/menu" className="btn-outline-gold">
              {hero.secondaryCta || "Explore Our Menu"}
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-cream/65">
            {[
              "Weddings & Walima",
              "Corporate Events",
              "Live BBQ",
              "Private Dawats",
            ].map((item) => (
              <span
                key={item}
                data-hero-check
                className="inline-flex items-center gap-2"
              >
                <Check className="h-3.5 w-3.5 text-gold-light" />
                {item}
              </span>
            ))}
          </div>

          {phone ? (
            <a
              data-hero-phone
              href={telLink(phone)}
              className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-gold-light transition hover:text-cream-light"
            >
              <Phone className="h-4 w-4" />
              Call {phone}
            </a>
          ) : null}
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            data-hero-frame
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-2 border-gold/50 shadow-royal sm:rounded-[2.5rem]"
          >
            <div data-hero-img className="absolute -inset-y-[8%] inset-x-0">
              <Image
                src={hero.image || "/images/hero.jpg"}
                alt="Darbar-E-Khaas royal catering spread"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deeper/80 via-transparent to-transparent" />
            <div
              data-hero-badge
              className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-light">
                  Signature Spread
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-cream-light">
                  Royal BBQ · Karahi · Biryani
                </p>
              </div>
              <Emblem className="h-12 w-12 shrink-0 text-gold-light" />
            </div>
          </div>

          <div
            data-hero-bracket
            className="absolute -left-4 -top-4 hidden h-24 w-24 rounded-tl-3xl border-l-2 border-t-2 border-gold/60 sm:block"
          />
          <div
            data-hero-bracket
            className="absolute -bottom-4 -right-4 hidden h-24 w-24 rounded-br-3xl border-b-2 border-r-2 border-gold/60 sm:block"
          />

          <div
            data-hero-seal
            className="absolute -right-4 -top-7 hidden h-24 w-24 sm:block lg:-right-7"
          >
            <div className="absolute inset-0 animate-spin-slower rounded-full border border-gold/45 bg-maroon-deeper/90 shadow-royal backdrop-blur">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full p-1.5 text-gold-light"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="heroSealPath"
                    d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  style={{
                    fontSize: "9.5px",
                    letterSpacing: "1.6px",
                    fontWeight: 600,
                  }}
                >
                  <textPath href="#heroSealPath">
                    PREMIUM CATERING • KARACHI •{" "}
                  </textPath>
                </text>
              </svg>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-gold-light" />
            </div>
          </div>
        </div>
      </div>

      <div
        data-hero-scroll
        className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 lg:flex"
      >
        <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-gold-light/70">
          Scroll to explore
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce text-gold-light" />
      </div>
    </section>
  );
}
