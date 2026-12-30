import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Icon } from "@/components/site/Icon";
import { SmartImage } from "@/components/site/SmartImage";
import { slugify } from "@/store/catalog";
import { newId } from "@/store/store";
import type { Category, CategoryGroup, StoreData } from "@/store/types";

import { ConfirmDialog } from "./ConfirmDialog";
import { ImagePickerField } from "./ImagePickerField";

interface CategoriesTabProps {
  data: StoreData;
  update: (change: (d: StoreData) => StoreData, log?: string) => boolean;
}

interface CategoryFormState {
  name: string;
  description: string;
  image: string;
  group: CategoryGroup;
  enabled: boolean;
}

const EMPTY_FORM: CategoryFormState = {
  name: "",
  description: "",
  image: "/images/category-ethnic-wear.jpg",
  group: "ethnic",
  enabled: true,
};

const GROUP_LABELS: Record<CategoryGroup, string> = {
  ethnic: "Ethnic Wear Page",
  western: "Western Wear Page",
  materials: "Dress Materials Page",
};

export function CategoriesTab({ data, update }: CategoriesTabProps) {
  const [editing, setEditing] = useState<Category | "new" | null>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);
  const [form, setForm] = useState<CategoryFormState>(EMPTY_FORM);

  const openNew = () => {
    setForm(EMPTY_FORM);
    setEditing("new");
  };

  const openEdit = (cat: Category) => {
    setForm({
      name: cat.name,
      description: cat.description,
      image: cat.image,
      group: cat.group,
      enabled: cat.enabled,
    });
    setEditing(cat);
  };

  const saveCategory = (e: FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) {
      toast.error("Category name is required.");
      return;
    }

    let id = editing === "new" || !editing ? slugify(name) || newId("cat") : editing.id;
    if (editing === "new" && data.categories.some((c) => c.id === id)) {
      id = `${id}-${newId("c").slice(-4)}`;
    }

    const category: Category = {
      id,
      name,
      description: form.description.trim() || `${name} styles available at SHAGUN.`,
      image: form.image.trim() || "/images/category-ethnic-wear.jpg",
      group: form.group,
      enabled: form.enabled,
    };

    const ok = update(
      (prev) => ({
        ...prev,
        categories:
          editing === "new"
            ? [...prev.categories, category]
            : prev.categories.map((c) => (c.id === category.id ? category : c)),
      }),
      editing === "new" ? `Added category "${name}"` : `Updated category "${name}"`,
    );

    if (!ok) {
      toast.error("Browser storage is full.");
      return;
    }
    toast.success(editing === "new" ? "Category added." : "Category updated.");
    setEditing(null);
  };

  const toggleEnabled = (cat: Category) => {
    const next = !cat.enabled;
    const ok = update(
      (prev) => ({
        ...prev,
        categories: prev.categories.map((c) => (c.id === cat.id ? { ...c, enabled: next } : c)),
      }),
      `${next ? "Enabled" : "Disabled"} category "${cat.name}"`,
    );
    if (ok) toast.success(`"${cat.name}" ${next ? "enabled" : "disabled"}.`);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    const target = deleting;
    const fallbackId = data.categories.find((c) => c.id !== target.id)?.id ?? "";
    const ok = update(
      (prev) => ({
        ...prev,
        categories: prev.categories.filter((c) => c.id !== target.id),
        products: prev.products.map((p) =>
          p.categoryId === target.id ? { ...p, categoryId: fallbackId } : p,
        ),
      }),
      `Deleted category "${target.name}"`,
    );
    if (ok) toast.success(`Category "${target.name}" deleted.`);
    setDeleting(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Organisation</p>
          <h1 className="mt-1 text-4xl text-primary">Category Management</h1>
        </div>
        <button type="button" onClick={openNew} className="btn-primary px-4! py-2.5!">
          <Icon name="plus" className="h-4 w-4" />
          Add Category
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.categories.map((cat) => {
          const count = data.products.filter((p) => p.categoryId === cat.id).length;
          return (
            <article
              key={cat.id}
              className="flex flex-col overflow-hidden rounded-md border border-border bg-card shadow-card"
            >
              <div className="relative">
                <SmartImage src={cat.image} alt={cat.name} className="aspect-[16/10]" />
                <span
                  className={`absolute right-3 top-3 rounded-full border px-2.5 py-0.5 text-[0.68rem] font-medium ${
                    cat.enabled
                      ? "border-success/40 bg-card/95 text-success"
                      : "border-border bg-card/95 text-muted-foreground"
                  }`}
                >
                  {cat.enabled ? "Enabled" : "Disabled"}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[0.65rem] uppercase tracking-[0.22em] text-gold">
                  {GROUP_LABELS[cat.group]} · {count} {count === 1 ? "product" : "products"}
                </p>
                <h2 className="mt-1 text-2xl text-primary">{cat.name}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{cat.description}</p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => toggleEnabled(cat)}
                    className="text-xs font-medium uppercase tracking-[0.14em] text-primary hover:text-gold"
                  >
                    {cat.enabled ? "Disable" : "Enable"}
                  </button>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(cat)}
                      aria-label={`Edit ${cat.name}`}
                      className="rounded-sm border border-border p-2 text-foreground/80 hover:border-primary hover:text-primary"
                    >
                      <Icon name="pencil" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={data.categories.length <= 1}
                      onClick={() => setDeleting(cat)}
                      aria-label={`Delete ${cat.name}`}
                      className="rounded-sm border border-border p-2 text-destructive hover:border-destructive hover:bg-destructive/10 disabled:opacity-40"
                    >
                      <Icon name="trash" className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Add / Edit Category Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-deep/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={editing === "new" ? "Add Category" : `Edit ${editing.name}`}
        >
          <form
            onSubmit={saveCategory}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-md border border-border bg-card p-6 shadow-soft"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="text-3xl text-primary">
                {editing === "new" ? "Add Category" : `Edit: ${editing.name}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close form"
                className="rounded-sm border border-border p-2 text-muted-foreground hover:text-primary"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Category Name *</span>
                <input
                  className="field"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Festive Sarees"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Website Section Group</span>
                <select
                  className="field"
                  value={form.group}
                  onChange={(e) => setForm({ ...form, group: e.target.value as CategoryGroup })}
                >
                  <option value="ethnic">Ethnic Wear</option>
                  <option value="western">Western Wear</option>
                  <option value="materials">Dress Materials</option>
                </select>
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Description</span>
                <textarea
                  rows={2}
                  className="field"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </label>

              <ImagePickerField
                label="Category Image"
                value={form.image}
                onChange={(image) => setForm({ ...form, image })}
                aspectClass="aspect-[4/5]"
              />

              <label className="flex cursor-pointer items-center gap-2.5 text-sm">
                <input
                  type="checkbox"
                  checked={form.enabled}
                  onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
                  className="accent-primary"
                />
                <span>Enabled (visible on public website)</span>
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="btn-outline px-4! py-2!"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary px-5! py-2!">
                Save Category
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete Category"
        description={`Delete "${deleting?.name ?? ""}"? Any products in this category will be moved to another category.`}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
