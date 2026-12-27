"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/client";
import type { Testimonial } from "@/lib/types";
import { Modal } from "@/components/admin/Modal";
import {
  btnGhost,
  btnGold,
  btnPrimary,
  EmptyState,
  Field,
  iconBtn,
  iconBtnDanger,
  inputCls,
  PageHeader,
  Toggle,
} from "@/components/admin/ui";

type FormState = {
  clientName: string;
  eventType: string;
  message: string;
  rating: string;
  sortOrder: string;
  isApproved: boolean;
  isFeatured: boolean;
};

const emptyForm: FormState = {
  clientName: "",
  eventType: "",
  message: "",
  rating: "5",
  sortOrder: "0",
  isApproved: true,
  isFeatured: true,
};

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch<Testimonial[]>("/api/admin/testimonials");
      setItems(data);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : "Could not load testimonials."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openModal = (item?: Testimonial) => {
    setFormError("");
    if (item) {
      setEditing(item);
      setForm({
        clientName: item.clientName,
        eventType: item.eventType,
        message: item.message,
        rating: String(item.rating),
        sortOrder: String(item.sortOrder),
        isApproved: item.isApproved,
        isFeatured: item.isFeatured,
      });
    } else {
      setEditing(null);
      setForm(emptyForm);
    }
    setModalOpen(true);
  };

  const save = async () => {
    setSaving(true);
    setFormError("");
    try {
      const payload = {
        clientName: form.clientName,
        eventType: form.eventType,
        message: form.message,
        rating: Number(form.rating) || 5,
        imageUrl: editing?.imageUrl || "",
        isApproved: form.isApproved,
        isFeatured: form.isFeatured,
        sortOrder: Number(form.sortOrder) || 0,
      };

      if (editing) {
        const updated = await apiFetch<Testimonial>(
          `/api/admin/testimonials/${editing._id}`,
          { method: "PUT", body: JSON.stringify(payload) }
        );
        setItems((previous) =>
          previous.map((item) => (item._id === editing._id ? updated : item))
        );
      } else {
        const created = await apiFetch<Testimonial>(
          "/api/admin/testimonials",
          { method: "POST", body: JSON.stringify(payload) }
        );
        setItems((previous) => [...previous, created]);
      }
      setModalOpen(false);
    } catch (saveError) {
      setFormError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save testimonial."
      );
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item: Testimonial) => {
    if (!window.confirm(`Delete testimonial from "${item.clientName}"?`)) return;
    setError("");
    try {
      await apiFetch(`/api/admin/testimonials/${item._id}`, {
        method: "DELETE",
      });
      setItems((previous) => previous.filter((row) => row._id !== item._id));
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete testimonial."
      );
    }
  };

  const ordered = [...items].sort(
    (a, b) =>
      Number(b.isApproved) - Number(a.isApproved) || a.sortOrder - b.sortOrder
  );

  return (
    <div>
      <PageHeader
        title="Testimonials"
        description="Guest reviews shown on the home page. Only approved testimonials appear on the website."
      >
        <button type="button" className={btnGold} onClick={() => openModal()}>
          <Plus className="h-3.5 w-3.5" />
          Add Testimonial
        </button>
      </PageHeader>

      {error ? (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-ink-soft">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Loading testimonials...
        </div>
      ) : ordered.length === 0 ? (
        <EmptyState
          title="No testimonials yet"
          description="Add guest reviews to build trust with visitors."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ordered.map((item) => (
            <article
              key={item._id}
              className="flex flex-col rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-0.5 text-gold-dark">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {item.isApproved ? (
                    <span className="rounded-full border border-green-200 bg-green-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-green-700">
                      Approved
                    </span>
                  ) : (
                    <span className="rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-red-700">
                      Hidden
                    </span>
                  )}
                </div>
              </div>
              <p className="mt-3 flex-1 font-serif text-base leading-relaxed text-ink-soft">
                &ldquo;{item.message}&rdquo;
              </p>
              <div className="mt-4 border-t border-gold/15 pt-3">
                <p className="font-display text-sm font-semibold tracking-wide text-maroon">
                  {item.clientName}
                </p>
                {item.eventType ? (
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                    {item.eventType}
                  </p>
                ) : null}
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-ink-soft">
                    Order: {item.sortOrder}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Edit testimonial from ${item.clientName}`}
                      className={iconBtn}
                      onClick={() => openModal(item)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete testimonial from ${item.clientName}`}
                      className={iconBtnDanger}
                      onClick={() => remove(item)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit Testimonial" : "Add Testimonial"}
      >
        <div className="space-y-4">
          {formError ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {formError}
            </p>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Client Name">
              <input
                className={inputCls}
                placeholder="e.g. Ahmed Raza"
                value={form.clientName}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    clientName: event.target.value,
                  }))
                }
              />
            </Field>
            <Field label="Event Type / Location">
              <input
                className={inputCls}
                placeholder="e.g. Walima · Karachi"
                value={form.eventType}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    eventType: event.target.value,
                  }))
                }
              />
            </Field>
          </div>
          <Field label="Message">
            <textarea
              rows={4}
              className={inputCls + " resize-y"}
              placeholder="What did the client say about the food and service?"
              value={form.message}
              onChange={(event) =>
                setForm((previous) => ({
                  ...previous,
                  message: event.target.value,
                }))
              }
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Rating">
              <select
                className={inputCls}
                value={form.rating}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    rating: event.target.value,
                  }))
                }
              >
                {[5, 4, 3, 2, 1].map((value) => (
                  <option key={value} value={value}>
                    {value} Star{value === 1 ? "" : "s"}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Sort Order" hint="Lower numbers appear first.">
              <input
                type="number"
                className={inputCls}
                value={form.sortOrder}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    sortOrder: event.target.value,
                  }))
                }
              />
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Toggle
              checked={form.isApproved}
              onChange={(value) =>
                setForm((previous) => ({ ...previous, isApproved: value }))
              }
              label="Approved — show on website"
            />
            <Toggle
              checked={form.isFeatured}
              onChange={(value) =>
                setForm((previous) => ({ ...previous, isFeatured: value }))
              }
              label="Featured"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className={btnGhost}
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className={btnPrimary}
              disabled={saving}
              onClick={save}
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : null}
              {editing ? "Save Changes" : "Create Testimonial"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
