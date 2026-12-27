import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";
import { waLink } from "@/lib/utils";
import type { HomeContent } from "@/lib/types";

export function CtaBanner({
  cta,
  whatsapp,
}: {
  cta: HomeContent["cta"];
  whatsapp: string;
}) {
  return (
    <section className="relative bg-cream py-16 sm:py-20">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-maroon-deeper px-6 py-16 text-cream shadow-royal sm:rounded-[3rem] sm:px-12 sm:py-20">
            {cta.image ? (
              <>
                <div
                  data-parallax="8"
                  className="absolute -inset-y-[10%] inset-x-0"
                >
                  <Image
                    src={cta.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 1100px"
                    className="object-cover opacity-30"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-maroon-deeper via-maroon-deeper/90 to-maroon-deeper/65" />
              </>
            ) : null}
            <div className="royal-pattern absolute inset-0 opacity-50" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 animate-pulse-soft rounded-full border border-gold/20" />
            <div className="pointer-events-none absolute -bottom-24 -left-12 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-3xl text-center">
              <p className="eyebrow text-gold-light">Let&apos;s Plan Your Event</p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-wide text-cream-light sm:text-4xl">
                {cta.title}
              </h2>
              <p className="mt-4 font-serif text-lg leading-relaxed text-cream/75 sm:text-xl">
                {cta.text}
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/contact" className="btn-gold w-full sm:w-auto">
                  {cta.buttonLabel || "Book Your Event"}
                </Link>
                {whatsapp ? (
                  <a
                    href={waLink(
                      whatsapp,
                      "Assalam-o-Alaikum! I would like to inquire about Darbar-E-Khaas catering services."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-gold w-full sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
