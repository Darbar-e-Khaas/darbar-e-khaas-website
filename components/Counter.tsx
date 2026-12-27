"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Counter({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const match = value.match(/\d[\d,]*/);
    if (
      !match ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.textContent = value;
      return;
    }

    const raw = match[0];
    const target = Number(raw.replace(/,/g, ""));
    if (!Number.isFinite(target) || target === 0) {
      el.textContent = value;
      return;
    }

    const prefix = value.slice(0, match.index ?? 0);
    const suffix = value.slice((match.index ?? 0) + raw.length);
    const format = (num: number) =>
      raw.includes(",")
        ? Math.round(num).toLocaleString("en-US")
        : String(Math.round(num));

    const obj = { n: 0 };
    const ctx = gsap.context(() => {
      el.textContent = `${prefix}0${suffix}`;
      gsap.to(obj, {
        n: target,
        duration: 1.9,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
        onUpdate: () => {
          el.textContent = `${prefix}${format(obj.n)}${suffix}`;
        },
        onComplete: () => {
          el.textContent = value;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
