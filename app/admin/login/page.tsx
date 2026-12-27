"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Lock, Mail } from "lucide-react";
import { Emblem } from "@/components/Emblem";
import { apiFetch } from "@/lib/client";
import { btnGold, inputCls } from "@/components/admin/ui";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await apiFetch("/api/admin/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      router.push("/admin");
      router.refresh();
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : "Login failed. Please try again."
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-[1fr_1.05fr]">
      <div className="relative hidden overflow-hidden bg-maroon-deeper p-10 text-cream lg:flex lg:flex-col lg:justify-between">
        <div className="royal-pattern absolute inset-0 opacity-60" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-gold/20" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-gold/15" />

        <div className="relative z-10 flex items-center gap-3">
          <Emblem className="h-14 w-14 text-gold-light" />
          <div className="leading-tight">
            <p className="font-display text-xl font-bold tracking-[0.1em] text-cream-light">
              DARBAR-E-KHAAS
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
              Premium Catering & Luxury Events
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-md">
          <p className="eyebrow text-gold-light">Content Management System</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-wide text-cream-light">
            Manage your royal catering website.
          </h1>
          <p className="mt-4 font-serif text-xl leading-relaxed text-cream/75">
            Update your menu, gallery, services, homepage content and booking
            inquiries — all from one place.
          </p>
        </div>

        <p className="relative z-10 font-serif text-lg italic text-gold-light">
          &ldquo;Taste That Makes Memories&rdquo;
        </p>
      </div>

      <div className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <div className="flex items-center gap-2.5">
              <Emblem className="h-11 w-11 text-maroon" />
              <div className="leading-tight">
                <p className="font-display text-base font-bold tracking-wide text-maroon">
                  DARBAR-E-KHAAS
                </p>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-dark">
                  Admin CMS
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-maroon/70"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Website
            </Link>
          </div>

          <div className="rounded-2xl border border-gold/30 bg-cream-light p-6 shadow-royal sm:p-8">
            <p className="eyebrow">Admin Panel</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-wide text-maroon sm:text-3xl">
              Welcome Back
            </h2>
            <p className="mt-2 font-serif text-lg text-ink-soft">
              Sign in to manage website content and inquiries.
            </p>

            {error ? (
              <p className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            ) : null}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-maroon"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-dark/70" />
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={inputCls + " !pl-10"}
                    placeholder="admin@darbarekhaas.pk"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-maroon"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-dark/70" />
                  <input
                    id="password"
                    type="password"
                    required
                    autoComplete="current-password"
                    className={inputCls + " !pl-10"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={btnGold + " mt-2 w-full !py-3.5"}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Signing In...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-ink-soft">
            <Link
              href="/"
              className="hidden items-center gap-1.5 font-semibold text-maroon transition hover:text-gold-dark lg:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to website
            </Link>
            <p className="mx-auto text-center text-[11px] text-ink-soft/70 lg:mx-0">
              Authorized access only
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
