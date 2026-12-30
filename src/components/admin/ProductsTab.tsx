import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";

import { Icon } from "@/components/site/Icon";
import { ColourDots } from "@/components/site/ProductCard";
import { SmartImage } from "@/components/site/SmartImage";
import { isPublicProduct, parseList } from "@/store/catalog";
import { fileToDataUrl } from "@/store/image";
import { newId } from "@/store/store";
import type { Product, ProductStatus, StoreData } from "@/store/types";

import { COMMON_SIZES, PRESET_IMAGES, STATUS_META } from "./adminTypes";
import { ConfirmDialog } from "./ConfirmDialog";
import { ImagePickerField } from "./ImagePickerField";

interface ProductsTabProps {
  data: StoreData;
  update: (change: (d: StoreData) => StoreData, log?: string) => boolean;
  openAddSignal: number;
}

interface ProductFormState {
  name: string;
  categoryId: string;
  description: string;
  image: string;
  gallery: string[];
  coloursText: string;
  sizes: string[];
  customSizesText: string;
  varietiesText: string;
  price: string;
  status: ProductStatus;
  isNew: boolean;
}

function toFormState(product: Product | null, defaultCategoryId: string): ProductFormState {
  if (!product) {
    return {
      name: "",
      categoryId: defaultCategoryId,
      description: "",
      image: "/images/product-01-printed-kurti.jpg",
      gallery: [],
      coloursText: "",
      sizes: ["S", "M", "L", "XL"],
      customSizesText: "",
      varietiesText: "",
      price: "",
      status: "available",
      isNew: true,
    };
  }
  const commonSet = new Set(COMMON_SIZES);
  const stdSizes = product.sizes.filter((s) => commonSet.has(s));
  const customSizes = product.sizes.filter((s) => !commonSet.has(s));
  return {
    name: product.name,
    categoryId: product.categoryId || defaultCategoryId,
    description: product.description,
    image: product.image,
    gallery: [...product.gallery],
    coloursText: product.colours.join(", "),
    sizes: stdSizes,
    customSizesText: customSizes.join(", "),
    varietiesText: product.varieties.join(", "),
    price: product.price ?? "",
    status: product.status,
    isNew: product.isNew,
  };
}

