"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/lib/types";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const types = useMemo(() => {
    const unique = Array.from(new Set(images.map((img) => img.eventType).filter(Boolean)));
    return ["All", ...unique];
  }, [images]);

  const [activeType, setActiveType] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      activeType === "All"
        ? images
        : images.filter((img) => img.eventType === activeType),
    [activeType, images]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") {
        setSelectedIndex((index) =>
          index === null ? null : (index + 1) % filtered.length
        );
      }
      if (event.key === "ArrowLeft") {
        setSelectedIndex((index) =>
          index === null ? null : (index - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filtered.length, selectedIndex]);

  if (images.length === 0) {
    return (
      <p className="text-center font-serif text-lg text-ink-soft">
        Our gallery is being curated. Please check back soon.
      </p>
    );
  }

  const selected = selectedIndex === null ? null : filtered[selectedIndex];

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2.5">
        {types.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => {
              setActiveType(type);
              setSelectedIndex(null);
            }}
            className={cn(
              "rounded-full border px-5 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] transition duration-300",
              activeType === type
                ? "border-gold bg-maroon text-cream-light shadow-card"
                : "border-gold/35 bg-cream-light text-maroon hover:border-gold hover:bg-cream-dark"
            )}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((image, index) => (
          <button
            key={image._id}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className="group hover-glow relative aspect-[4/3] overflow-hidden rounded-3xl border border-gold/25 bg-maroon-dark/10 text-left shadow-card"
          >
            <Image
              src={image.imageUrl}
              alt={image.title || image.eventType}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-deeper/85 via-maroon-deeper/10 to-transparent opacity-90 transition group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">
                {image.eventType}
              </p>
              {image.title ? (
                <p className="mt-1 font-display text-sm font-semibold tracking-wide text-cream-light">
                  {image.title}
                </p>
              ) : null}
            </div>
          </button>
        ))}
      </div>

      {selected ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-maroon-deeper/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            aria-label="Close gallery"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold-light transition hover:bg-gold hover:text-maroon-deeper"
            onClick={() => setSelectedIndex(null)}
          >
            <X className="h-5 w-5" />
          </button>
          {filtered.length > 1 ? (
            <button
              type="button"
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 text-gold-light transition hover:bg-gold hover:text-maroon-deeper sm:left-6"
              onClick={(event) => {
                event.stopPropagation();
                setSelectedIndex((index) =>
                  index === null
                    ? null
                    : (index - 1 + filtered.length) % filtered.length
                );
              }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          ) : null}

          <div
            className="w-full max-w-4xl text-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative mx-auto max-h-[75vh] w-full overflow-hidden rounded-3xl border border-gold/30 bg-maroon-dark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selected.imageUrl}
                alt={selected.title || selected.eventType}
                className="mx-auto max-h-[75vh] w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-light">
              {selected.eventType}
            </p>
            {selected.title ? (
              <p className="mt-1 font-display text-lg font-semibold tracking-wide text-cream-light">
                {selected.title}
              </p>
            ) : null}
          </div>

          {filtered.length > 1 ? (
            <button
              type="button"
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 text-gold-light transition hover:bg-gold hover:text-maroon-deeper sm:right-6"
              onClick={(event) => {
                event.stopPropagation();
                setSelectedIndex((index) =>
                  index === null ? null : (index + 1) % filtered.length
                );
              }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
