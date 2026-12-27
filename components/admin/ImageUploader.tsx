"use client";

import { useRef, useState } from "react";
import { ImageIcon, Loader2, Trash2, Upload } from "lucide-react";
import { apiFetch } from "@/lib/client";
import { btnGhost } from "./ui";

export function ImageUploader({
  value,
  onChange,
  folder = "general",
  label = "Upload Image",
}: {
  value: string;
  onChange: (url: string, publicId: string) => void;
  folder?: string;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError("");
    const form = new FormData();
    form.append("file", file);
    form.append("folder", folder);
    setUploading(true);
    try {
      const result = await apiFetch<{ url: string; publicId: string }>(
        "/api/admin/upload",
        { method: "POST", body: form }
      );
      onChange(result.url, result.publicId);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error ? uploadError.message : "Upload failed"
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex h-24 w-36 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gold/30 bg-cream-dark">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt="Preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <ImageIcon className="h-7 w-7 text-gold-dark/60" />
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => handleFile(event.target.files?.[0])}
          />
          <button
            type="button"
            className={btnGhost}
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5" />
            )}
            {uploading ? "Uploading..." : value ? "Replace Image" : label}
          </button>
          {value ? (
            <button
              type="button"
              className={btnGhost + " !border-red-200 !text-red-700 hover:!bg-red-50"}
              onClick={() => onChange("", "")}
              disabled={uploading}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </button>
          ) : null}
        </div>
      </div>
      {error ? <p className="mt-2 text-xs text-red-700">{error}</p> : null}
      <p className="mt-2 text-[11px] text-ink-soft">
        Image Cloudinary par upload hoti hai. Max 10MB.
      </p>
    </div>
  );
}
