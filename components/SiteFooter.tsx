import Link from "next/link";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  Phone,
  Youtube,
} from "lucide-react";
import { Emblem } from "./Emblem";
import { cn, telLink, waLink } from "@/lib/utils";
import type { SiteSettings } from "@/lib/types";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Our Menu" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Bookings & Inquiries" },
];

const serviceLinks = [
  { label: "Weddings & Valima", slug: "weddings-valima" },
  { label: "Mehndi & Mayoon", slug: "mehndi-mayoon" },
  { label: "Corporate Events", slug: "corporate-events" },
  { label: "Private Dawats", slug: "private-dawats" },
  { label: "Live BBQ & Tandoor", slug: "live-bbq-tandoor" },
  { label: "Royal Pakistani Cuisine", slug: "royal-pakistani-cuisine" },
  { label: "Continental & Chinese", slug: "continental-chinese" },
  { label: "Customized Event Menus", slug: "customized-event-menus" },
];

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const socials = [
    {
      label: "Instagram",
      value: settings.socials.instagram,
      icon: Instagram,
    },
    { label: "Facebook", value: settings.socials.facebook, icon: Facebook },
    { label: "TikTok", value: settings.socials.tiktok, icon: Music2 },
    { label: "YouTube", value: settings.socials.youtube, icon: Youtube },
  ].filter((item) => Boolean(item.value));

  return (
    <footer className="relative overflow-hidden rounded-t-[2.5rem] border-t border-gold/20 bg-maroon-deeper text-cream sm:rounded-t-[3rem]">
      <div className="royal-pattern absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full border border-gold/10" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-gold/5 blur-3xl" />

      <div className="shell relative z-10 pb-8 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Emblem className="h-14 w-14 text-gold-light" />
              <div>
                <p className="font-display text-xl font-bold tracking-[0.08em] text-cream-light">
                  {settings.brandName.toUpperCase()}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                  {settings.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm font-serif text-lg leading-relaxed text-cream/70">
              {settings.footerNote}
            </p>
            <p className="gold-text mt-4 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.22em]">
              Taste That Makes Memories
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold-light">
              Explore
            </h3>
            <ul className="mt-5 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm text-cream/75 transition duration-300 hover:translate-x-1 hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold-light">
              Services
            </h3>
            <ul className="mt-5 space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="inline-block text-sm text-cream/75 transition duration-300 hover:translate-x-1 hover:text-gold-light"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold-light">
              Get In Touch
            </h3>
            <div className="mt-5 space-y-3.5 text-sm text-cream/80">
              {settings.phones.filter(Boolean).map((phone) => (
                <a
                  key={phone}
                  href={telLink(phone)}
                  className="flex items-center gap-2.5 transition hover:text-gold-light"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-light" />
                  {phone}
                </a>
              ))}
              {settings.whatsapp ? (
                <a
                  href={waLink(
                    settings.whatsapp,
                    "Assalam-o-Alaikum! I would like to inquire about Darbar-E-Khaas catering."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition hover:text-gold-light"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-gold-light" />
                  WhatsApp Us
                </a>
              ) : null}
              {settings.email ? (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-2.5 break-all transition hover:text-gold-light"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-light" />
                  {settings.email}
                </a>
              ) : null}
              {settings.secondaryEmail ? (
                <a
                  href={`mailto:${settings.secondaryEmail}`}
                  className="flex items-center gap-2.5 break-all transition hover:text-gold-light"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-light" />
                  {settings.secondaryEmail}
                </a>
              ) : null}
              {settings.address ? (
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  {settings.address}
                </p>
              ) : null}
            </div>

            {socials.length > 0 ? (
              <div className="mt-6 flex items-center gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.value}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-gold-light transition duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-maroon-deeper"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/15 pt-6 text-center text-xs text-cream/55 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {settings.brandName}. All rights
            reserved.
          </p>
          <p>Shadi · Valima · Corporate Events · Family Dawats</p>
        </div>
      </div>
    </footer>
  );
}
