import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputCls =
  "w-full rounded-2xl border border-gold/30 bg-cream-light px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-ink-soft/50 focus:border-gold focus:ring-2 focus:ring-gold/20 disabled:opacity-60";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-2xl bg-maroon px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-cream-light transition hover:bg-maroon-light disabled:cursor-not-allowed disabled:opacity-60";

export const btnGold =
  "inline-flex items-center justify-center gap-2 rounded-2xl bg-gold-gradient px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-maroon-deeper shadow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-2xl border border-gold/40 bg-cream-light px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-maroon transition hover:border-gold hover:bg-cream-dark disabled:cursor-not-allowed disabled:opacity-60";

export const iconBtn =
  "inline-flex h-8 w-8 items-center justify-center rounded-2xl border border-gold/30 text-maroon transition hover:border-gold hover:bg-cream-dark disabled:opacity-50";

export const iconBtnDanger =
  "inline-flex h-8 w-8 items-center justify-center rounded-2xl border border-red-200 text-red-700 transition hover:border-red-400 hover:bg-red-50 disabled:opacity-50";

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-wide text-maroon sm:text-3xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-soft">
            {description}
          </p>
        ) : null}
      </div>
      {children ? (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      ) : null}
    </div>
  );
}

export function Field({
  label,
  hint,
  className,
  children,
}: {
  label: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-maroon">
        {label}
      </span>
      {children}
      {hint ? (
        <p className="mt-1 text-xs leading-relaxed text-ink-soft">{hint}</p>
      ) : null}
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative mt-0.5 h-6 w-11 shrink-0 rounded-full border transition",
          checked
            ? "border-gold-dark bg-gold"
            : "border-gold/40 bg-cream-dark"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-4 w-4 rounded-full bg-cream-light shadow transition-all",
            checked ? "left-[22px]" : "left-0.5"
          )}
        />
      </button>
      <span>
        <span className="block text-sm font-semibold text-ink">{label}</span>
        {hint ? (
          <span className="mt-0.5 block text-xs text-ink-soft">{hint}</span>
        ) : null}
      </span>
    </label>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    new: "border-gold/50 bg-gold/20 text-maroon",
    contacted: "border-blue-200 bg-blue-50 text-blue-700",
    reviewed: "border-blue-200 bg-blue-50 text-blue-700",
    confirmed: "border-green-200 bg-green-50 text-green-700",
    resolved: "border-green-200 bg-green-50 text-green-700",
    cancelled: "border-red-200 bg-red-50 text-red-700",
  };
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
        styles[status] || "border-gold/30 bg-cream-dark text-ink-soft"
      )}
    >
      {status}
    </span>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-gold/40 bg-cream-light px-5 py-10 text-center">
      <p className="font-display text-base font-semibold text-maroon">{title}</p>
      {description ? (
        <p className="mx-auto mt-1.5 max-w-md text-sm text-ink-soft">
          {description}
        </p>
      ) : null}
    </div>
  );
}
