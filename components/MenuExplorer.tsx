"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Star } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import type { MenuCategory, MenuItem } from "@/lib/types";
import { TiltCard } from "./TiltCard";

export function MenuExplorer({
  categories,
  items,
  showPrices,
  currency,
  variant = "full",
}: {
  categories: MenuCategory[];
  items: MenuItem[];
  showPrices: boolean;
  currency: string;
  variant?: "home" | "full";
}) {
  const activeCategories = useMemo(
    () => categories.filter((cat) => items.some((item) => item.categoryId === cat._id)),
    [categories, items]
  );

  const tabs = useMemo(() => {
    const base = activeCategories.map((cat) => ({ id: cat._id, name: cat.name }));
    return variant === "home"
      ? [{ id: "featured", name: "Chef's Picks" }, ...base]
      : [{ id: "all", name: "All Items" }, ...base];
  }, [activeCategories, variant]);

  const [active, setActive] = useState(tabs[0]?.id ?? "all");

  const currentActive = tabs.some((tab) => tab.id === active)
    ? active
    : tabs[0]?.id ?? "all";

  const visible = useMemo(() => {
    let list = items;
    if (currentActive === "featured") {
      list = items.filter((item) => item.isFeatured);
    } else if (currentActive !== "all") {
      list = items.filter((item) => item.categoryId === currentActive);
    }

    if (currentActive === "all") {
      const order = new Map(activeCategories.map((cat, index) => [cat._id, index]));
      list = [...list].sort((a, b) => {
        const diff =
          (order.get(a.categoryId) ?? 99) - (order.get(b.categoryId) ?? 99);
        if (diff !== 0) return diff;
        return a.sortOrder - b.sortOrder;
      });
    }

    return variant === "home" ? list.slice(0, 6) : list;
  }, [activeCategories, currentActive, items, variant]);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={cn(
              "rounded-full border px-5 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] transition duration-300",
              currentActive === tab.id
                ? "border-gold bg-maroon text-cream-light shadow-card"
                : "border-gold/35 bg-cream-light text-maroon hover:-translate-y-0.5 hover:border-gold hover:bg-cream-dark"
            )}
          >
            {tab.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {visible.length === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mx-auto mt-10 max-w-xl text-center font-serif text-lg text-ink-soft"
          >
            This section of the menu is being refreshed. Please contact us for
            the complete menu and a custom quote.
          </motion.p>
        ) : (
          <motion.div
            key={currentActive}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visible.map((item, index) => (
              <motion.div
                key={item._id}
                variants={{
                  hidden: { opacity: 0, y: 28, scale: 0.97 },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.55,
                      delay: index * 0.06,
                      ease: "easeOut",
                    },
                  },
                }}
                className="h-full"
              >
                <TiltCard
                  intensity={6}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/30 bg-cream-light shadow-card transition duration-300 hover:border-gold/70 hover:shadow-royal"
                >
                  <div className="relative h-52 overflow-hidden bg-maroon-dark/10">
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-gold">
                        <Flame className="h-10 w-10" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-maroon-deeper/60 via-transparent to-transparent" />
                    {item.isFeatured ? (
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-maroon-deeper shadow">
                        <Star className="h-3 w-3 fill-current" />
                        Chef&apos;s Pick
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-semibold tracking-wide text-maroon">
                        {item.name}
                      </h3>
                      {showPrices && item.price !== null ? (
                        <span className="shrink-0 rounded-full bg-maroon px-3 py-1 font-sans text-xs font-bold text-gold-pale">
                          {formatPrice(item.price, currency)}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 font-serif text-base leading-relaxed text-ink-soft">
                      {item.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
