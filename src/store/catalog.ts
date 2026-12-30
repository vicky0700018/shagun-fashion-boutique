import type { Category, Collection, Product, StoreData } from "./types";

/** Only "available" products in an enabled category are ever shown to customers. */
export function isPublicProduct(product: Product, categories: Category[]): boolean {
  if (product.status !== "available") return false;
  const category = categories.find((c) => c.id === product.categoryId);
  return Boolean(category && category.enabled);
}

export function publicProducts(data: Pick<StoreData, "products" | "categories">): Product[] {
  return data.products
    .filter((p) => isPublicProduct(p, data.categories))
    .sort((a, b) => b.createdAt - a.createdAt);
}

export function newArrivals(data: Pick<StoreData, "products" | "categories">): Product[] {
  return publicProducts(data).filter((p) => p.isNew);
}

export function collectionProducts(
  collection: Collection,
  data: Pick<StoreData, "products" | "categories">,
): Product[] {
  return publicProducts(data).filter((p) => collection.productIds.includes(p.id));
}

export interface CatalogFilters {
  q?: string;
  category?: string;
  colour?: string;
  size?: string;
  variety?: string;
}

export function filterProducts(
  products: Product[],
  categories: Category[],
  filters: CatalogFilters,
): Product[] {
  const q = (filters.q ?? "").trim().toLowerCase();
  return products.filter((p) => {
    if (filters.category && p.categoryId !== filters.category) return false;
    if (filters.colour && !p.colours.includes(filters.colour)) return false;
    if (filters.size && !p.sizes.includes(filters.size)) return false;
    if (filters.variety && !p.varieties.includes(filters.variety)) return false;
    if (q) {
      const categoryName = categories.find((c) => c.id === p.categoryId)?.name ?? "";
      const haystack = [p.name, p.description, categoryName, ...p.varieties, ...p.colours]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function uniqueValues(
  products: Product[],
  key: "colours" | "sizes" | "varieties",
): string[] {
  const seen = new Set<string>();
  for (const p of products) for (const v of p[key]) seen.add(v);
  return [...seen];
}

export function digitsOnly(phone: string): string {
  return phone.replace(/\D/g, "");
}

/** WhatsApp number is the store phone with country code, digits only. */
export function whatsappUrl(phone: string, productName?: string): string {
  const base = `https://wa.me/${digitsOnly(phone)}`;
  if (!productName) return base;
  const message = `Hello SHAGUN, I am interested in ${productName}. Please share more details and availability.`;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function telHref(phone: string): string {
  return `tel:+${digitsOnly(phone)}`;
}

export function mapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`SHAGUN, ${address}`)}`;
}

export function parseList(value: string): string[] {
  return value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
