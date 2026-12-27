"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function PremiumEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cleanups: Array<() => void> = [];
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (finePointer) {
      const buttons = Array.from(
        document.querySelectorAll<HTMLElement>(
          ".btn-gold, .btn-maroon, .btn-outline-gold"
        )
      );

      buttons.forEach((button) => {
        const xTo = gsap.quickTo(button, "x", {
          duration: 0.45,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(button, "y", {
          duration: 0.45,
          ease: "power3.out",
        });

        const onMove = (event: MouseEvent) => {
          if ((button as HTMLButtonElement).disabled) return;
          const rect = button.getBoundingClientRect();
          const relX = event.clientX - (rect.left + rect.width / 2);
          const relY = event.clientY - (rect.top + rect.height / 2);
          xTo(gsap.utils.clamp(-9, 9, relX * 0.22));
          yTo(gsap.utils.clamp(-6, 6, relY * 0.28));
        };

        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        button.addEventListener("mousemove", onMove);
        button.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          button.removeEventListener("mousemove", onMove);
          button.removeEventListener("mouseleave", onLeave);
          gsap.killTweensOf(button);
        });
      });
    }

    const parallaxItems = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );

    parallaxItems.forEach((item) => {
      const speed = Number(item.dataset.parallax || 10);
      const trigger = item.closest("section") || item.parentElement || item;
      const tween = gsap.fromTo(
        item,
        { yPercent: -speed },
        {
          yPercent: speed,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
      cleanups.push(() => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    });

    const imageReveals = Array.from(
      document.querySelectorAll<HTMLElement>("[data-image-reveal]")
    );

    imageReveals.forEach((item) => {
      const tween = gsap.fromTo(
        item,
        {
          clipPath: "inset(12% 10% 12% 10% round 32px)",
          scale: 1.06,
          opacity: 0.35,
        },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          scale: 1,
          opacity: 1,
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 84%",
            once: true,
          },
        }
      );
      cleanups.push(() => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", onLoad);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return null;
}
