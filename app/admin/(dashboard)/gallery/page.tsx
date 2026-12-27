"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ImagePlus, Loader2, Pencil, Trash2, Upload } from "lucide-react";
import { apiFetch } from "@/lib/client";
import type { GalleryImage } from "@/lib/types";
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

type EditForm = {
  title: string;
  eventType: string;
  imageUrl: string;
  publicId: string;
  isFeatured: boolean;
  sortOrder: string;
};

export default function AdminGalleryPage() {
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [eventType, setEventType] = useState("Wedding");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState("");
  const [uploadError, setUploadError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryImage | null>(null);
  const [form, setForm] = useState<EditForm>({
    title: "",
    eventType: "Wedding",
    imageUrl: "",
    publicId: "",
    isFeatured: false,
    sortOrder: "0",
  });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch<GalleryImage[]>("/api/admin/gallery");
      setGallery(data);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : "Could not load gallery."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const uploadFiles = async () => {
    if (files.length === 0) {
      setUploadError("Please select at least one image.");
      return;
    }
    setUploading(true);
    setUploadError("");
    const created: GalleryImage[] = [];
    let nextOrder =
      gallery.reduce((max, image) => Math.max(max, image.sortOrder), 0) + 1;

    try {
      for (let index = 0; index < files.length; index += 1) {
        setProgress(`Uploading ${index + 1} of ${files.length}...`);
        const uploadForm = new FormData();
        uploadForm.append("file", files[index]);
        uploadForm.append("folder", "gallery");
        const uploaded = await apiFetch<{ url: string; publicId: string }>(
          "/api/admin/upload",
          { method: "POST", body: uploadForm }
        );
        const document = await apiFetch<GalleryImage>("/api/admin/gallery", {
          method: "POST",
          body: JSON.stringify({
            title: "",
            eventType: eventType.trim() || "Catering",
            imageUrl: uploaded.url,
            publicId: uploaded.publicId,
            isFeatured: false,
            sortOrder: nextOrder++,
          }),
        });
        created.push(document);
      }
      setGallery((previous) => [...previous, ...created]);
      setFiles([]);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (uploadFailure) {
      if (created.length > 0) {
        setGallery((previous) => [...previous, ...created]);
      }
      setUploadError(
        uploadFailure instanceof Error
          ? uploadFailure.message
          : "Upload failed. Please try again."
      );
    } finally {
      setUploading(false);
      setProgress("");
    }
  };

  const openModal = (image: GalleryImage) => {
    setEditing(image);
    setForm({
      title: image.title,
      eventType: image.eventType,
      imageUrl: image.imageUrl,
      publicId: image.publicId || "",
      isFeatured: image.isFeatured,
      sortOrder: String(image.sortOrder),
    });
    setFormError("");
    setModalOpen(true);
  };

  const save = async () => {
    if (!editing) return;
    setSaving(true);
    setFormError("");
    try {
      const payload = {
        title: form.title,
        eventType: form.eventType,
        imageUrl: form.imageUrl,
        publicId: form.publicId,
        isFeatured: form.isFeatured,
        sortOrder: Number(form.sortOrder) || 0,
      };
      const updated = await apiFetch<GalleryImage>(
        `/api/admin/gallery/${editing._id}`,
        { method: "PUT", body: JSON.stringify(payload) }
      );
      setGallery((previous) =>
        previous.map((image) => (image._id === editing._id ? updated : image))
      );
      setModalOpen(false);
    } catch (saveError) {
      setFormError(
        saveError instanceof Error ? saveError.message : "Could not save image."
      );
    } finally {
      setSaving(false);
    }
  };

  const remove = async (image: GalleryImage) => {
    if (!window.confirm("Delete this gallery image permanently?")) return;
    setError("");
    try {
      await apiFetch(`/api/admin/gallery/${image._id}`, { method: "DELETE" });
      setGallery((previous) =>
        previous.filter((item) => item._id !== image._id)
      );
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete image."
      );
    }
  };

  const ordered = [...gallery].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

  return (
    <div>
      <PageHeader
        title="Gallery"
        description="Upload and organise event photos. Images are stored on Cloudinary and removed from Cloudinary when deleted."
      />

      {error ? (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <section className="mb-8 rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
        <div className="flex items-center gap-2">
          <ImagePlus className="h-4 w-4 text-gold-dark" />
          <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
            Upload New Photos
          </h2>
        </div>
        <p className="mt-1 text-sm text-ink-soft">
          Select one or more images, choose an event type and upload them
          together.
        </p>

        {uploadError ? (
          <p className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {uploadError}
          </p>
        ) : null}

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.6fr_auto] lg:items-end">
          <Field label="Images">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={(event) =>
                setFiles(Array.from(event.target.files || []))
              }
              className="block w-full cursor-pointer rounded-2xl border border-gold/30 bg-cream-light px-3 py-2 text-sm text-ink file:mr-3 file:rounded-2xl file:border-0 file:bg-maroon file:px-3 file:py-1.5 file:text-[11px] file:font-bold file:uppercase file:tracking-wider file:text-cream-light"
            />
          </Field>
          <Field label="Event Type">
            <input
              className={inputCls}
              list="gallery-event-types"
              placeholder="e.g. Wedding"
              value={eventType}
              onChange={(event) => setEventType(event.target.value)}
            />
            <datalist id="gallery-event-types">
              {["Wedding", "Live BBQ", "Corporate", "Private Dawaat", "Catering"].map(
                (type) => (
                  <option key={type} value={type} />
                )
              )}
            </datalist>
          </Field>
          <button
            type="button"
            className={btnGold + " !py-3"}
            disabled={uploading || files.length === 0}
            onClick={uploadFiles}
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            {uploading ? progress || "Uploading..." : `Upload ${files.length || ""}`}
          </button>
        </div>
        {files.length > 0 ? (
          <p className="mt-2 text-xs text-ink-soft">
            {files.length} file(s) selected:{" "}
            {files
              .map((file) => file.name)
              .slice(0, 4)
              .join(", ")}
            {files.length > 4 ? ` +${files.length - 4} more` : ""}
          </p>
        ) : null}
      </section>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-ink-soft">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Loading gallery...
        </div>
      ) : ordered.length === 0 ? (
        <EmptyState
          title="No gallery images yet"
          description="Upload your first event photos above to showcase them on the website."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ordered.map((image) => (
            <article
              key={image._id}
              className="overflow-hidden rounded-2xl border border-gold/25 bg-cream-light shadow-card"
            >
              <div className="relative h-44 overflow-hidden bg-cream-dark">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.imageUrl}
                  alt={image.title || image.eventType}
                  className="h-full w-full object-cover"
                />
                {image.isFeatured ? (
                  <span className="absolute left-2.5 top-2.5 rounded-2xl bg-gold px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-maroon-deeper">
                    Featured
                  </span>
                ) : null}
              </div>
              <div className="p-4">
                <p className="font-display text-sm font-semibold tracking-wide text-maroon">
                  {image.title || "Untitled"}
                </p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                  {image.eventType}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-gold/15 pt-3">
                  <span className="text-xs text-ink-soft">
                    Order: {image.sortOrder}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Edit gallery image"
                      className={iconBtn}
                      onClick={() => openModal(image)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Delete gallery image"
                      className={iconBtnDanger}
                      onClick={() => remove(image)}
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
        title="Edit Gallery Image"
        wide
      >
        <div className="space-y-4">
          {formError ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {formError}
            </p>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Caption / Title">
              <input
                className={inputCls}
                placeholder="e.g. Royal Wedding Reception"
                value={form.title}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    title: event.target.value,
                  }))
                }
              />
            </Field>
            <Field label="Event Type">
              <input
                className={inputCls}
                placeholder="e.g. Wedding"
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
          <Field label="Image">
            <ImageUploader
              value={form.imageUrl}
              folder="gallery"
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
                checked={form.isFeatured}
                onChange={(value) =>
                  setForm((previous) => ({ ...previous, isFeatured: value }))
                }
                label="Featured on home page"
                hint="Featured images appear in the home page gallery preview."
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
              Save Changes
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
