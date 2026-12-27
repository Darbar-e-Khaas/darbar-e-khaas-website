import { cn } from "@/lib/utils";

export function Ornament({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-3 text-gold",
        className
      )}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/80 sm:w-16" />
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M10 1l2.4 6.6L19 10l-6.6 2.4L10 19l-2.4-6.6L1 10l6.6-2.4L10 1z"
          fill="currentColor"
        />
        <circle cx="10" cy="10" r="2" fill="#3a0b0f" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/80 sm:w-16" />
    </div>
  );
}
