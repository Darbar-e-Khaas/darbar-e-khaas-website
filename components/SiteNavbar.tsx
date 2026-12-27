"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { Emblem } from "./Emblem";
import { cn, telLink } from "@/lib/utils";
import type { SiteSettings } from "@/lib/types";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteNavbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (!open) {
        if (y > 170 && y > lastScroll.current + 6) setHidden(true);
        else if (y < lastScroll.current - 6 || y < 100) setHidden(false);
      }
      lastScroll.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) setHidden(false);
  }, [open]);

  const phone = settings.phones[0];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-gold/20 bg-maroon-deeper/90 text-cream backdrop-blur-xl transition-all duration-500",
        scrolled && "bg-maroon-deeper/95 shadow-royal",
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <div className="hidden border-b border-gold/10 py-1.5 text-[11px] tracking-wide text-cream/70 lg:block">
        <div className="shell flex items-center justify-between">
          <p>Taste That Makes Memories · Karachi&apos;s Premium Catering</p>
          <div className="flex items-center gap-5">
            {phone ? (
              <a
                href={telLink(phone)}
                className="inline-flex items-center gap-1.5 transition hover:text-gold-light"
              >
                <Phone className="h-3 w-3" />
                {phone}
              </a>
            ) : null}
            {settings.email ? (
              <a
                href={`mailto:${settings.email}`}
                className="transition hover:text-gold-light"
              >
                {settings.email}
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          {settings.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={settings.logoUrl}
              alt={settings.brandName}
              className="h-11 w-auto transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <Emblem className="h-12 w-12 shrink-0 text-gold-light transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105" />
          )}
          <span className="leading-tight">
            <span className="block font-display text-[17px] font-bold tracking-[0.08em] text-cream-light sm:text-xl">
              {settings.brandName.toUpperCase()}
            </span>
            <span className="hidden text-[9px] font-semibold uppercase tracking-[0.24em] text-gold-light sm:block">
              {settings.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 font-sans text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-gold-light after:transition-transform after:duration-300 hover:after:scale-x-100",
                  active
                    ? "text-gold-light after:scale-x-100"
                    : "text-cream/80 hover:text-gold-light"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="btn-gold !px-5 !py-2.5 !text-[11px]"
          >
            Book Now
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold-light transition hover:bg-gold/10 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="overflow-hidden border-t border-gold/15 bg-maroon-deeper lg:hidden"
          >
            <div className="shell flex flex-col py-3">
              {links.map((link, index) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.04, duration: 0.35 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "block border-b border-gold/10 py-3 font-sans text-sm font-semibold uppercase tracking-[0.14em] transition",
                        active
                          ? "text-gold-light"
                          : "text-cream/85 hover:text-gold-light"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              <Link href="/contact" className="btn-gold mt-4">
                Book Your Event
              </Link>
              {phone ? (
                <a
                  href={telLink(phone)}
                  className="mt-4 inline-flex items-center justify-center gap-2 text-sm text-cream/80"
                >
                  <Phone className="h-4 w-4 text-gold-light" />
                  {phone}
                </a>
              ) : null}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
