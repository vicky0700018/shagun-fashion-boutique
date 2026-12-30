export interface CatalogSearch {
  q?: string;
  category?: string;
  colour?: string;
  size?: string;
  variety?: string;
}

const KEYS = ["q", "category", "colour", "size", "variety"] as const;

export function validateCatalogSearch(search: Record<string, unknown>): CatalogSearch {
  const out: CatalogSearch = {};
  for (const key of KEYS) {
    const value = search[key];
    if (typeof value === "string" && value) out[key] = value;
    else if (typeof value === "number") out[key] = String(value);
  }
  return out;
}

export type CatalogPatch = Partial<Record<(typeof KEYS)[number], string>>;

export function mergeCatalogSearch(prev: CatalogSearch, patch: CatalogPatch): CatalogSearch {
  const merged: Record<string, string | undefined> = { ...prev, ...patch };
  const out: CatalogSearch = {};
  for (const key of KEYS) {
    const value = merged[key];
    if (value) out[key] = value;
  }
  return out;
}
