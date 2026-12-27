"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/client";
import type { Service } from "@/lib/types";
import { ImageUploader } from "@/components/admin/ImageUploader";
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

type ServiceForm = {
  title: string;
  description: string;
  features: string;
  imageUrl: string;
  publicId: string;
  isActive: boolean;
  sortOrder: string;
};

const emptyForm: ServiceForm = {
  title: "",
  description: "",
  features: "",
  imageUrl: "",
  publicId: "",
  isActive: true,
  sortOrder: "0",
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState<ServiceForm>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch<Service[]>("/api/admin/services");
      setServices(data);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : "Could not load services."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openModal = (service?: Service) => {
    setFormError("");
    if (service) {
      setEditing(service);
      setForm({
        title: service.title,
        description: service.description,
        features: service.features.join("\n"),
        imageUrl: service.imageUrl,
        publicId: service.publicId || "",
        isActive: service.isActive,
        sortOrder: String(service.sortOrder),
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
        title: form.title,
        description: form.description,
        features: form.features
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
        imageUrl: form.imageUrl,
        publicId: form.publicId,
        isActive: form.isActive,
        sortOrder: Number(form.sortOrder) || 0,
      };

      if (editing) {
        const updated = await apiFetch<Service>(
          `/api/admin/services/${editing._id}`,
          { method: "PUT", body: JSON.stringify(payload) }
        );
        setServices((previous) =>
          previous.map((service) =>
            service._id === editing._id ? updated : service
          )
        );
      } else {
        const created = await apiFetch<Service>("/api/admin/services", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setServices((previous) => [...previous, created]);
      }
      setModalOpen(false);
    } catch (saveError) {
      setFormError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save service."
      );
    } finally {
      setSaving(false);
    }
  };

  const remove = async (service: Service) => {
    if (!window.confirm(`Delete service "${service.title}"?`)) return;
    setError("");
    try {
      await apiFetch(`/api/admin/services/${service._id}`, {
        method: "DELETE",
      });
      setServices((previous) =>
        previous.filter((item) => item._id !== service._id)
      );
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete service."
      );
    }
  };

  const ordered = [...services].sort(
    (a, b) => a.sortOrder - b.sortOrder || a.title.localeCompare(b.title)
  );

  return (
    <div>
      <PageHeader
        title="Services"
        description="Manage the services shown on the home page and services page."
      >
        <button type="button" className={btnGold} onClick={() => openModal()}>
          <Plus className="h-3.5 w-3.5" />
          Add Service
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
          Loading services...
        </div>
      ) : ordered.length === 0 ? (
        <EmptyState
          title="No services yet"
          description="Add your first service to display it on the website."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {ordered.map((service) => (
            <article
              key={service._id}
              className="flex flex-col overflow-hidden rounded-2xl border border-gold/25 bg-cream-light shadow-card"
            >
              <div className="relative h-44 overflow-hidden bg-cream-dark">
                {service.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs font-semibold uppercase tracking-wider text-ink-soft/50">
                    No image
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-deeper/60 via-transparent to-transparent" />
                {!service.isActive ? (
                  <span className="absolute right-2.5 top-2.5 rounded-2xl bg-maroon px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-cream-light">
                    Hidden
                  </span>
                ) : null}
                <h3 className="absolute bottom-3 left-4 right-4 font-display text-base font-semibold tracking-wide text-cream-light">
                  {service.title}
                </h3>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="line-clamp-2 font-serif text-base leading-snug text-ink-soft">
                  {service.description || "No description added."}
                </p>
                {service.features.length > 0 ? (
                  <ul className="mt-2 space-y-1 text-xs text-ink-soft">
                    {service.features.slice(0, 3).map((feature) => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-3 flex items-center justify-between border-t border-gold/15 pt-3">
                  <span className="text-xs text-ink-soft">
                    Order: {service.sortOrder} · /{service.slug}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Edit ${service.title}`}
                      className={iconBtn}
                      onClick={() => openModal(service)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${service.title}`}
                      className={iconBtnDanger}
                      onClick={() => remove(service)}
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
        title={editing ? "Edit Service" : "Add Service"}
        wide
      >
        <div className="space-y-4">
          {formError ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {formError}
            </p>
          ) : null}
          <Field label="Service Title">
            <input
              className={inputCls}
              placeholder="e.g. Weddings & Valima"
              value={form.title}
              onChange={(event) =>
                setForm((previous) => ({
                  ...previous,
                  title: event.target.value,
                }))
              }
            />
          </Field>
          <Field label="Description">
            <textarea
              rows={3}
              className={inputCls + " resize-y"}
              placeholder="Short description shown on cards and the services page"
              value={form.description}
              onChange={(event) =>
                setForm((previous) => ({
                  ...previous,
                  description: event.target.value,
                }))
              }
            />
          </Field>
          <Field label="Features" hint="One feature per line.">
            <textarea
              rows={4}
              className={inputCls + " resize-y"}
              placeholder={"Custom multi-course menus\nLive BBQ & dessert stations\nElegant service staff"}
              value={form.features}
              onChange={(event) =>
                setForm((previous) => ({
                  ...previous,
                  features: event.target.value,
                }))
              }
            />
          </Field>
          <Field label="Service Image">
            <ImageUploader
              value={form.imageUrl}
              folder="services"
              onChange={(url, publicId) =>
                setForm((previous) => ({
                  ...previous,
                  imageUrl: url,
                  publicId,
                }))
              }
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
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
            <div className="flex items-end pb-2">
              <Toggle
                checked={form.isActive}
                onChange={(value) =>
                  setForm((previous) => ({ ...previous, isActive: value }))
                }
                label="Visible on website"
              />
            </div>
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
              {editing ? "Save Changes" : "Create Service"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
