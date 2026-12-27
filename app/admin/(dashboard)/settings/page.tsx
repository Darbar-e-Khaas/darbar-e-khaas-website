"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2, Save } from "lucide-react";
import { apiFetch } from "@/lib/client";
import type { SiteSettings, Socials } from "@/lib/types";
import { ImageUploader } from "@/components/admin/ImageUploader";
import {
  btnGhost,
  btnPrimary,
  Field,
  inputCls,
  PageHeader,
  Toggle,
} from "@/components/admin/ui";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [phonesText, setPhonesText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  useEffect(() => {
    apiFetch<SiteSettings>("/api/admin/settings")
      .then((data) => {
        setSettings(data);
        setPhonesText(data.phones.join("\n"));
      })
      .catch((fetchError) =>
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Could not load settings."
        )
      )
      .finally(() => setLoading(false));
  }, []);

  const update = (mutator: (draft: SiteSettings) => void) => {
    setSettings((previous) => {
      if (!previous) return previous;
      const clone = JSON.parse(JSON.stringify(previous)) as SiteSettings;
      mutator(clone);
      return clone;
    });
    setSaved(false);
  };

  const save = async () => {
    if (!settings) return;
    setSaving(true);
    setSaved(false);
    setSaveError("");
    try {
      const payload: SiteSettings = {
        ...settings,
        phones: phonesText
          .split("\n")
          .map((phone) => phone.trim())
          .filter(Boolean),
      };
      const updated = await apiFetch<SiteSettings>("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      setSettings(updated);
      setPhonesText(updated.phones.join("\n"));
      setSaved(true);
    } catch (saveFailure) {
      setSaveError(
        saveFailure instanceof Error
          ? saveFailure.message
          : "Could not save settings."
      );
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");
    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }
    setPasswordSaving(true);
    try {
      await apiFetch("/api/admin/password", {
        method: "POST",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setPasswordSuccess("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (passwordFailure) {
      setPasswordError(
        passwordFailure instanceof Error
          ? passwordFailure.message
          : "Could not update password."
      );
    } finally {
      setPasswordSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-ink-soft">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading settings...
      </div>
    );
  }

  if (error || !settings) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
        {error || "Could not load settings."}
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Site Settings"
        description="Business information, menu price visibility, social links, SEO and admin password."
      >
        {saved ? (
          <span className="text-xs font-bold uppercase tracking-wider text-green-700">
            Settings saved
          </span>
        ) : null}
        <button
          type="button"
          className={btnPrimary}
          disabled={saving}
          onClick={save}
        >
          {saving ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Save className="h-3.5 w-3.5" />
          )}
          Save Settings
        </button>
      </PageHeader>

      {saveError ? (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {saveError}
        </div>
      ) : null}

      <div className="space-y-6">
        <section className="rounded-2xl border-2 border-gold bg-gold/10 p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                Menu Pricing
              </p>
              <h2 className="mt-1 font-display text-lg font-semibold tracking-wide text-maroon">
                Show Prices on Website
              </h2>
            </div>
            <span
              className={
                settings.showPrices
                  ? "rounded-full border border-green-300 bg-green-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-green-700"
                  : "rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-red-700"
              }
            >
              {settings.showPrices ? "ON — Prices Visible" : "OFF — Prices Hidden"}
            </span>
          </div>
          <div className="mt-4">
            <Toggle
              checked={settings.showPrices}
              onChange={(value) =>
                update((draft) => {
                  draft.showPrices = value;
                })
              }
              label="Display menu prices to website visitors"
              hint="ON = prices appear on the home page menu and the menu page. OFF = all prices are hidden (ideal for custom per-event quotes)."
            />
          </div>
          <div className="mt-4 max-w-xs">
            <Field label="Currency Code">
              <input
                className={inputCls}
                placeholder="PKR"
                value={settings.currency}
                onChange={(event) =>
                  update((draft) => {
                    draft.currency = event.target.value;
                  })
                }
              />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
            Brand
          </h2>
          <div className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Brand Name">
                <input
                  className={inputCls}
                  value={settings.brandName}
                  onChange={(event) =>
                    update((draft) => {
                      draft.brandName = event.target.value;
                    })
                  }
                />
              </Field>
              <Field label="Tagline">
                <input
                  className={inputCls}
                  value={settings.tagline}
                  onChange={(event) =>
                    update((draft) => {
                      draft.tagline = event.target.value;
                    })
                  }
                />
              </Field>
            </div>
            <Field label="Logo" hint="Leave empty to use the built-in gold emblem.">
              <ImageUploader
                value={settings.logoUrl}
                folder="content"
                onChange={(url) =>
                  update((draft) => {
                    draft.logoUrl = url;
                  })
                }
              />
            </Field>
            <Field label="Footer Note">
              <textarea
                rows={2}
                className={inputCls + " resize-y"}
                value={settings.footerNote}
                onChange={(event) =>
                  update((draft) => {
                    draft.footerNote = event.target.value;
                  })
                }
              />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
            Contact Information
          </h2>
          <div className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Phone Numbers" hint="One number per line.">
                <textarea
                  rows={3}
                  className={inputCls + " resize-y"}
                  value={phonesText}
                  onChange={(event) => {
                    setPhonesText(event.target.value);
                    setSaved(false);
                  }}
                />
              </Field>
              <Field
                label="WhatsApp Number"
                hint="Digits with country code, no + or spaces. e.g. 923322169408"
              >
                <input
                  className={inputCls}
                  value={settings.whatsapp}
                  onChange={(event) =>
                    update((draft) => {
                      draft.whatsapp = event.target.value;
                    })
                  }
                />
              </Field>
              <Field label="Address">
                <input
                  className={inputCls}
                  value={settings.address}
                  onChange={(event) =>
                    update((draft) => {
                      draft.address = event.target.value;
                    })
                  }
                />
              </Field>
              <Field label="Primary Email">
                <input
                  className={inputCls}
                  value={settings.email}
                  onChange={(event) =>
                    update((draft) => {
                      draft.email = event.target.value;
                    })
                  }
                />
              </Field>
              <Field label="Secondary Email">
                <input
                  className={inputCls}
                  value={settings.secondaryEmail}
                  onChange={(event) =>
                    update((draft) => {
                      draft.secondaryEmail = event.target.value;
                    })
                  }
                />
              </Field>
            </div>
            <Field
              label="Google Maps Embed URL"
              hint="Google Maps > Share > Embed a map > copy the src URL."
            >
              <textarea
                rows={2}
                className={inputCls + " resize-y"}
                value={settings.mapEmbedUrl}
                onChange={(event) =>
                  update((draft) => {
                    draft.mapEmbedUrl = event.target.value;
                  })
                }
              />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
            Social Links
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {(
              [
                ["instagram", "Instagram URL"],
                ["facebook", "Facebook URL"],
                ["tiktok", "TikTok URL"],
                ["youtube", "YouTube URL"],
                ["google", "Google Business URL"],
              ] as [keyof Socials, string][]
            ).map(([key, label]) => (
              <Field key={key} label={label}>
                <input
                  className={inputCls}
                  placeholder="https://"
                  value={settings.socials[key]}
                  onChange={(event) =>
                    update((draft) => {
                      draft.socials[key] = event.target.value;
                    })
                  }
                />
              </Field>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
            SEO & Analytics
          </h2>
          <div className="mt-4 space-y-4">
            <Field label="SEO Title">
              <input
                className={inputCls}
                value={settings.seo.title}
                onChange={(event) =>
                  update((draft) => {
                    draft.seo.title = event.target.value;
                  })
                }
              />
            </Field>
            <Field label="SEO Description">
              <textarea
                rows={3}
                className={inputCls + " resize-y"}
                value={settings.seo.description}
                onChange={(event) =>
                  update((draft) => {
                    draft.seo.description = event.target.value;
                  })
                }
              />
            </Field>
            <Field label="SEO Keywords" hint="Comma separated.">
              <input
                className={inputCls}
                value={settings.seo.keywords}
                onChange={(event) =>
                  update((draft) => {
                    draft.seo.keywords = event.target.value;
                  })
                }
              />
            </Field>
            <Field label="Analytics ID" hint="Optional, e.g. G-XXXXXXXXXX">
              <input
                className={inputCls}
                value={settings.analyticsId}
                onChange={(event) =>
                  update((draft) => {
                    draft.analyticsId = event.target.value;
                  })
                }
              />
            </Field>
          </div>
        </section>

        <div className="flex items-center justify-end gap-3">
          {saved ? (
            <span className="text-xs font-bold uppercase tracking-wider text-green-700">
              Settings saved
            </span>
          ) : null}
          <button
            type="button"
            className={btnPrimary}
            disabled={saving}
            onClick={save}
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            Save Settings
          </button>
        </div>

        <section className="rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
            Change Admin Password
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            Update the password used to sign in to this admin panel.
          </p>
          {passwordError ? (
            <p className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {passwordError}
            </p>
          ) : null}
          {passwordSuccess ? (
            <p className="mt-4 rounded-2xl border border-green-200 bg-green-50 px-3.5 py-2.5 text-sm text-green-700">
              {passwordSuccess}
            </p>
          ) : null}
          <form onSubmit={changePassword} className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Current Password">
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  className={inputCls}
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                />
              </Field>
              <Field label="New Password" hint="Minimum 8 characters.">
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className={inputCls}
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                />
              </Field>
              <Field label="Confirm New Password">
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className={inputCls}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                />
              </Field>
            </div>
            <button
              type="submit"
              disabled={passwordSaving}
              className={btnGhost}
            >
              {passwordSaving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : null}
              Update Password
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
