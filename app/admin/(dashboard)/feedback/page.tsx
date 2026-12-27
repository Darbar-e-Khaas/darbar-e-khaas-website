"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FileText,
  Loader2,
  Mail,
  Phone,
  Reply,
  Star,
  Trash2,
} from "lucide-react";
import { apiFetch } from "@/lib/client";
import { formatDate, telLink } from "@/lib/utils";
import type { Feedback, FeedbackStatus } from "@/lib/types";
import {
  btnGhost,
  EmptyState,
  iconBtnDanger,
  inputCls,
  PageHeader,
  StatusBadge,
} from "@/components/admin/ui";

const statusTabs: { value: "all" | FeedbackStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "reviewed", label: "Reviewed" },
  { value: "resolved", label: "Resolved" },
];

function formatBytes(bytes: number) {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AdminFeedbackPage() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | FeedbackStatus>("all");
  const [busyId, setBusyId] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch<Feedback[]>("/api/admin/feedback");
      setFeedbacks(data);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : "Could not load feedback."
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
      all: feedbacks.length,
      new: 0,
      reviewed: 0,
      resolved: 0,
    };
    for (const item of feedbacks) {
      base[item.status] = (base[item.status] || 0) + 1;
    }
    return base;
  }, [feedbacks]);

  const filtered =
    filter === "all"
      ? feedbacks
      : feedbacks.filter((item) => item.status === filter);

  const updateStatus = async (id: string, status: FeedbackStatus) => {
    setBusyId(id);
    setError("");
    try {
      const updated = await apiFetch<Feedback>(`/api/admin/feedback/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setFeedbacks((previous) =>
        previous.map((item) => (item._id === id ? updated : item))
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

  const removeFeedback = async (item: Feedback) => {
    if (!window.confirm(`Delete feedback from "${item.name}"?`)) return;
    setBusyId(item._id);
    setError("");
    try {
      await apiFetch(`/api/admin/feedback/${item._id}`, { method: "DELETE" });
      setFeedbacks((previous) =>
        previous.filter((row) => row._id !== item._id)
      );
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete feedback."
      );
    } finally {
      setBusyId("");
    }
  };

  return (
    <div>
      <PageHeader
        title="Feedback"
        description="Feedback submitted through the Darbar-E-Khaas feedback portal. Update status, view attachments and reply by email."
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
                ? "rounded-full border border-gold bg-maroon px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-cream-light"
                : "rounded-full border border-gold/35 bg-cream-light px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-maroon transition hover:border-gold hover:bg-cream-dark"
            }
          >
            {tab.label} ({counts[tab.value] || 0})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-ink-soft">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Loading feedback...
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          title={
            feedbacks.length === 0
              ? "No feedback yet"
              : "No feedback with this status"
          }
          description={
            feedbacks.length === 0
              ? "Feedback submitted through the standalone feedback portal will appear here."
              : "Try a different status filter."
          }
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <article
              key={item._id}
              className="rounded-3xl border border-gold/25 bg-cream-light p-5 shadow-card"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
                      {item.name}
                    </h2>
                    <span className="rounded-full border border-gold/40 bg-cream px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                      {item.category}
                    </span>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">
                    Received {formatDate(item.createdAt)}
                    {item.emailStatus ? ` · Email: ${item.emailStatus}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    className={inputCls + " !w-auto !py-2 !text-xs"}
                    value={item.status}
                    disabled={busyId === item._id}
                    onChange={(event) =>
                      updateStatus(
                        item._id,
                        event.target.value as FeedbackStatus
                      )
                    }
                    aria-label={`Update status for feedback from ${item.name}`}
                  >
                    <option value="new">New</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="resolved">Resolved</option>
                  </select>
                  <a
                    href={`mailto:${item.email}?subject=${encodeURIComponent(
                      `Re: ${item.subject}`
                    )}`}
                    className={btnGhost + " !px-3 !py-2 !text-[10px]"}
                  >
                    <Reply className="h-3.5 w-3.5" />
                    Reply
                  </a>
                  <button
                    type="button"
                    aria-label={`Delete feedback from ${item.name}`}
                    className={iconBtnDanger}
                    disabled={busyId === item._id}
                    onClick={() => removeFeedback(item)}
                  >
                    {busyId === item._id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <h3 className="mt-4 font-display text-base font-semibold tracking-wide text-maroon">
                {item.subject}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink">
                <a
                  href={`mailto:${item.email}`}
                  className="inline-flex items-center gap-2 break-all transition hover:text-maroon"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-dark" />
                  {item.email}
                </a>
                {item.phone ? (
                  <a
                    href={telLink(item.phone)}
                    className="inline-flex items-center gap-2 transition hover:text-maroon"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-gold-dark" />
                    {item.phone}
                  </a>
                ) : null}
                {item.rating ? (
                  <span className="inline-flex items-center gap-1 text-gold-dark">
                    {Array.from({ length: item.rating }).map((_, index) => (
                      <Star key={index} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                ) : null}
              </div>

              <p className="mt-3 whitespace-pre-line rounded-2xl border border-gold/20 bg-cream px-4 py-3 font-serif text-base leading-relaxed text-ink-soft">
                {item.message}
              </p>

              {item.attachments.length > 0 ? (
                <div className="mt-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                    Attachments ({item.attachments.length})
                  </p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {item.attachments.map((attachment, index) => {
                      const isImage =
                        attachment.resourceType === "image" &&
                        !/\.(pdf|docx?|xlsx?|pptx?|txt)(\?|$)/i.test(
                          attachment.url
                        );
                      return isImage ? (
                        <a
                          key={`${attachment.publicId}-${index}`}
                          href={attachment.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={attachment.name}
                          className="group relative h-24 w-36 overflow-hidden rounded-2xl border border-gold/30 bg-cream-dark shadow-card"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={attachment.url}
                            alt={attachment.name || "Attachment"}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        </a>
                      ) : (
                        <a
                          key={`${attachment.publicId}-${index}`}
                          href={attachment.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-2xl border border-gold/30 bg-cream px-3.5 py-2 text-xs font-semibold text-maroon transition hover:border-gold hover:bg-cream-dark"
                        >
                          <FileText className="h-4 w-4 shrink-0 text-gold-dark" />
                          <span className="max-w-[180px] truncate">
                            {attachment.name || "Document"}
                          </span>
                          {attachment.bytes ? (
                            <span className="text-ink-soft">
                              ({formatBytes(attachment.bytes)})
                            </span>
                          ) : null}
                        </a>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
