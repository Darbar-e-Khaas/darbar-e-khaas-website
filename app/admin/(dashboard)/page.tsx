"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Images,
  Inbox,
  Loader2,
  MessageSquare,
  MessageSquareQuote,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { apiFetch } from "@/lib/client";
import { formatDate, waLink } from "@/lib/utils";
import type { Inquiry } from "@/lib/types";
import {
  btnGhost,
  EmptyState,
  PageHeader,
  StatusBadge,
} from "@/components/admin/ui";

interface StatsResponse {
  inquiries: { total: number; new: number };
  feedback: { total: number; new: number };
  menuItems: number;
  services: number;
  gallery: number;
  testimonials: number;
  recent: Inquiry[];
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch<StatsResponse>("/api/admin/stats")
      .then((data) => setStats(data))
      .catch((fetchError) =>
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Could not load dashboard data."
        )
      )
      .finally(() => setLoading(false));
  }, []);

  const cards = stats
    ? [
        {
          label: "New Inquiries",
          value: stats.inquiries.new,
          icon: Inbox,
          highlight: true,
        },
        {
          label: "New Feedback",
          value: stats.feedback.new,
          icon: MessageSquare,
          highlight: true,
        },
        {
          label: "Total Inquiries",
          value: stats.inquiries.total,
          icon: Inbox,
        },
        {
          label: "Total Feedback",
          value: stats.feedback.total,
          icon: MessageSquare,
        },
        {
          label: "Menu Items",
          value: stats.menuItems,
          icon: UtensilsCrossed,
        },
        { label: "Services", value: stats.services, icon: Sparkles },
        { label: "Gallery Photos", value: stats.gallery, icon: Images },
        {
          label: "Testimonials",
          value: stats.testimonials,
          icon: MessageSquareQuote,
        },
      ]
    : [];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of your website content and the latest booking inquiries."
      >
        <Link href="/admin/feedback" className={btnGhost}>
          View Feedback
        </Link>
        <Link href="/admin/content" className={btnGhost}>
          Edit Website Content
        </Link>
        <Link href="/admin/menu" className={btnGhost}>
          Manage Menu
        </Link>
      </PageHeader>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          <p className="font-semibold">Could not load dashboard</p>
          <p className="mt-1">{error}</p>
        </div>
      ) : null}

      {loading ? (
        <div className="flex items-center justify-center py-20 text-ink-soft">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Loading dashboard...
        </div>
      ) : null}

      {stats ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className={
                    card.highlight
                      ? "relative overflow-hidden rounded-2xl border border-gold/50 bg-maroon p-5 text-cream shadow-royal"
                      : "rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card"
                  }
                >
                  {card.highlight ? (
                    <div className="royal-pattern absolute inset-0 opacity-40" />
                  ) : null}
                  <div
                    className={
                      card.highlight
                        ? "relative z-10 flex items-center justify-between"
                        : "flex items-center justify-between"
                    }
                  >
                    <p
                      className={
                        card.highlight
                          ? "text-[11px] font-bold uppercase tracking-[0.14em] text-gold-light"
                          : "text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft"
                      }
                    >
                      {card.label}
                    </p>
                    <Icon
                      className={
                        card.highlight
                          ? "h-5 w-5 text-gold-light"
                          : "h-5 w-5 text-gold-dark"
                      }
                    />
                  </div>
                  <p
                    className={
                      card.highlight
                        ? "relative z-10 mt-3 font-display text-4xl font-bold text-cream-light"
                        : "mt-3 font-display text-4xl font-bold text-maroon"
                    }
                  >
                    {card.value}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-gold/25 bg-cream-light shadow-card">
            <div className="flex items-center justify-between border-b border-gold/20 px-5 py-4">
              <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
                Recent Inquiries
              </h2>
              <Link
                href="/admin/inquiries"
                className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark transition hover:text-maroon"
              >
                View All
              </Link>
            </div>

            {stats.recent.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  title="No inquiries yet"
                  description="Booking form submissions from the website will appear here."
                />
              </div>
            ) : (
              <div className="divide-y divide-gold/15">
                {stats.recent.map((inquiry) => (
                  <div
                    key={inquiry._id}
                    className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-ink">{inquiry.name}</p>
                        <StatusBadge status={inquiry.status} />
                      </div>
                      <p className="mt-1 text-sm text-ink-soft">
                        {inquiry.phone}
                        {inquiry.eventType ? ` · ${inquiry.eventType}` : ""}
                        {inquiry.eventDate ? ` · ${inquiry.eventDate}` : ""}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-soft/80">
                        Received {formatDate(inquiry.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={waLink(inquiry.phone)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={btnGhost + " !px-3 !py-1.5 !text-[10px]"}
                      >
                        WhatsApp
                      </a>
                      <Link
                        href="/admin/inquiries"
                        className={btnGhost + " !px-3 !py-1.5 !text-[10px]"}
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-base font-semibold tracking-wide text-maroon">
                  Menu Price Visibility
                </h3>
                <p className="mt-1 text-sm text-ink-soft">
                  Toggle prices on or off from Settings — the website updates
                  instantly.
                </p>
              </div>
              <Link href="/admin/settings" className={btnGhost}>
                Open Settings
              </Link>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
