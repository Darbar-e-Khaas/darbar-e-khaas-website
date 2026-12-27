"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Emblem } from "./Emblem";
import { Ornament } from "./Ornament";

gsap.registerPlugin(ScrollTrigger);

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
}) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.06,
      });

      tl.from(q("[data-ph-emblem]"), {
        autoAlpha: 0,
        scale: 0.4,
        rotate: -30,
        duration: 0.9,
        ease: "back.out(1.6)",
      })
        .from(
          q("[data-ph-eyebrow]"),
          { autoAlpha: 0, y: 18, duration: 0.55 },
          "-=0.45"
        )
        .from(
          q("[data-ph-title]"),
          { autoAlpha: 0, y: 42, duration: 0.9 },
          "-=0.35"
        )
        .from(
          q("[data-ph-sub]"),
          { autoAlpha: 0, y: 24, duration: 0.75 },
          "-=0.55"
        )
        .from(
          q("[data-ph-orn]"),
          { autoAlpha: 0, scaleX: 0.3, duration: 0.7 },
          "-=0.45"
        );

      if (image) {
        gsap.fromTo(
          q("[data-ph-img]"),
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, [image]);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden rounded-b-[2.5rem] bg-maroon-deeper text-cream sm:rounded-b-[3rem]"
    >
      {image ? (
        <>
          <div data-ph-img className="absolute -inset-y-[9%] inset-x-0">
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-25"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-deeper via-maroon-deeper/85 to-maroon-deeper/70" />
        </>
      ) : null}
      <div className="royal-pattern absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -left-24 top-10 h-56 w-56 animate-pulse-soft rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full border border-gold/10" />
      <div className="pointer-events-none absolute right-1/4 top-6 hidden h-24 w-24 rounded-full bg-gold/10 blur-2xl lg:block" />

      <div className="shell relative z-10 py-16 text-center sm:py-24">
        <div data-ph-emblem className="inline-block">
          <Emblem className="mx-auto h-16 w-16 text-gold-light drop-shadow-[0_0_18px_rgba(201,162,39,0.35)]" />
        </div>
        {eyebrow ? (
          <p data-ph-eyebrow className="eyebrow mt-5 text-gold-light">
            {eyebrow}
          </p>
        ) : null}
        <h1
          data-ph-title
          className="mt-3 font-display text-3xl font-semibold leading-tight tracking-wide text-cream-light sm:text-5xl"
        >
          {title}
        </h1>
        {subtitle ? (
          <p
            data-ph-sub
            className="mx-auto mt-4 max-w-2xl font-serif text-lg leading-relaxed text-cream/75 sm:text-xl"
          >
            {subtitle}
          </p>
        ) : null}
        <div data-ph-orn className="mt-6 origin-center">
          <Ornament className="text-gold-light" />
        </div>
      </div>
    </section>
  );
}
