import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Icon } from "@/components/site/Icon";
import { SmartImage } from "@/components/site/SmartImage";
import { collectionProducts, slugify } from "@/store/catalog";
import { newId } from "@/store/store";
import type { Collection, StoreData } from "@/store/types";

import { STATUS_META } from "./adminTypes";
import { ConfirmDialog } from "./ConfirmDialog";
import { ImagePickerField } from "./ImagePickerField";

interface CollectionsTabProps {
  data: StoreData;
  update: (change: (d: StoreData) => StoreData, log?: string) => boolean;
}

interface CollectionFormState {
  title: string;
  description: string;
  image: string;
  productIds: string[];
  active: boolean;
}

const EMPTY_FORM: CollectionFormState = {
  title: "",
  description: "",
  image: "/images/collection-everyday-elegance.jpg",
  productIds: [],
  active: true,
};

export function CollectionsTab({ data, update }: CollectionsTabProps) {
  const [editing, setEditing] = useState<Collection | "new" | null>(null);
  const [deleting, setDeleting] = useState<Collection | null>(null);
  const [form, setForm] = useState<CollectionFormState>(EMPTY_FORM);

  const openNew = () => {
    setForm(EMPTY_FORM);
    setEditing("new");
  };

  const openEdit = (col: Collection) => {
    setForm({
      title: col.title,
      description: col.description,
      image: col.image,
      productIds: [...col.productIds],
      active: col.active,
    });
    setEditing(col);
  };

  const toggleProduct = (productId: string) => {
    setForm((prev) => ({
      ...prev,
      productIds: prev.productIds.includes(productId)
        ? prev.productIds.filter((id) => id !== productId)
        : [...prev.productIds, productId],
    }));
  };

  const saveCollection = (e: FormEvent) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) {
      toast.error("Collection title is required.");
      return;
    }

    let id = editing === "new" || !editing ? slugify(title) || newId("col") : editing.id;
    if (editing === "new" && data.collections.some((c) => c.id === id)) {
      id = `${id}-${newId("c").slice(-4)}`;
    }

    const collection: Collection = {
      id,
      title,
      description: form.description.trim() || `${title} curated by SHAGUN.`,
      image: form.image.trim() || "/images/collection-everyday-elegance.jpg",
      productIds: form.productIds,
      active: form.active,
    };

    const ok = update(
      (prev) => ({
        ...prev,
        collections:
          editing === "new"
            ? [...prev.collections, collection]
            : prev.collections.map((c) => (c.id === collection.id ? collection : c)),
      }),
      editing === "new" ? `Added collection "${title}"` : `Updated collection "${title}"`,
    );

    if (!ok) {
      toast.error("Browser storage is full.");
      return;
    }
    toast.success(editing === "new" ? "Collection added." : "Collection updated.");
    setEditing(null);
  };

  const toggleActive = (col: Collection) => {
    const next = !col.active;
    const ok = update(
      (prev) => ({
        ...prev,
        collections: prev.collections.map((c) => (c.id === col.id ? { ...c, active: next } : c)),
      }),
      `${next ? "Activated" : "Deactivated"} collection "${col.title}"`,
    );
    if (ok) toast.success(`"${col.title}" ${next ? "activated" : "deactivated"}.`);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    const target = deleting;
    const ok = update(
      (prev) => ({
        ...prev,
        collections: prev.collections.filter((c) => c.id !== target.id),
      }),
      `Deleted collection "${target.title}"`,
    );
    if (ok) toast.success(`Collection "${target.title}" deleted.`);
    setDeleting(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Curated Edits</p>
          <h1 className="mt-1 text-4xl text-primary">Collection Management</h1>
        </div>
        <button type="button" onClick={openNew} className="btn-primary px-4! py-2.5!">
          <Icon name="plus" className="h-4 w-4" />
          Add Collection
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.collections.map((col) => {
          const publicCount = collectionProducts(col, data).length;
          return (
            <article
              key={col.id}
              className="flex flex-col overflow-hidden rounded-md border border-border bg-card shadow-card"
            >
              <div className="relative">
                <SmartImage src={col.image} alt={col.title} className="aspect-[16/10]" />
                <span
                  className={`absolute right-3 top-3 rounded-full border px-2.5 py-0.5 text-[0.68rem] font-medium ${
                    col.active
                      ? "border-success/40 bg-card/95 text-success"
                      : "border-border bg-card/95 text-muted-foreground"
                  }`}
                >
                  {col.active ? "Active" : "Inactive"}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[0.65rem] uppercase tracking-[0.22em] text-gold">
                  {col.productIds.length} assigned · {publicCount} available now
                </p>
                <h2 className="mt-1 text-2xl text-primary">{col.title}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{col.description}</p>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => toggleActive(col)}
                    className="text-xs font-medium uppercase tracking-[0.14em] text-primary hover:text-gold"
                  >
                    {col.active ? "Deactivate" : "Activate"}
                  </button>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(col)}
                      aria-label={`Edit ${col.title}`}
                      className="rounded-sm border border-border p-2 text-foreground/80 hover:border-primary hover:text-primary"
                    >
                      <Icon name="pencil" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleting(col)}
                      aria-label={`Delete ${col.title}`}
                      className="rounded-sm border border-border p-2 text-destructive hover:border-destructive hover:bg-destructive/10"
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

      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-deep/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={editing === "new" ? "Add Collection" : `Edit ${editing.title}`}
        >
          <form
            onSubmit={saveCollection}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-md border border-border bg-card p-6 shadow-soft"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="text-3xl text-primary">
                {editing === "new" ? "Add Collection" : `Edit: ${editing.title}`}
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

            <div className="mt-5 space-y-5">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Collection Title *</span>
                <input
                  className="field"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., Monsoon Festive Edit"
                />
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
                label="Collection Banner Image"
                value={form.image}
                onChange={(image) => setForm({ ...form, image })}
                aspectClass="aspect-[16/10]"
              />

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium">
                    Assign Products ({form.productIds.length} selected)
                  </span>
                  {form.productIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, productIds: [] })}
                      className="text-xs text-muted-foreground hover:text-primary"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <div className="grid max-h-60 gap-2 overflow-y-auto rounded-md border border-border bg-secondary/25 p-3 sm:grid-cols-2">
                  {data.products.map((product) => {
                    const checked = form.productIds.includes(product.id);
                    return (
                      <label
                        key={product.id}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-sm border p-2 text-xs transition-colors ${
                          checked
                            ? "border-primary bg-card shadow-xs"
                            : "border-border bg-card/70 hover:border-primary/50"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleProduct(product.id)}
                          className="accent-primary"
                        />
                        <SmartImage
                          src={product.image}
                          alt=""
                          className="h-10 w-8 shrink-0 rounded-xs"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium text-foreground">
                            {product.name}
                          </span>
                          <span className="text-[0.65rem] text-muted-foreground">
                            {STATUS_META[product.status].label}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 text-sm">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) => setForm({ ...form, active: e.target.checked })}
                  className="accent-primary"
                />
                <span>Active (display on Homepage and Collections page)</span>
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
                Save Collection
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete Collection"
        description={`Delete "${deleting?.title ?? ""}"? Products inside it will remain in your catalog.`}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
