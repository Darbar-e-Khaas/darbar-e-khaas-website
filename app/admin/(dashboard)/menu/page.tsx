"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/client";
import { formatPrice } from "@/lib/utils";
import type { MenuCategory, MenuItem, SiteSettings } from "@/lib/types";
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

type CategoryForm = {
  name: string;
  description: string;
  sortOrder: string;
  isActive: boolean;
};

type ItemForm = {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  publicId: string;
  categoryId: string;
  isFeatured: boolean;
  isAvailable: boolean;
  sortOrder: string;
};

const emptyCategory: CategoryForm = {
  name: "",
  description: "",
  sortOrder: "0",
  isActive: true,
};

const emptyItem: ItemForm = {
  name: "",
  description: "",
  price: "",
  imageUrl: "",
  publicId: "",
  categoryId: "",
  isFeatured: false,
  isAvailable: true,
  sortOrder: "0",
};

export default function AdminMenuPage() {
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [showPrices, setShowPrices] = useState<boolean | null>(null);
  const [currency, setCurrency] = useState("PKR");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<MenuCategory | null>(null);
  const [catForm, setCatForm] = useState<CategoryForm>(emptyCategory);
  const [catSaving, setCatSaving] = useState(false);
  const [catError, setCatError] = useState("");

  const [itemModalOpen, setItemModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [itemForm, setItemForm] = useState<ItemForm>(emptyItem);
  const [itemSaving, setItemSaving] = useState(false);
  const [itemError, setItemError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [cats, its, settings] = await Promise.all([
        apiFetch<MenuCategory[]>("/api/admin/menu/categories"),
        apiFetch<MenuItem[]>("/api/admin/menu/items"),
        apiFetch<SiteSettings>("/api/admin/settings").catch(() => null),
      ]);
      setCategories(cats);
      setItems(its);
      setShowPrices(settings ? settings.showPrices : null);
      setCurrency(settings?.currency || "PKR");
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : "Could not load menu data."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const orderedCategories = useMemo(
    () =>
      [...categories].sort(
        (a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name)
      ),
    [categories]
  );

  const categoryName = useMemo(() => {
    const map = new Map(categories.map((cat) => [cat._id, cat.name]));
    return (id: string) => map.get(id) || "Uncategorised";
  }, [categories]);

  const visibleItems = useMemo(() => {
    const list =
      filterCategory === "all"
        ? items
        : items.filter((item) => item.categoryId === filterCategory);
    return [...list].sort((a, b) => a.sortOrder - b.sortOrder);
  }, [filterCategory, items]);

  const openCategoryModal = (category?: MenuCategory) => {
    setCatError("");
    if (category) {
      setEditingCat(category);
      setCatForm({
        name: category.name,
        description: category.description,
        sortOrder: String(category.sortOrder),
        isActive: category.isActive,
      });
    } else {
      setEditingCat(null);
      setCatForm(emptyCategory);
    }
    setCatModalOpen(true);
  };

  const saveCategory = async () => {
    setCatSaving(true);
    setCatError("");
    try {
      const payload = {
        name: catForm.name,
        description: catForm.description,
        sortOrder: Number(catForm.sortOrder) || 0,
        isActive: catForm.isActive,
      };
      if (editingCat) {
        const updated = await apiFetch<MenuCategory>(
          `/api/admin/menu/categories/${editingCat._id}`,
          { method: "PUT", body: JSON.stringify(payload) }
        );
        setCategories((previous) =>
          previous.map((cat) => (cat._id === editingCat._id ? updated : cat))
        );
      } else {
        const created = await apiFetch<MenuCategory>(
          "/api/admin/menu/categories",
          { method: "POST", body: JSON.stringify(payload) }
        );
        setCategories((previous) => [...previous, created]);
      }
      setCatModalOpen(false);
    } catch (saveError) {
      setCatError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save category."
      );
    } finally {
      setCatSaving(false);
    }
  };

  const deleteCategory = async (category: MenuCategory) => {
    const count = items.filter(
      (item) => item.categoryId === category._id
    ).length;
    const message = count
      ? `Delete category "${category.name}"? Its ${count} menu item(s) will also be deleted.`
      : `Delete category "${category.name}"?`;
    if (!window.confirm(message)) return;
    setError("");
    try {
      await apiFetch(`/api/admin/menu/categories/${category._id}`, {
        method: "DELETE",
      });
      setCategories((previous) =>
        previous.filter((cat) => cat._id !== category._id)
      );
      setItems((previous) =>
        previous.filter((item) => item.categoryId !== category._id)
      );
      if (filterCategory === category._id) setFilterCategory("all");
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete category."
      );
    }
  };

  const openItemModal = (item?: MenuItem) => {
    setItemError("");
    if (item) {
      setEditingItem(item);
      setItemForm({
        name: item.name,
        description: item.description,
        price: item.price === null ? "" : String(item.price),
        imageUrl: item.imageUrl,
        publicId: item.publicId || "",
        categoryId: item.categoryId,
        isFeatured: item.isFeatured,
        isAvailable: item.isAvailable,
        sortOrder: String(item.sortOrder),
      });
    } else {
      setEditingItem(null);
      setItemForm({
        ...emptyItem,
        categoryId: orderedCategories[0]?._id || "",
      });
    }
    setItemModalOpen(true);
  };

  const saveItem = async () => {
    setItemSaving(true);
    setItemError("");
    try {
      let price: number | null = null;
      if (itemForm.price.trim() !== "") {
        const parsed = Number(itemForm.price);
        if (!Number.isFinite(parsed) || parsed < 0) {
          setItemError("Please enter a valid price or leave it empty.");
          setItemSaving(false);
          return;
        }
        price = parsed;
      }

      const payload = {
        name: itemForm.name,
        description: itemForm.description,
        price,
        imageUrl: itemForm.imageUrl,
        publicId: itemForm.publicId,
        categoryId: itemForm.categoryId,
        isFeatured: itemForm.isFeatured,
        isAvailable: itemForm.isAvailable,
        sortOrder: Number(itemForm.sortOrder) || 0,
      };

      if (editingItem) {
        const updated = await apiFetch<MenuItem>(
          `/api/admin/menu/items/${editingItem._id}`,
          { method: "PUT", body: JSON.stringify(payload) }
        );
        setItems((previous) =>
          previous.map((item) =>
            item._id === editingItem._id ? updated : item
          )
        );
      } else {
        const created = await apiFetch<MenuItem>("/api/admin/menu/items", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setItems((previous) => [...previous, created]);
      }
      setItemModalOpen(false);
    } catch (saveError) {
      setItemError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save menu item."
      );
    } finally {
      setItemSaving(false);
    }
  };

  const deleteItem = async (item: MenuItem) => {
    if (!window.confirm(`Delete "${item.name}" from the menu?`)) return;
    setError("");
    try {
      await apiFetch(`/api/admin/menu/items/${item._id}`, {
        method: "DELETE",
      });
      setItems((previous) => previous.filter((row) => row._id !== item._id));
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete menu item."
      );
    }
  };

  return (
    <div>
      <PageHeader
        title="Menu Manager"
        description="Manage menu categories and dishes. Prices on the website follow the Show Prices toggle in Settings."
      >
        <button
          type="button"
          className={btnGhost}
          onClick={() => openCategoryModal()}
        >
          <Plus className="h-3.5 w-3.5" />
          Add Category
        </button>
        <button
          type="button"
          className={btnGold}
          onClick={() => openItemModal()}
          disabled={categories.length === 0}
        >
          <Plus className="h-3.5 w-3.5" />
          Add Item
        </button>
      </PageHeader>

      <div className="mb-5 flex flex-col gap-2 rounded-2xl border border-gold/35 bg-gold/10 px-4 py-3 text-sm text-ink sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-maroon">
            Website Price Visibility:{" "}
            {showPrices === null
              ? "Unknown"
              : showPrices
                ? "ON — prices show on the website"
                : "OFF — prices are hidden on the website"}
          </p>
          <p className="mt-0.5 text-xs text-ink-soft">
            Prices are shown only when the Show Prices toggle is ON in Settings.
          </p>
        </div>
        <Link
          href="/admin/settings"
          className="shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark underline-offset-4 hover:underline"
        >
          Change in Settings
        </Link>
      </div>

      {error ? (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-ink-soft">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Loading menu...
        </div>
      ) : (
        <>
          <section className="mb-8 rounded-2xl border border-gold/25 bg-cream-light shadow-card">
            <div className="flex items-center justify-between border-b border-gold/20 px-5 py-4">
              <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
                Categories ({categories.length})
              </h2>
              <button
                type="button"
                className={btnGhost + " !px-3 !py-1.5 !text-[10px]"}
                onClick={() => openCategoryModal()}
              >
                <Plus className="h-3 w-3" />
                Category
              </button>
            </div>
            {orderedCategories.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  title="No categories yet"
                  description="Create a category first, then add menu items to it."
                />
              </div>
            ) : (
              <div className="divide-y divide-gold/15">
                {orderedCategories.map((category) => {
                  const count = items.filter(
                    (item) => item.categoryId === category._id
                  ).length;
                  return (
                    <div
                      key={category._id}
                      className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold text-ink">
                            {category.name}
                          </p>
                          <span className="rounded-full border border-gold/35 bg-cream px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                            {count} item{count === 1 ? "" : "s"}
                          </span>
                          {!category.isActive ? (
                            <span className="rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
                              Hidden
                            </span>
                          ) : null}
                        </div>
                        {category.description ? (
                          <p className="mt-1 text-sm text-ink-soft">
                            {category.description}
                          </p>
                        ) : null}
                        <p className="mt-1 text-xs text-ink-soft/75">
                          Order: {category.sortOrder} · Slug: {category.slug}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`Edit ${category.name}`}
                          className={iconBtn}
                          onClick={() => openCategoryModal(category)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${category.name}`}
                          className={iconBtnDanger}
                          onClick={() => deleteCategory(category)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-lg font-semibold tracking-wide text-maroon">
                Menu Items ({visibleItems.length})
              </h2>
              <select
                className={inputCls + " !w-auto !py-2 !text-xs"}
                value={filterCategory}
                onChange={(event) => setFilterCategory(event.target.value)}
                aria-label="Filter items by category"
              >
                <option value="all">All Categories</option>
                {orderedCategories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {visibleItems.length === 0 ? (
              <EmptyState
                title="No menu items"
                description={
                  categories.length === 0
                    ? "Add a category first, then create your first dish."
                    : "Add your first dish to this category."
                }
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleItems.map((item) => (
                  <article
                    key={item._id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-gold/25 bg-cream-light shadow-card"
                  >
                    <div className="relative h-40 overflow-hidden bg-cream-dark">
                      {item.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs font-semibold uppercase tracking-wider text-ink-soft/50">
                          No image
                        </div>
                      )}
                      {item.isFeatured ? (
                        <span className="absolute left-2.5 top-2.5 rounded-2xl bg-gold px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-maroon-deeper">
                          Chef&apos;s Pick
                        </span>
                      ) : null}
                      {!item.isAvailable ? (
                        <span className="absolute right-2.5 top-2.5 rounded-2xl bg-maroon px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-cream-light">
                          Hidden
                        </span>
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                        {categoryName(item.categoryId)}
                      </p>
                      <h3 className="mt-1 font-display text-base font-semibold tracking-wide text-maroon">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 flex-1 font-serif text-base leading-snug text-ink-soft">
                        {item.description || "No description added."}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-gold/15 pt-3">
                        <span className="text-xs font-semibold text-maroon">
                          {item.price !== null
                            ? formatPrice(item.price, currency)
                            : "No price set"}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-label={`Edit ${item.name}`}
                            className={iconBtn}
                            onClick={() => openItemModal(item)}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${item.name}`}
                            className={iconBtnDanger}
                            onClick={() => deleteItem(item)}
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
          </section>
        </>
      )}

      <Modal
        open={catModalOpen}
        onClose={() => setCatModalOpen(false)}
        title={editingCat ? "Edit Category" : "Add Category"}
      >
        <div className="space-y-4">
          {catError ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {catError}
            </p>
          ) : null}
          <Field label="Category Name">
            <input
              className={inputCls}
              placeholder="e.g. Live BBQ & Tandoor"
              value={catForm.name}
              onChange={(event) =>
                setCatForm((previous) => ({
                  ...previous,
                  name: event.target.value,
                }))
              }
            />
          </Field>
          <Field label="Short Description">
            <textarea
              rows={2}
              className={inputCls + " resize-y"}
              placeholder="Shown on the menu page under the category"
              value={catForm.description}
              onChange={(event) =>
                setCatForm((previous) => ({
                  ...previous,
                  description: event.target.value,
                }))
              }
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Sort Order" hint="Lower numbers appear first.">
              <input
                type="number"
                className={inputCls}
                value={catForm.sortOrder}
                onChange={(event) =>
                  setCatForm((previous) => ({
                    ...previous,
                    sortOrder: event.target.value,
                  }))
                }
              />
            </Field>
            <div className="flex items-end pb-2">
              <Toggle
                checked={catForm.isActive}
                onChange={(value) =>
                  setCatForm((previous) => ({ ...previous, isActive: value }))
                }
                label="Show on website"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className={btnGhost}
              onClick={() => setCatModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className={btnPrimary}
              disabled={catSaving}
              onClick={saveCategory}
            >
              {catSaving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : null}
              {editingCat ? "Save Changes" : "Create Category"}
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        open={itemModalOpen}
        onClose={() => setItemModalOpen(false)}
        title={editingItem ? "Edit Menu Item" : "Add Menu Item"}
        wide
      >
        <div className="space-y-4">
          {itemError ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {itemError}
            </p>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Item Name">
              <input
                className={inputCls}
                placeholder="e.g. Chicken Tikka Boti"
                value={itemForm.name}
                onChange={(event) =>
                  setItemForm((previous) => ({
                    ...previous,
                    name: event.target.value,
                  }))
                }
              />
            </Field>
            <Field label="Category">
              <select
                className={inputCls}
                value={itemForm.categoryId}
                onChange={(event) =>
                  setItemForm((previous) => ({
                    ...previous,
                    categoryId: event.target.value,
                  }))
                }
              >
                <option value="">Select category</option>
                {orderedCategories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Description">
            <textarea
              rows={3}
              className={inputCls + " resize-y"}
              placeholder="Ingredients, preparation and serving details"
              value={itemForm.description}
              onChange={(event) =>
                setItemForm((previous) => ({
                  ...previous,
                  description: event.target.value,
                }))
              }
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Price"
              hint="Leave empty for no price. Website shows prices only when Show Prices is ON."
            >
              <input
                type="number"
                min={0}
                step="1"
                className={inputCls}
                placeholder="e.g. 1600"
                value={itemForm.price}
                onChange={(event) =>
                  setItemForm((previous) => ({
                    ...previous,
                    price: event.target.value,
                  }))
                }
              />
            </Field>
            <Field label="Sort Order" hint="Lower numbers appear first.">
              <input
                type="number"
                className={inputCls}
                value={itemForm.sortOrder}
                onChange={(event) =>
                  setItemForm((previous) => ({
                    ...previous,
                    sortOrder: event.target.value,
                  }))
                }
              />
            </Field>
          </div>
          <Field label="Item Image">
            <ImageUploader
              value={itemForm.imageUrl}
              folder="menu"
              onChange={(url, publicId) =>
                setItemForm((previous) => ({
                  ...previous,
                  imageUrl: url,
                  publicId,
                }))
              }
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Toggle
              checked={itemForm.isFeatured}
              onChange={(value) =>
                setItemForm((previous) => ({ ...previous, isFeatured: value }))
              }
              label="Chef's Pick"
              hint="Shown in Chef's Picks and highlighted on the home page."
            />
            <Toggle
              checked={itemForm.isAvailable}
              onChange={(value) =>
                setItemForm((previous) => ({ ...previous, isAvailable: value }))
              }
              label="Visible on website"
              hint="Turn off to hide this item without deleting it."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className={btnGhost}
              onClick={() => setItemModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className={btnPrimary}
              disabled={itemSaving}
              onClick={saveItem}
            >
              {itemSaving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : null}
              {editingItem ? "Save Changes" : "Create Item"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
