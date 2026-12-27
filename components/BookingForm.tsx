"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MessageCircle, Phone } from "lucide-react";
import { apiFetch } from "@/lib/client";
import { telLink, waLink } from "@/lib/utils";

const eventTypes = [
  "Wedding & Walima",
  "Mehndi & Mayoon",
  "Corporate Event",
  "Private Dawaat",
  "Family Gathering",
  "Other",
];

type FormState = {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  venue: string;
  message: string;
  website: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  eventType: "",
  eventDate: "",
  guestCount: "",
  venue: "",
  message: "",
  website: "",
};

export function BookingForm({
  whatsapp,
  phone,
}: {
  whatsapp: string;
  phone: string;
}) {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<FormState | null>(null);

  const update = (key: keyof FormState, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  const buildWhatsAppMessage = (data: FormState) => {
    const parts = [
      "Assalam-o-Alaikum Darbar-E-Khaas!",
      `I am ${data.name}. I would like to inquire about catering${
        data.eventType ? ` for a ${data.eventType}` : ""
      }${data.eventDate ? ` on ${data.eventDate}` : ""}${
        data.guestCount ? ` for approximately ${data.guestCount} guests` : ""
      }${data.venue ? ` at ${data.venue}` : ""}.`,
      data.message ? `Details: ${data.message}` : "",
      `My phone number: ${data.phone}`,
    ];
    return parts.filter(Boolean).join("\n");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (form.website) {
      setSuccess(form);
      return;
    }

    setSubmitting(true);
    try {
      const guests = form.guestCount.trim() ? Number(form.guestCount) : null;
      await apiFetch("/api/inquiries", {
        method: "POST",
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          eventType: form.eventType,
          eventDate: form.eventDate,
          guestCount: Number.isFinite(guests) ? guests : null,
          venue: form.venue,
          message: form.message,
          website: form.website,
        }),
      });
      setSuccess(form);
      setForm(initialState);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not send your inquiry. Please try WhatsApp or call us."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    const waMessage = buildWhatsAppMessage(success);
    return (
      <div className="card-royal p-7 text-center sm:p-9">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold tracking-wide text-maroon">
          Shukriya, {success.name.split(" ")[0]}!
        </h3>
        <p className="mx-auto mt-3 max-w-md font-serif text-lg leading-relaxed text-ink-soft">
          Your inquiry has been received. Our team will contact you shortly to
          discuss your menu, guest count and a custom quote.
        </p>
        <p className="mt-3 text-sm text-ink-soft">
          Want a faster reply? Send us the same details on WhatsApp.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          {whatsapp ? (
            <a
              href={waLink(whatsapp, waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <MessageCircle className="h-4 w-4" />
              Send on WhatsApp
            </a>
          ) : null}
          {phone ? (
            <a href={telLink(phone)} className="btn-outline-gold !border-maroon !text-maroon hover:!bg-maroon hover:!text-cream-light">
              <Phone className="h-4 w-4" />
              Call Us
            </a>
          ) : null}
        </div>
        <button
          type="button"
          className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-gold-dark underline-offset-4 hover:underline"
          onClick={() => setSuccess(null)}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-royal p-6 sm:p-8">
      <h3 className="font-display text-xl font-semibold tracking-wide text-maroon">
        Send a Booking Inquiry
      </h3>
      <p className="mt-2 font-serif text-base text-ink-soft">
        Fill in the details below and our team will get back to you with a
        customized menu and quote.
      </p>

      {error ? (
        <p className="mt-4 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-royal" htmlFor="name">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            required
            minLength={2}
            className="input-royal"
            placeholder="e.g. Ahmed Raza"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
          />
        </div>
        <div>
          <label className="label-royal" htmlFor="phone">
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            required
            minLength={7}
            className="input-royal"
            placeholder="e.g. 0332 1234567"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
        </div>
        <div>
          <label className="label-royal" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="input-royal"
            placeholder="you@example.com"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
          />
        </div>
        <div>
          <label className="label-royal" htmlFor="eventType">
            Event Type
          </label>
          <select
            id="eventType"
            name="eventType"
            className="input-royal"
            value={form.eventType}
            onChange={(event) => update("eventType", event.target.value)}
          >
            <option value="">Select an event</option>
            {eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label-royal" htmlFor="eventDate">
            Event Date
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            className="input-royal"
            value={form.eventDate}
            onChange={(event) => update("eventDate", event.target.value)}
          />
        </div>
        <div>
          <label className="label-royal" htmlFor="guestCount">
            Number of Guests
          </label>
          <input
            id="guestCount"
            name="guestCount"
            type="number"
            min={1}
            max={100000}
            className="input-royal"
            placeholder="e.g. 250"
            value={form.guestCount}
            onChange={(event) => update("guestCount", event.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label-royal" htmlFor="venue">
            Venue / Location
          </label>
          <input
            id="venue"
            name="venue"
            className="input-royal"
            placeholder="e.g. Beach View Club, Karachi"
            value={form.venue}
            onChange={(event) => update("venue", event.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label-royal" htmlFor="message">
            Tell Us About Your Event
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="input-royal resize-y"
            placeholder="Menu preferences, timings, live stations, special requests..."
            value={form.message}
            onChange={(event) => update("message", event.target.value)}
          />
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-gold mt-6 w-full"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Inquiry...
          </>
        ) : (
          <>Submit Booking Inquiry</>
        )}
      </button>
      <p className="mt-3 text-center text-xs text-ink-soft">
        Prefer to talk directly? Call or WhatsApp us — we reply quickly.
      </p>
    </form>
  );
}
