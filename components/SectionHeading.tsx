"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { Ornament } from "./Ornament";

gsap.registerPlugin(ScrollTrigger);

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: "center" | "left";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 86%", once: true },
        defaults: { ease: "power3.out" },
      });
      tl.from(q("[data-sh-eyebrow]"), { autoAlpha: 0, y: 14, duration: 0.55 })
        .from(
          q("[data-sh-title]"),
          { autoAlpha: 0, y: 38, duration: 0.9 },
          "-=0.35"
        )
        .from(
          q("[data-sh-sub]"),
          { autoAlpha: 0, y: 20, duration: 0.75 },
          "-=0.55"
        )
        .from(
          q("[data-sh-ornament]"),
          { autoAlpha: 0, scaleX: 0.35, duration: 0.7 },
          "-=0.45"
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <p
          data-sh-eyebrow
          className={cn("eyebrow", light && "text-gold-light")}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        data-sh-title
        className={cn(
          "mt-3 font-display text-3xl font-semibold leading-tight tracking-wide sm:text-4xl",
          light ? "text-cream-light" : "text-maroon"
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          data-sh-sub
          className={cn(
            "mt-4 font-serif text-lg leading-relaxed sm:text-xl",
            light ? "text-cream/75" : "text-ink-soft"
          )}
        >
          {subtitle}
        </p>
      ) : null}
      {align === "center" ? (
        <div data-sh-ornament className="mt-6 origin-center">
          <Ornament className={cn(light && "text-gold-light")} />
        </div>
      ) : (
        <span
          data-sh-ornament
          className={cn(
            "mt-5 block h-0.5 w-16 origin-left",
            light ? "bg-gold-light" : "bg-gold"
          )}
        />
      )}
    </div>
  );
}
