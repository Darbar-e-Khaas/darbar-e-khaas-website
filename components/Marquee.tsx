import { cn } from "@/lib/utils";

export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  if (items.length === 0) return null;
  const doubled = [...items, ...items];

  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-gold/25 bg-cream-dark py-4",
        className
      )}
    >
      <div className="marquee-track items-center">
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
            aria-hidden={index >= items.length}
          >
            <span className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-maroon sm:text-base">
              {item}
            </span>
            <span className="text-gold" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
