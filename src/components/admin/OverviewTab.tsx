import { Icon } from "@/components/site/Icon";
import { SmartImage } from "@/components/site/SmartImage";
import { newArrivals } from "@/store/catalog";
import type { StoreData } from "@/store/types";

import { formatTimeAgo, STATUS_META, type AdminTab } from "./adminTypes";

interface OverviewTabProps {
  data: StoreData;
  onNavigate: (tab: AdminTab) => void;
  onAddProduct: () => void;
}

export function OverviewTab({ data, onNavigate, onAddProduct }: OverviewTabProps) {
  const total = data.products.length;
  const availableCount = data.products.filter((p) => p.status === "available").length;
  const outOfStockCount = data.products.filter((p) => p.status === "out-of-stock").length;
  const hiddenCount = data.products.filter((p) => p.status === "hidden").length;
  const arrivalCount = newArrivals(data).length;

  const stats = [
    { label: "Total Products", value: total, accent: "text-primary" },
    { label: "Available Products", value: availableCount, accent: "text-success" },
    { label: "Out of Stock Products", value: outOfStockCount, accent: "text-warning" },
    { label: "Hidden Products", value: hiddenCount, accent: "text-muted-foreground" },
    { label: "Total Categories", value: data.categories.length, accent: "text-primary" },
    { label: "New Arrivals", value: arrivalCount, accent: "text-gold" },
  ];

  const recentProducts = [...data.products].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);

  const pct = (n: number) => (total > 0 ? Math.round((n / total) * 100) : 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Overview</p>
          <h1 className="mt-1 text-4xl text-primary">Dashboard Overview</h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button type="button" onClick={onAddProduct} className="btn-primary px-4! py-2.5!">
            <Icon name="plus" className="h-4 w-4" />
            Add Product
          </button>
          <button
            type="button"
            onClick={() => onNavigate("stock")}
            className="btn-outline px-4! py-2.5!"
          >
            Manage Stock
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-md border border-border bg-card p-6 shadow-card">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
            <p className={`mt-2 font-serif text-5xl ${stat.accent}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Stock Overview + Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-md border border-border bg-card p-6 shadow-card lg:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl text-primary">Stock Overview</h2>
            <button
              type="button"
              onClick={() => onNavigate("stock")}
              className="text-xs uppercase tracking-[0.18em] text-primary hover:text-gold"
            >
              Open Stock Controls →
            </button>
          </div>

          <div className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-secondary">
            {availableCount > 0 && (
              <div
                style={{ width: `${pct(availableCount)}%` }}
                className="bg-success transition-all"
                title={`Available: ${availableCount}`}
              />
            )}
            {outOfStockCount > 0 && (
              <div
                style={{ width: `${pct(outOfStockCount)}%` }}
                className="bg-warning transition-all"
                title={`Out of Stock: ${outOfStockCount}`}
              />
            )}
            {hiddenCount > 0 && (
              <div
                style={{ width: `${pct(hiddenCount)}%` }}
                className="bg-muted-foreground/50 transition-all"
                title={`Hidden: ${hiddenCount}`}
              />
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-6 text-sm">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-success" />
              Available: <strong>{availableCount}</strong> ({pct(availableCount)}%)
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-warning" />
              Out of Stock: <strong>{outOfStockCount}</strong> ({pct(outOfStockCount)}%)
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground" />
              Hidden: <strong>{hiddenCount}</strong> ({pct(hiddenCount)}%)
            </span>
          </div>

          <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {data.categories.map((cat) => {
              const catProducts = data.products.filter((p) => p.categoryId === cat.id);
              const catAvail = catProducts.filter((p) => p.status === "available").length;
              return (
                <div
                  key={cat.id}
                  className="flex items-center justify-between rounded-sm border border-border/80 bg-secondary/30 px-3 py-2 text-xs"
                >
                  <span className="truncate font-medium text-foreground">
                    {cat.name}
                    {!cat.enabled && (
                      <span className="ml-1.5 text-muted-foreground">(Disabled)</span>
                    )}
                  </span>
                  <span className="shrink-0 text-muted-foreground">
                    {catAvail}/{catProducts.length}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-md border border-border bg-card p-6 shadow-card">
          <h2 className="text-2xl text-primary">Quick Actions</h2>
          <div className="mt-5 grid gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate("orders")}
              className="flex items-center justify-between rounded-sm border border-border px-4 py-3 text-left text-sm transition-colors hover:border-primary hover:bg-secondary/50"
            >
              <span>Orders &amp; Enquiries ({data.enquiries.length})</span>
              <Icon name="clipboard" className="h-4 w-4 text-gold" />
            </button>
            <button
              type="button"
              onClick={onAddProduct}
              className="flex items-center justify-between rounded-sm border border-border px-4 py-3 text-left text-sm transition-colors hover:border-primary hover:bg-secondary/50"
            >
              <span>Add New Product</span>
              <Icon name="plus" className="h-4 w-4 text-gold" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("categories")}
              className="flex items-center justify-between rounded-sm border border-border px-4 py-3 text-left text-sm transition-colors hover:border-primary hover:bg-secondary/50"
            >
              <span>Manage Categories</span>
              <Icon name="tag" className="h-4 w-4 text-gold" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("collections")}
              className="flex items-center justify-between rounded-sm border border-border px-4 py-3 text-left text-sm transition-colors hover:border-primary hover:bg-secondary/50"
            >
              <span>Manage Collections</span>
              <Icon name="layers" className="h-4 w-4 text-gold" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("banners")}
              className="flex items-center justify-between rounded-sm border border-border px-4 py-3 text-left text-sm transition-colors hover:border-primary hover:bg-secondary/50"
            >
              <span>Update Hero & Banners</span>
              <Icon name="image" className="h-4 w-4 text-gold" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("content")}
              className="flex items-center justify-between rounded-sm border border-border px-4 py-3 text-left text-sm transition-colors hover:border-primary hover:bg-secondary/50"
            >
              <span>Edit Store Content</span>
              <Icon name="file" className="h-4 w-4 text-gold" />
            </button>
          </div>
        </section>
      </div>

      {/* Recently Added Products + Recent Activities */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-md border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl text-primary">Recently Added Products</h2>
            <button
              type="button"
              onClick={() => onNavigate("products")}
              className="text-xs uppercase tracking-[0.18em] text-primary hover:text-gold"
            >
              View All →
            </button>
          </div>
          <ul className="mt-5 divide-y divide-border">
            {recentProducts.map((product) => {
              const cat = data.categories.find((c) => c.id === product.categoryId);
              const status = STATUS_META[product.status];
              return (
                <li key={product.id} className="flex items-center gap-3.5 py-3">
                  <SmartImage
                    src={product.image}
                    alt={product.name}
                    className="h-14 w-11 shrink-0 rounded-sm"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-foreground">{product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {cat?.name ?? "Uncategorised"}
                      {product.isNew ? " · New Arrival" : ""}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium ${status.badgeClass}`}
                  >
                    {status.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-md border border-border bg-card p-6 shadow-card">
          <h2 className="text-2xl text-primary">Recent Admin Activities</h2>
          {data.activity.length === 0 ? (
            <p className="mt-5 text-sm text-muted-foreground">No activity recorded yet.</p>
          ) : (
            <ul className="mt-5 space-y-3">
              {data.activity.slice(0, 8).map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-4 border-b border-border/70 pb-3 text-sm last:border-b-0 last:pb-0"
                >
                  <span className="text-foreground/90">{item.text}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatTimeAgo(item.at)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
