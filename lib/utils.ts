import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "item"
  );
}

export function formatPrice(price: number | null | undefined, currency: string) {
  if (price === null || price === undefined) return "";
  const value = Number(price);
  if (!Number.isFinite(value)) return "";
  if (currency.toUpperCase() === "PKR") {
    return `Rs ${value.toLocaleString("en-PK")}`;
  }
  return `${currency} ${value.toLocaleString()}`;
}

export function waLink(number: string, text?: string) {
  const digits = (number || "").replace(/[^\d]/g, "");
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function telLink(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function formatDate(value?: string | Date | null) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
