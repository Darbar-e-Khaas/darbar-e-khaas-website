"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Loader2, Mail, MapPin, Phone, Trash2, Users } from "lucide-react";
import { apiFetch } from "@/lib/client";
import { formatDate, telLink, waLink } from "@/lib/utils";
import type { Inquiry, InquiryStatus } from "@/lib/types";
import {
  btnGhost,
  EmptyState,
  iconBtnDanger,
  inputCls,
  PageHeader,
  StatusBadge,
} from "@/components/admin/ui";

const statusTabs: { value: "all" | InquiryStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "confirmed", label: "Confirmed" },
  { value: "cancelled", label: "Cancelled" },
];

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | InquiryStatus>("all");
  const [busyId, setBusyId] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch<Inquiry[]>("/api/admin/inquiries");
      setInquiries(data);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : "Could not load inquiries."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(() => {
    const base: Record<string, number> = {
      all: inquiries.length,
      new: 0,
      contacted: 0,
      confirmed: 0,
      cancelled: 0,
    };
    for (const inquiry of inquiries) {
      base[inquiry.status] = (base[inquiry.status] || 0) + 1;
    }
    return base;
  }, [inquiries]);

  const filtered =
    filter === "all"
      ? inquiries
      : inquiries.filter((inquiry) => inquiry.status === filter);

  const updateStatus = async (id: string, status: InquiryStatus) => {
    setBusyId(id);
    setError("");
    try {
      const updated = await apiFetch<Inquiry>(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setInquiries((previous) =>
        previous.map((inquiry) => (inquiry._id === id ? updated : inquiry))
      );
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Could not update status."
      );
    } finally {
      setBusyId("");
    }
  };

  const removeInquiry = async (inquiry: Inquiry) => {
    if (!window.confirm(`Delete inquiry from "${inquiry.name}"?`)) return;
    setBusyId(inquiry._id);
    setError("");
    try {
      await apiFetch(`/api/admin/inquiries/${inquiry._id}`, {
        method: "DELETE",
      });
      setInquiries((previous) =>
        previous.filter((item) => item._id !== inquiry._id)
      );
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete inquiry."
      );
    } finally {
      setBusyId("");
    }
  };

  return (
    <div>
      <PageHeader
        title="Inquiries"
        description="Booking requests submitted from the website contact form. Update status, call or WhatsApp directly."
      >
        <button type="button" className={btnGhost} onClick={load}>
          Refresh
        </button>
      </PageHeader>

      {error ? (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="mb-5 flex flex-wrap gap-2">
        {statusTabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setFilter(tab.value)}
            className={
              filter === tab.value
                ? "rounded-2xl border border-gold bg-maroon px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-cream-light"
                : "rounded-2xl border border-gold/35 bg-cream-light px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-maroon transition hover:border-gold hover:bg-cream-dark"
            }
          >
            {tab.label} ({counts[tab.value] || 0})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-ink-soft">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Loading inquiries...
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          title={
            inquiries.length === 0
              ? "No inquiries yet"
              : "No inquiries with this status"
          }
          description={
            inquiries.length === 0
              ? "When visitors submit the booking form on the website, their requests will appear here."
              : "Try a different status filter."
          }
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((inquiry) => (
            <article
              key={inquiry._id}
              className="rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
                      {inquiry.name}
                    </h2>
                    <StatusBadge status={inquiry.status} />
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">
                    Received {formatDate(inquiry.createdAt)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    className={inputCls + " !w-auto !py-2 !text-xs"}
                    value={inquiry.status}
                    disabled={busyId === inquiry._id}
                    onChange={(event) =>
                      updateStatus(
                        inquiry._id,
                        event.target.value as InquiryStatus
                      )
                    }
                    aria-label={`Update status for ${inquiry.name}`}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <a
                    href={waLink(
                      inquiry.phone,
                      `Assalam-o-Alaikum ${inquiry.name}! Darbar-E-Khaas se baat kar rahe hain aap ke catering inquiry ke baare mein.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={btnGhost + " !px-3 !py-2 !text-[10px]"}
                  >
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    aria-label={`Delete inquiry from ${inquiry.name}`}
                    className={iconBtnDanger}
                    disabled={busyId === inquiry._id}
                    onClick={() => removeInquiry(inquiry)}
                  >
                    {busyId === inquiry._id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 grid gap-2.5 text-sm text-ink sm:grid-cols-2 lg:grid-cols-3">
                <a
                  href={telLink(inquiry.phone)}
                  className="inline-flex items-center gap-2 text-ink transition hover:text-maroon"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-dark" />
                  {inquiry.phone}
                </a>
                {inquiry.email ? (
                  <a
                    href={`mailto:${inquiry.email}`}
                    className="inline-flex items-center gap-2 break-all text-ink transition hover:text-maroon"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-gold-dark" />
                    {inquiry.email}
                  </a>
                ) : null}
                {inquiry.eventType ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                      Event
                    </span>
                    {inquiry.eventType}
                  </span>
                ) : null}
                {inquiry.eventDate ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                      Date
                    </span>
                    {inquiry.eventDate}
                  </span>
                ) : null}
                {inquiry.guestCount ? (
                  <span className="inline-flex items-center gap-2">
                    <Users className="h-4 w-4 shrink-0 text-gold-dark" />
                    {inquiry.guestCount} guests
                  </span>
                ) : null}
                {inquiry.venue ? (
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-gold-dark" />
                    {inquiry.venue}
                  </span>
                ) : null}
              </div>

              {inquiry.message ? (
                <p className="mt-4 rounded-2xl border border-gold/20 bg-cream px-4 py-3 font-serif text-base leading-relaxed text-ink-soft">
                  {inquiry.message}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
