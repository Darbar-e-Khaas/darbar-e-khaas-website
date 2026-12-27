"use client";

import { useEffect, useState } from "react";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/client";
import type { HomeContent } from "@/lib/types";
import { ImageUploader } from "@/components/admin/ImageUploader";
import {
  btnGhost,
  btnPrimary,
  Field,
  iconBtnDanger,
  inputCls,
  PageHeader,
} from "@/components/admin/ui";

const sectionKeys: { key: keyof HomeContent["sections"]; label: string }[] = [
  { key: "services", label: "Services Section" },
  { key: "menu", label: "Menu Section" },
  { key: "gallery", label: "Gallery Section" },
  { key: "testimonials", label: "Testimonials Section" },
];

export default function AdminContentPage() {
  const [content, setContent] = useState<HomeContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    apiFetch<HomeContent>("/api/admin/content")
      .then((data) => setContent(data))
      .catch((fetchError) =>
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Could not load website content."
        )
      )
      .finally(() => setLoading(false));
  }, []);

  const update = (mutator: (draft: HomeContent) => void) => {
    setContent((previous) => {
      if (!previous) return previous;
      const clone = JSON.parse(JSON.stringify(previous)) as HomeContent;
      mutator(clone);
      return clone;
    });
    setSaved(false);
  };

  const save = async () => {
    if (!content) return;
    setSaving(true);
    setSaved(false);
    setSaveError("");
    try {
      const updated = await apiFetch<HomeContent>("/api/admin/content", {
        method: "PUT",
        body: JSON.stringify(content),
      });
      setContent(updated);
      setSaved(true);
    } catch (saveFailure) {
      setSaveError(
        saveFailure instanceof Error
          ? saveFailure.message
          : "Could not save content."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-ink-soft">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading content...
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
        {error || "Could not load website content."}
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Website Content"
        description="Edit the text and images shown on the home page. Changes go live as soon as you save."
      >
        {saved ? (
          <span className="text-xs font-bold uppercase tracking-wider text-green-700">
            Content saved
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
          Save All Changes
        </button>
      </PageHeader>

      {saveError ? (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {saveError}
        </div>
      ) : null}

      <div className="space-y-6">
        <section className="rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
            Hero Section
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            The first screen visitors see on the home page.
          </p>
          <div className="mt-4 space-y-4">
            <Field label="Eyebrow Text">
              <input
                className={inputCls}
                value={content.hero.eyebrow}
                onChange={(event) =>
                  update((draft) => {
                    draft.hero.eyebrow = event.target.value;
                  })
                }
              />
            </Field>
            <Field label="Main Heading">
              <input
                className={inputCls}
                value={content.hero.heading}
                onChange={(event) =>
                  update((draft) => {
                    draft.hero.heading = event.target.value;
                  })
                }
              />
            </Field>
            <Field label="Subheading">
              <textarea
                rows={3}
                className={inputCls + " resize-y"}
                value={content.hero.subheading}
                onChange={(event) =>
                  update((draft) => {
                    draft.hero.subheading = event.target.value;
                  })
                }
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Primary Button Label">
                <input
                  className={inputCls}
                  value={content.hero.primaryCta}
                  onChange={(event) =>
                    update((draft) => {
                      draft.hero.primaryCta = event.target.value;
                    })
                  }
                />
              </Field>
              <Field label="Secondary Button Label">
                <input
                  className={inputCls}
                  value={content.hero.secondaryCta}
                  onChange={(event) =>
                    update((draft) => {
                      draft.hero.secondaryCta = event.target.value;
                    })
                  }
                />
              </Field>
            </div>
            <Field label="Hero Background Image">
              <ImageUploader
                value={content.hero.image}
                folder="content"
                onChange={(url) =>
                  update((draft) => {
                    draft.hero.image = url;
                  })
                }
              />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
            About Section
          </h2>
          <div className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="About Heading">
                <input
                  className={inputCls}
                  value={content.about.heading}
                  onChange={(event) =>
                    update((draft) => {
                      draft.about.heading = event.target.value;
                    })
                  }
                />
              </Field>
              <Field label="Badge Text">
                <input
                  className={inputCls}
                  value={content.about.badge}
                  onChange={(event) =>
                    update((draft) => {
                      draft.about.badge = event.target.value;
                    })
                  }
                />
              </Field>
            </div>
            <Field label="Lead Paragraph">
              <textarea
                rows={2}
                className={inputCls + " resize-y"}
                value={content.about.lead}
                onChange={(event) =>
                  update((draft) => {
                    draft.about.lead = event.target.value;
                  })
                }
              />
            </Field>
            <Field label="Body Text" hint="Separate paragraphs with a blank line.">
              <textarea
                rows={6}
                className={inputCls + " resize-y"}
                value={content.about.body}
                onChange={(event) =>
                  update((draft) => {
                    draft.about.body = event.target.value;
                  })
                }
              />
            </Field>
            <Field label="About Image">
              <ImageUploader
                value={content.about.image}
                folder="content"
                onChange={(url) =>
                  update((draft) => {
                    draft.about.image = url;
                  })
                }
              />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
                Stats Strip
              </h2>
              <p className="mt-1 text-sm text-ink-soft">
                Short highlights shown under the hero section (max 6).
              </p>
            </div>
            <button
              type="button"
              className={btnGhost}
              disabled={content.stats.length >= 6}
              onClick={() =>
                update((draft) => {
                  draft.stats.push({ value: "", label: "" });
                })
              }
            >
              <Plus className="h-3.5 w-3.5" />
              Add Stat
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {content.stats.map((stat, index) => (
              <div
                key={index}
                className="grid gap-3 sm:grid-cols-[0.6fr_1.4fr_auto]"
              >
                <input
                  className={inputCls}
                  placeholder="Value (e.g. 500+)"
                  value={stat.value}
                  onChange={(event) =>
                    update((draft) => {
                      draft.stats[index].value = event.target.value;
                    })
                  }
                />
                <input
                  className={inputCls}
                  placeholder="Label (e.g. Celebrations Catered)"
                  value={stat.label}
                  onChange={(event) =>
                    update((draft) => {
                      draft.stats[index].label = event.target.value;
                    })
                  }
                />
                <button
                  type="button"
                  aria-label="Remove stat"
                  className={iconBtnDanger}
                  onClick={() =>
                    update((draft) => {
                      draft.stats.splice(index, 1);
                    })
                  }
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
            Section Headings
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            Titles and subtitles for each section on the home page.
          </p>
          <div className="mt-4 grid gap-5 lg:grid-cols-2">
            {sectionKeys.map(({ key, label }) => (
              <div
                key={key}
                className="rounded-2xl border border-gold/20 bg-cream p-4"
              >
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                  {label}
                </p>
                <div className="space-y-3">
                  <Field label="Title">
                    <input
                      className={inputCls}
                      value={content.sections[key].title}
                      onChange={(event) =>
                        update((draft) => {
                          draft.sections[key].title = event.target.value;
                        })
                      }
                    />
                  </Field>
                  <Field label="Subtitle">
                    <textarea
                      rows={2}
                      className={inputCls + " resize-y"}
                      value={content.sections[key].subtitle}
                      onChange={(event) =>
                        update((draft) => {
                          draft.sections[key].subtitle = event.target.value;
                        })
                      }
                    />
                  </Field>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-gold/25 bg-cream-light p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
            Bottom Call-to-Action Banner
          </h2>
          <div className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title">
                <input
                  className={inputCls}
                  value={content.cta.title}
                  onChange={(event) =>
                    update((draft) => {
                      draft.cta.title = event.target.value;
                    })
                  }
                />
              </Field>
              <Field label="Button Label">
                <input
                  className={inputCls}
                  value={content.cta.buttonLabel}
                  onChange={(event) =>
                    update((draft) => {
                      draft.cta.buttonLabel = event.target.value;
                    })
                  }
                />
              </Field>
            </div>
            <Field label="Text">
              <textarea
                rows={2}
                className={inputCls + " resize-y"}
                value={content.cta.text}
                onChange={(event) =>
                  update((draft) => {
                    draft.cta.text = event.target.value;
                  })
                }
              />
            </Field>
            <Field label="Background Image">
              <ImageUploader
                value={content.cta.image}
                folder="content"
                onChange={(url) =>
                  update((draft) => {
                    draft.cta.image = url;
                  })
                }
              />
            </Field>
          </div>
        </section>

        <div className="flex items-center justify-end gap-3 pb-4">
          {saved ? (
            <span className="text-xs font-bold uppercase tracking-wider text-green-700">
              Content saved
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
            Save All Changes
          </button>
        </div>
      </div>
    </div>
  );
}
