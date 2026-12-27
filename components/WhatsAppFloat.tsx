import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/utils";

export function WhatsAppFloat({ whatsapp }: { whatsapp: string }) {
  if (!whatsapp) return null;
  return (
    <a
      href={waLink(
        whatsapp,
        "Assalam-o-Alaikum! I would like to inquire about Darbar-E-Khaas catering services."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Darbar-E-Khaas on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-xl shadow-black/25 ring-2 ring-gold/70 transition duration-300 hover:scale-110 hover:bg-[#176340]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 animate-pulse-soft rounded-full bg-[#1f7a4d]/60 blur-[2px]"
      />
      <MessageCircle className="h-7 w-7" />
      <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full bg-maroon-deeper px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-gold-pale shadow-lg sm:block sm:opacity-0 sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100">
        Chat on WhatsApp
      </span>
    </a>
  );
}
