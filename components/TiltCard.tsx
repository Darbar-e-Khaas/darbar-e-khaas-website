"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

export function TiltCard({
  children,
  className,
  intensity = 7,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    gsap.set(el, { transformPerspective: 1100, transformOrigin: "center" });

    const rotateX = gsap.quickTo(el, "rotationX", {
      duration: 0.55,
      ease: "power3.out",
    });
    const rotateY = gsap.quickTo(el, "rotationY", {
      duration: 0.55,
      ease: "power3.out",
    });
    const glow = el.querySelector<HTMLElement>("[data-tilt-glow]");

    const onMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      el.style.setProperty("--my", `${event.clientY - rect.top}px`);
      if (glow) glow.style.opacity = "1";

      rotateY((px - 0.5) * intensity * 2);
      rotateX((0.5 - py) * intensity * 2);
    };

    const onLeave = () => {
      rotateX(0);
      rotateY(0);
      if (glow) glow.style.opacity = "0";
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      gsap.killTweensOf(el);
    };
  }, [intensity]);

  return (
    <div
      ref={ref}
      className={cn("relative isolate will-change-transform", className)}
    >
      {children}
      <span
        data-tilt-glow
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
        style={{
          borderRadius: "inherit",
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(230,201,111,0.2), transparent 62%)",
        }}
      />
    </div>
  );
}
