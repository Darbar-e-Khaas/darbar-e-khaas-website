import type { Metadata } from "next";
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
import { getSettings } from "@/lib/data";
import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { telLink, waLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Bookings & Inquiries",
  description:
    "Book Darbar-E-Khaas catering for your wedding, walima, mehndi, corporate event or private dawat in Karachi. Send an inquiry, call us or chat on WhatsApp.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getSettings();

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
    <>
      <PageHero
        eyebrow="Bookings & Inquiries"
        title="Let's Plan Your Celebration"
        subtitle="Share your event details and our team will craft a menu and quote tailored to your guests and occasion."
        image="/images/dessert-buffet.jpg"
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-6">
            <div className="card-royal p-6 sm:p-7">
              <h2 className="font-display text-xl font-semibold tracking-wide text-maroon">
                Contact Details
              </h2>
              <span className="mt-3 block h-0.5 w-12 bg-gold" />
              <ul className="mt-5 space-y-4 text-sm text-ink">
                {settings.phones.filter(Boolean).map((phone) => (
                  <li key={phone}>
                    <a
                      href={telLink(phone)}
                      className="flex items-center gap-3 transition hover:text-maroon"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-cream text-maroon">
                        <Phone className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                          Call Us
                        </span>
                        <span className="font-semibold">{phone}</span>
                      </span>
                    </a>
                  </li>
                ))}
                {settings.whatsapp ? (
                  <li>
                    <a
                      href={waLink(
                        settings.whatsapp,
                        "Assalam-o-Alaikum! I would like to inquire about Darbar-E-Khaas catering services."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 transition hover:text-maroon"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-cream text-maroon">
                        <MessageCircle className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                          WhatsApp
                        </span>
                        <span className="font-semibold">
                          Chat with our team
                        </span>
                      </span>
                    </a>
                  </li>
                ) : null}
                {settings.email ? (
                  <li>
                    <a
                      href={`mailto:${settings.email}`}
                      className="flex items-center gap-3 transition hover:text-maroon"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-cream text-maroon">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                          Email
                        </span>
                        <span className="break-all font-semibold">
                          {settings.email}
                        </span>
                      </span>
                    </a>
                  </li>
                ) : null}
                {settings.secondaryEmail ? (
                  <li>
                    <a
                      href={`mailto:${settings.secondaryEmail}`}
                      className="flex items-center gap-3 transition hover:text-maroon"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-cream text-maroon">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                          Alternative Email
                        </span>
                        <span className="break-all font-semibold">
                          {settings.secondaryEmail}
                        </span>
                      </span>
                    </a>
                  </li>
                ) : null}
                {settings.address ? (
                  <li className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-cream text-maroon">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                        Location
                      </span>
                      <span className="font-semibold">{settings.address}</span>
                    </span>
                  </li>
                ) : null}
              </ul>

              {socials.length > 0 ? (
                <div className="mt-6 flex items-center gap-3 border-t border-gold/20 pt-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                    Follow Us
                  </span>
                  <div className="flex items-center gap-2.5">
                    {socials.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.value}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-maroon transition hover:bg-maroon hover:text-gold-light"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>

            {settings.whatsapp ? (
              <div className="relative overflow-hidden rounded-3xl bg-maroon p-6 text-cream shadow-royal sm:p-7">
                <div className="royal-pattern absolute inset-0 opacity-50" />
                <div className="relative z-10">
                  <p className="eyebrow text-gold-light">Quick Response</p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-wide text-cream-light">
                    Prefer WhatsApp?
                  </h3>
                  <p className="mt-2 font-serif text-lg leading-relaxed text-cream/75">
                    Send us your event date and guest count on WhatsApp for a
                    fast response from our team.
                  </p>
                  <a
                    href={waLink(
                      settings.whatsapp,
                      "Assalam-o-Alaikum! I would like to inquire about Darbar-E-Khaas catering services."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold mt-5"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            ) : null}

            {settings.mapEmbedUrl ? (
              <div className="overflow-hidden rounded-3xl border border-gold/30 shadow-card">
                <iframe
                  src={settings.mapEmbedUrl}
                  title="Darbar-E-Khaas location"
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.1}>
            <BookingForm
              whatsapp={settings.whatsapp}
              phone={settings.phones[0] || ""}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
