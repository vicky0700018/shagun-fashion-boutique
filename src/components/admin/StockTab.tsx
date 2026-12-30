import { useState } from "react";
import { toast } from "sonner";

import { Icon } from "@/components/site/Icon";
import { SmartImage } from "@/components/site/SmartImage";
import type { Product, ProductStatus, StoreData } from "@/store/types";

import { STATUS_META } from "./adminTypes";

interface StockTabProps {
  data: StoreData;
  update: (change: (d: StoreData) => StoreData, log?: string) => boolean;
}

const STATUSES: ProductStatus[] = ["available", "out-of-stock", "hidden"];

export function StockTab({ data, update }: StockTabProps) {
  const [filter, setFilter] = useState<"all" | ProductStatus>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const counts = {
    all: data.products.length,
    available: data.products.filter((p) => p.status === "available").length,
    "out-of-stock": data.products.filter((p) => p.status === "out-of-stock").length,
    hidden: data.products.filter((p) => p.status === "hidden").length,
  };

  const list = data.products.filter((p) => {
    if (filter !== "all" && p.status !== filter) return false;
    const q = query.trim().toLowerCase();
    if (q) {
      const cat = data.categories.find((c) => c.id === p.categoryId)?.name ?? "";
      if (!`${p.name} ${cat}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const setStatus = (product: Product, status: ProductStatus) => {
    if (product.status === status) return;
    const ok = update(
      (prev) => ({
        ...prev,
        products: prev.products.map((p) => (p.id === product.id ? { ...p, status } : p)),
      }),
      `Changed stock status of "${product.name}" to ${STATUS_META[status].label}`,
    );
    if (ok) toast.success(`"${product.name}" is now ${STATUS_META[status].label}.`);
  };

  const toggleNew = (product: Product) => {
    const nextNew = !product.isNew;
    const ok = update(
      (prev) => ({
        ...prev,
        products: prev.products.map((p) => (p.id === product.id ? { ...p, isNew: nextNew } : p)),
      }),
      `${nextNew ? "Marked" : "Removed"} "${product.name}" ${nextNew ? "as" : "from"} New Arrival`,
    );
    if (ok) toast.success(nextNew ? "Added to New Arrivals." : "Removed from New Arrivals.");
  };

  const applyBulk = (status: ProductStatus) => {
    if (selected.length === 0) return;
    const ids = new Set(selected);
    const ok = update(
      (prev) => ({
        ...prev,
        products: prev.products.map((p) => (ids.has(p.id) ? { ...p, status } : p)),
      }),
      `Bulk updated ${selected.length} products to ${STATUS_META[status].label}`,
    );
    if (ok) {
      toast.success(`Updated ${selected.length} products to ${STATUS_META[status].label}.`);
      setSelected([]);
    }
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Inventory Control</p>
        <h1 className="mt-1 text-4xl text-primary">Stock Visibility Management</h1>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
          Only <strong>Available</strong> products in enabled categories are shown on the public
          website. Marking a product as <strong>Out of Stock</strong> or <strong>Hidden</strong>{" "}
          immediately removes it from Homepage, New Arrivals, Category pages, Collections, and
          Search.
        </p>
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: `All (${counts.all})` },
              { id: "available", label: `Available (${counts.available})` },
              { id: "out-of-stock", label: `Out of Stock (${counts["out-of-stock"]})` },
              { id: "hidden", label: `Hidden (${counts.hidden})` },
            ] as const
          ).map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setFilter(pill.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                filter === pill.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground/80 hover:border-primary"
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        <label className="relative w-full sm:w-72">
          <span className="sr-only">Search stock</span>
          <Icon
            name="search"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            className="field pl-9!"
            placeholder="Filter by product or category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {/* Bulk Action Bar */}
      {selected.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-gold bg-secondary p-4">
          <p className="text-sm font-medium text-primary">
            {selected.length} {selected.length === 1 ? "product" : "products"} selected
          </p>
          <div className="flex flex-wrap gap-2">
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => applyBulk(s)}
                className="rounded-sm border border-primary bg-card px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Set {STATUS_META[s].label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSelected([])}
              className="px-2 py-1.5 text-xs text-muted-foreground hover:text-primary"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Stock List */}
      <div className="divide-y divide-border overflow-hidden rounded-md border border-border bg-card shadow-card">
        {list.map((product) => {
          const cat = data.categories.find((c) => c.id === product.categoryId);
          const catDisabled = Boolean(cat && !cat.enabled);
          return (
            <div
              key={product.id}
              className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3.5">
                <input
                  type="checkbox"
                  aria-label={`Select ${product.name}`}
                  checked={selected.includes(product.id)}
                  onChange={() => toggleSelect(product.id)}
                  className="h-4 w-4 accent-primary"
                />
                <SmartImage
                  src={product.image}
                  alt={product.name}
                  className="h-14 w-11 shrink-0 rounded-sm border border-border"
                />
                <div className="min-w-0">
                  <p className="font-medium text-foreground">{product.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {cat?.name ?? "Uncategorised"}
                    {catDisabled && " (Category disabled — hidden publicly)"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="flex cursor-pointer items-center gap-1.5 rounded-sm border border-border px-2.5 py-1.5 text-xs">
                  <input
                    type="checkbox"
                    checked={product.isNew}
                    onChange={() => toggleNew(product)}
                    className="accent-primary"
                  />
                  <span>New Arrival</span>
                </label>

                <div
                  role="group"
                  aria-label={`Stock status for ${product.name}`}
                  className="inline-flex overflow-hidden rounded-sm border border-border"
                >
                  {STATUSES.map((s) => {
                    const active = product.status === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setStatus(product, s)}
                        className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? s === "available"
                              ? "bg-success text-white"
                              : s === "out-of-stock"
                                ? "bg-warning text-white"
                                : "bg-foreground text-background"
                            : "bg-card text-muted-foreground hover:bg-secondary/60"
                        }`}
                      >
                        {STATUS_META[s].label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
        {list.length === 0 && (
          <p className="p-10 text-center text-sm text-muted-foreground">
            No products in this status filter.
          </p>
        )}
      </div>
    </div>
  );
}