export function ProductsTab({ data, update, openAddSignal }: ProductsTabProps) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<"" | ProductStatus>("");
  const [onlyNew, setOnlyNew] = useState(false);

  const [viewing, setViewing] = useState<Product | null>(null);
  const [editing, setEditing] = useState<Product | "new" | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  const defaultCat = data.categories[0]?.id ?? "ethnic-wear";
  const [form, setForm] = useState<ProductFormState>(() => toFormState(null, defaultCat));
  const [galleryUrlInput, setGalleryUrlInput] = useState("");
  const [showGalleryPresets, setShowGalleryPresets] = useState(false);
  const galleryFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (openAddSignal > 0) {
      setForm(toFormState(null, defaultCat));
      setEditing("new");
    }
  }, [openAddSignal, defaultCat]);

  const openNew = () => {
    setForm(toFormState(null, defaultCat));
    setGalleryUrlInput("");
    setShowGalleryPresets(false);
    setEditing("new");
  };

  const openEdit = (product: Product) => {
    setForm(toFormState(product, defaultCat));
    setGalleryUrlInput("");
    setShowGalleryPresets(false);
    setEditing(product);
  };

  const filtered = data.products
    .filter((p) => {
      if (categoryFilter && p.categoryId !== categoryFilter) return false;
      if (statusFilter && p.status !== statusFilter) return false;
      if (onlyNew && !p.isNew) return false;
      const q = query.trim().toLowerCase();
      if (q) {
        const catName = data.categories.find((c) => c.id === p.categoryId)?.name ?? "";
        const hay = [p.name, p.description, catName, ...p.colours, ...p.varieties]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  const handleGalleryUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;
    try {
      const urls = await Promise.all(files.map((f) => fileToDataUrl(f, 800)));
      setForm((prev) => ({ ...prev, gallery: [...prev.gallery, ...urls] }));
      toast.success(`Added ${urls.length} gallery ${urls.length === 1 ? "image" : "images"}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not upload gallery image.");
    }
  };

  const saveProduct = (e: FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) {
      toast.error("Product name is required.");
      return;
    }
    if (!form.categoryId) {
      toast.error("Please select a category.");
      return;
    }
    const colours = parseList(form.coloursText);
    const sizes = [...new Set([...form.sizes, ...parseList(form.customSizesText)])];
    const varieties = parseList(form.varietiesText);
    const trimmedPrice = form.price.trim();

    const baseProduct: Product = {
      id: editing === "new" || !editing ? newId("p") : editing.id,
      name,
      categoryId: form.categoryId,
      description: form.description.trim() || `${name} available at SHAGUN.`,
      image: form.image.trim() || "/images/product-01-printed-kurti.jpg",
      gallery: form.gallery.filter(Boolean),
      colours: colours.length > 0 ? colours : ["Assorted"],
      sizes: sizes.length > 0 ? sizes : ["Free Size"],
      varieties: varieties.length > 0 ? varieties : ["Boutique Collection"],
      status: form.status,
      isNew: form.isNew,
      createdAt: editing === "new" || !editing ? Date.now() : editing.createdAt,
      ...(trimmedPrice ? { price: trimmedPrice } : {}),
    };

    const ok = update(
      (prev) => ({
        ...prev,
        products:
          editing === "new"
            ? [baseProduct, ...prev.products]
            : prev.products.map((p) => (p.id === baseProduct.id ? baseProduct : p)),
      }),
      editing === "new" ? `Added product "${name}"` : `Updated product "${name}"`,
    );

    if (!ok) {
      toast.error("Browser storage is full. Try using smaller images or removing unused uploads.");
      return;
    }

    toast.success(editing === "new" ? "Product added." : "Product updated.");
    setEditing(null);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    const target = deleting;
    const ok = update(
      (prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== target.id),
        collections: prev.collections.map((c) => ({
          ...c,
          productIds: c.productIds.filter((id) => id !== target.id),
        })),
      }),
      `Deleted product "${target.name}"`,
    );
    if (!ok) {
      toast.error("Could not update browser storage.");
      return;
    }
    toast.success(`"${target.name}" deleted.`);
    setDeleting(null);
  };

  const quickStatusChange = (product: Product, status: ProductStatus) => {
    if (product.status === status) return;
    const ok = update(
      (prev) => ({
        ...prev,
        products: prev.products.map((p) => (p.id === product.id ? { ...p, status } : p)),
      }),
      `Marked "${product.name}" as ${STATUS_META[status].label}`,
    );
    if (ok) toast.success(`${product.name} → ${STATUS_META[status].label}`);
  };

  const toggleSize = (size: string) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Catalog</p>
          <h1 className="mt-1 text-4xl text-primary">Product Management</h1>
        </div>
        <button type="button" onClick={openNew} className="btn-primary px-4! py-2.5!">
          <Icon name="plus" className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="rounded-md border border-border bg-card p-4 shadow-card">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
          <label className="relative block">
            <span className="sr-only">Search products</span>
            <Icon
              name="search"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              className="field pl-9!"
              placeholder="Search name, variety, colour..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select
            aria-label="Filter by category"
            className="field"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All categories</option>
            {data.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by availability"
            className="field"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "" | ProductStatus)}
          >
            <option value="">All statuses</option>
            <option value="available">Available</option>
            <option value="out-of-stock">Out of Stock</option>
            <option value="hidden">Hidden</option>
          </select>
          <label className="flex cursor-pointer items-center gap-2 rounded-sm border border-border px-3 py-2 text-sm">
            <input
              type="checkbox"
              checked={onlyNew}
              onChange={(e) => setOnlyNew(e.target.checked)}
              className="accent-primary"
            />
            <span>New Arrivals</span>
          </label>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Showing {filtered.length} of {data.products.length} products
        </p>
      </div>

      {/* Mobile Product Cards */}
      <div className="space-y-3 md:hidden">
        {filtered.map((product) => {
          const category = data.categories.find((c) => c.id === product.categoryId);
          return (
            <article
              key={product.id}
              className="rounded-md border border-border bg-card p-4 shadow-card"
            >
              <div className="flex gap-3.5">
                <SmartImage
                  src={product.image}
                  alt={product.name}
                  className="h-20 w-16 shrink-0 rounded-sm border border-border"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-gold">
                    {category?.name ?? "Uncategorised"}
                  </p>
                  <p className="mt-0.5 truncate font-medium text-foreground">{product.name}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    {product.isNew && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-primary">
                        New Arrival
                      </span>
                    )}
                    {product.price && (
                      <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[0.65rem] font-medium text-primary">
                        {product.price}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 truncate text-xs text-muted-foreground">
                    Sizes: {product.sizes.join(", ")}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                <select
                  aria-label={`Change availability for ${product.name}`}
                  value={product.status}
                  onChange={(e) => quickStatusChange(product, e.target.value as ProductStatus)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${STATUS_META[product.status].badgeClass}`}
                >
                  <option value="available">Available</option>
                  <option value="out-of-stock">Out of Stock</option>
                  <option value="hidden">Hidden</option>
                </select>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setViewing(product)}
                    aria-label={`View ${product.name}`}
                    className="rounded-sm border border-border p-2 text-foreground/80 hover:border-primary hover:text-primary"
                  >
                    <Icon name="eye" className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(product)}
                    aria-label={`Edit ${product.name}`}
                    className="rounded-sm border border-border p-2 text-foreground/80 hover:border-primary hover:text-primary"
                  >
                    <Icon name="pencil" className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleting(product)}
                    aria-label={`Delete ${product.name}`}
                    className="rounded-sm border border-border p-2 text-destructive hover:border-destructive hover:bg-destructive/10"
                  >
                    <Icon name="trash" className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
        {filtered.length === 0 && (
          <p className="rounded-md border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            No products match your search or filters.
          </p>
        )}
      </div>

      {/* Desktop Product Table */}
      <div className="hidden overflow-hidden rounded-md border border-border bg-card shadow-card md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-border bg-secondary/60 text-xs uppercase tracking-[0.16em] text-primary">
              <tr>
                <th className="px-4 py-3.5">Product</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Colours & Sizes</th>
                <th className="px-4 py-3.5">Availability</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((product) => {
                const category = data.categories.find((c) => c.id === product.categoryId);
                return (
                  <tr key={product.id} className="hover:bg-secondary/25">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3.5">
                        <SmartImage
                          src={product.image}
                          alt={product.name}
                          className="h-16 w-12 shrink-0 rounded-sm border border-border"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-foreground">{product.name}</p>
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {product.isNew && (
                              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-primary">
                                New Arrival
                              </span>
                            )}
                            {product.price && (
                              <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[0.65rem] font-medium text-primary">
                                {product.price}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      {category?.name ?? "Uncategorised"}
                    </td>
                    <td className="px-4 py-3.5">
                      <ColourDots colours={product.colours} limit={4} />
                      <p className="mt-1 text-xs text-muted-foreground">
                        {product.sizes.join(", ")}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        aria-label={`Change availability for ${product.name}`}
                        value={product.status}
                        onChange={(e) =>
                          quickStatusChange(product, e.target.value as ProductStatus)
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-medium ${STATUS_META[product.status].badgeClass}`}
                      >
                        <option value="available">Available</option>
                        <option value="out-of-stock">Out of Stock</option>
                        <option value="hidden">Hidden</option>
                      </select>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewing(product)}
                          aria-label={`View ${product.name}`}
                          title="View product"
                          className="rounded-sm border border-border p-2 text-foreground/80 hover:border-primary hover:text-primary"
                        >
                          <Icon name="eye" className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(product)}
                          aria-label={`Edit ${product.name}`}
                          title="Edit product"
                          className="rounded-sm border border-border p-2 text-foreground/80 hover:border-primary hover:text-primary"
                        >
                          <Icon name="pencil" className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleting(product)}
                          aria-label={`Delete ${product.name}`}
                          title="Delete product"
                          className="rounded-sm border border-border p-2 text-destructive hover:border-destructive hover:bg-destructive/10"
                        >
                          <Icon name="trash" className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">
                    No products match your search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      {viewing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-deep/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`View ${viewing.name}`}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-md border border-border bg-card p-6 shadow-soft">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">
                  {data.categories.find((c) => c.id === viewing.categoryId)?.name ?? "Fashion"}
                </p>
                <h2 className="mt-1 text-3xl text-primary">{viewing.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => setViewing(null)}
                aria-label="Close product preview"
                className="rounded-sm border border-border p-2 text-muted-foreground hover:text-primary"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid gap-6 sm:grid-cols-[200px_minmax(0,1fr)]">
              <div className="space-y-3">
                <SmartImage
                  src={viewing.image}
                  alt={viewing.name}
                  className="aspect-[3/4] rounded-sm border border-border"
                />
                {viewing.gallery.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {viewing.gallery.map((g, i) => (
                      <SmartImage
                        key={`${i}-${g.slice(-16)}`}
                        src={g}
                        alt=""
                        className="aspect-square rounded-sm border border-border"
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${STATUS_META[viewing.status].badgeClass}`}
                  >
                    {STATUS_META[viewing.status].label}
                  </span>
                  {viewing.isNew && (
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      New Arrival
                    </span>
                  )}
                  {viewing.price && (
                    <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-medium text-primary">
                      {viewing.price}
                    </span>
                  )}
                </div>
                <p className="leading-relaxed text-muted-foreground">{viewing.description}</p>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Colours
                  </p>
                  <p className="mt-1">{viewing.colours.join(", ")}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Sizes</p>
                  <p className="mt-1">{viewing.sizes.join(", ")}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Varieties
                  </p>
                  <p className="mt-1">{viewing.varieties.join(", ")}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-border pt-4">
              {isPublicProduct(viewing, data.categories) && (
                <Link
                  to="/product/$productId"
                  params={{ productId: viewing.id }}
                  className="btn-outline px-4! py-2!"
                >
                  Open Public Page
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  const target = viewing;
                  setViewing(null);
                  openEdit(target);
                }}
                className="btn-primary px-4! py-2!"
              >
                Edit Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-deep/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={editing === "new" ? "Add Product" : `Edit ${editing.name}`}
        >
          <form
            onSubmit={saveProduct}
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-md border border-border bg-card p-6 shadow-soft"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <h2 className="text-3xl text-primary">
                {editing === "new" ? "Add New Product" : `Edit: ${editing.name}`}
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

            <div className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Product Name *</span>
                  <input
                    className="field"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Embroidered Festive Kurti"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Category *</span>
                  <select
                    className="field"
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  >
                    {data.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Description</span>
                <textarea
                  rows={3}
                  className="field"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe fabric, embroidery, fit and occasion..."
                />
              </label>

              <ImagePickerField
                label="Main Product Image"
                value={form.image}
                onChange={(image) => setForm({ ...form, image })}
              />

              {/* Gallery Images */}
              <div className="space-y-2.5 rounded-md border border-border bg-secondary/25 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-medium">Additional Gallery Images</span>
                  <div className="flex flex-wrap gap-2">
                    <input
                      ref={galleryFileRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleGalleryUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => galleryFileRef.current?.click()}
                      className="btn-outline px-3! py-1.5! text-[0.68rem]!"
                    >
                      <Icon name="upload" className="h-3.5 w-3.5" />
                      Upload Gallery Photos
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowGalleryPresets((v) => !v)}
                      className="rounded-sm border border-border bg-card px-3 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-primary hover:bg-secondary"
                    >
                      {showGalleryPresets ? "Hide Store Photos" : "Add Store Photo"}
                    </button>
                  </div>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    className="field"
                    value={galleryUrlInput}
                    onChange={(e) => setGalleryUrlInput(e.target.value)}
                    placeholder="Or paste an image path/URL (e.g. /images/detail-embroidery.jpg)"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const val = galleryUrlInput.trim();
                      if (!val) return;
                      setForm((prev) => ({ ...prev, gallery: [...prev.gallery, val] }));
                      setGalleryUrlInput("");
                    }}
                    className="btn-outline shrink-0 px-4! py-2!"
                  >
                    Add
                  </button>
                </div>

                {showGalleryPresets && (
                  <div className="grid max-h-40 grid-cols-4 gap-2 overflow-y-auto rounded-sm border border-border bg-card p-2 sm:grid-cols-6">
                    {PRESET_IMAGES.map((preset) => (
                      <button
                        key={preset.path}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, gallery: [...prev.gallery, preset.path] }))
                        }
                        className="overflow-hidden rounded-sm border border-border hover:border-primary"
                        title={`Add ${preset.label}`}
                      >
                        <SmartImage
                          src={preset.path}
                          alt={preset.label}
                          className="aspect-square"
                        />
                      </button>
                    ))}
                  </div>
                )}

                {form.gallery.length > 0 && (
                  <div className="grid grid-cols-4 gap-3 pt-1 sm:grid-cols-6">
                    {form.gallery.map((imgSrc, idx) => (
                      <div key={`${idx}-${imgSrc.slice(-16)}`} className="group relative">
                        <SmartImage
                          src={imgSrc}
                          alt={`Gallery ${idx + 1}`}
                          className="aspect-square rounded-sm border border-border"
                        />
                        <button
                          type="button"
                          aria-label={`Remove gallery image ${idx + 1}`}
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              gallery: prev.gallery.filter((_, i) => i !== idx),
                            }))
                          }
                          className="absolute right-1 top-1 rounded-full bg-destructive p-1 text-destructive-foreground shadow-sm"
                        >
                          <Icon name="close" className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">
                    Available Colours (comma-separated)
                  </span>
                  <input
                    className="field"
                    value={form.coloursText}
                    onChange={(e) => setForm({ ...form, coloursText: e.target.value })}
                    placeholder="Rose Pink, Maroon, Champagne Gold"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">
                    Varieties / Fabric (comma-separated)
                  </span>
                  <input
                    className="field"
                    value={form.varietiesText}
                    onChange={(e) => setForm({ ...form, varietiesText: e.target.value })}
                    placeholder="Anarkali, Embroidered, With Dupatta"
                  />
                </label>
              </div>

              <div className="space-y-2">
                <span className="block text-sm font-medium">Available Sizes</span>
                <div className="flex flex-wrap gap-2">
                  {COMMON_SIZES.map((size) => {
                    const active = form.sizes.includes(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleSize(size)}
                        className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-card text-foreground hover:border-primary"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
                <input
                  className="field mt-2"
                  value={form.customSizesText}
                  onChange={(e) => setForm({ ...form, customSizesText: e.target.value })}
                  placeholder="Optional extra sizes (comma-separated, e.g., Free Size, Semi-stitched)"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Availability Status</span>
                  <select
                    className="field"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value as ProductStatus })}
                  >
                    <option value="available">Available (Show publicly)</option>
                    <option value="out-of-stock">Out of Stock (Hide publicly)</option>
                    <option value="hidden">Hidden (Never show publicly)</option>
                  </select>
                </label>

                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Price (Optional)</span>
                  <input
                    className="field"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="Leave blank to hide price"
                  />
                </label>

                <label className="flex cursor-pointer items-center gap-2.5 self-end rounded-sm border border-border px-3.5 py-2.5 text-sm">
                  <input
                    type="checkbox"
                    checked={form.isNew}
                    onChange={(e) => setForm({ ...form, isNew: e.target.checked })}
                    className="accent-primary"
                  />
                  <span className="font-medium">Mark as New Arrival</span>
                </label>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="btn-outline px-5! py-2.5!"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary px-6! py-2.5!">
                {editing === "new" ? "Create Product" : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete Product"
        description={`Are you sure you want to permanently delete "${deleting?.name ?? ""}"? This cannot be undone.`}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
