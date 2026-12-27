import { cn } from "@/lib/utils";

export function Emblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("text-gold", className)}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="60"
        cy="60"
        r="56"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeDasharray="3 4"
      />
      <path
        d="M60 13l6.5 9.5 8.5-6.5 4.5 11.5-7.5 5.5H48l-7.5-5.5 4.5-11.5 8.5 6.5L60 13z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="8.5" r="2.2" fill="currentColor" />
      <circle cx="45" cy="12.5" r="1.6" fill="currentColor" />
      <circle cx="75" cy="12.5" r="1.6" fill="currentColor" />
      <path
        d="M34 70c0-15.5 11.6-27 26-27s26 11.5 26 27"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <circle cx="60" cy="38" r="3.6" stroke="currentColor" strokeWidth="2.2" />
      <rect x="30" y="70" width="60" height="5" rx="2.5" fill="currentColor" />
      <path
        d="M39 99l21-16M81 99L60 83"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M36 91l-3 8 7 1M84 91l3 8-7 1M43 79l17 12 17-12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 68c-9-10-12-23-8-35M93 68c9-10 12-23 8-35"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M22 48c-5 1-8 4-9 8M28 39c-5 0-8 2-10 6M98 48c5 1 8 4 9 8M92 39c5 0 8 2 10 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
