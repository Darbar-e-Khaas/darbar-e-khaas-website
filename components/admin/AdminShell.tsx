"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  ExternalLink,
  FileText,
  Images,
  Inbox,
  LogOut,
  Menu,
  MessageSquare,
  MessageSquareQuote,
  Settings,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { Emblem } from "@/components/Emblem";
import { apiFetch } from "@/lib/client";
import { cn } from "@/lib/utils";
import type { AdminSession } from "@/lib/types";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/admin/feedback", label: "Feedback", icon: MessageSquare },
  { href: "/admin/menu", label: "Menu", icon: UtensilsCrossed },
  { href: "/admin/services", label: "Services", icon: Sparkles },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  {
    href: "/admin/testimonials",
    label: "Testimonials",
    icon: MessageSquareQuote,
  },
  { href: "/admin/content", label: "Website Content", icon: FileText },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({
  session,
  children,
}: {
  session: AdminSession;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const logout = async () => {
    setLoggingOut(true);
    try {
      await apiFetch("/api/admin/auth/logout", { method: "POST" });
    } catch {
      // Ignore and redirect to login anyway
    }
    router.push("/admin/login");
    router.refresh();
  };

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const sidebarContent = (
    <div className="flex h-full flex-col bg-maroon-deeper text-cream">
      <div className="flex items-center gap-3 border-b border-gold/15 px-5 py-5">
        <Emblem className="h-11 w-11 shrink-0 text-gold-light" />
        <div className="min-w-0 leading-tight">
          <p className="whitespace-nowrap font-display text-sm font-bold tracking-[0.06em] text-cream-light">
            DARBAR-E-KHAAS
          </p>
          <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-light">
            Admin CMS
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition",
                active
                  ? "border border-gold/30 bg-gold/15 text-gold-light"
                  : "border border-transparent text-cream/75 hover:bg-cream/5 hover:text-cream-light"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-gold/15 px-3 py-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-cream/75 transition hover:bg-cream/5 hover:text-cream-light"
        >
          <ExternalLink className="h-4 w-4" />
          View Website
        </a>
        <div className="mt-3 rounded-2xl border border-gold/15 bg-maroon-dark/60 px-3.5 py-3">
          <p className="truncate text-sm font-semibold text-cream-light">
            {session.name || "Admin"}
          </p>
          <p className="truncate text-xs text-cream/55">{session.email}</p>
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-gold/35 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-light transition hover:bg-gold hover:text-maroon-deeper disabled:opacity-60"
          >
            <LogOut className="h-3.5 w-3.5" />
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        {sidebarContent}
      </aside>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-maroon-deeper/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-64 shadow-royal">
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gold/20 bg-cream-light px-4 lg:hidden">
          <Link href="/admin" className="flex items-center gap-2.5">
            <Emblem className="h-9 w-9 text-maroon" />
            <span className="font-display text-sm font-bold tracking-wide text-maroon">
              Admin CMS
            </span>
          </Link>
          <button
            type="button"
            aria-label="Toggle admin menu"
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-gold/35 text-maroon"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
