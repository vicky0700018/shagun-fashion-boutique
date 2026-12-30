import { describe, expect, it } from "vitest";

import {
  collectionProducts,
  filterProducts,
  newArrivals,
  publicProducts,
  whatsappUrl,
} from "@/store/catalog";
import { createSeed } from "@/store/seed";
import { parseStoreData } from "@/store/store";

describe("Catalog & stock visibility", () => {
  it("excludes out-of-stock and hidden products from public listings", () => {
    const data = createSeed();
    expect(data.products.some((p) => p.status === "out-of-stock")).toBe(true);

    const visible = publicProducts(data);
    expect(visible.every((p) => p.status === "available")).toBe(true);

    const firstId = visible[0]?.id;
    expect(firstId).toBeDefined();
    const hiddenData = {
      ...data,
      products: data.products.map((p) =>
        p.id === firstId ? { ...p, status: "hidden" as const } : p,
      ),
    };
    expect(publicProducts(hiddenData).some((p) => p.id === firstId)).toBe(false);
    expect(newArrivals(hiddenData).some((p) => p.id === firstId)).toBe(false);
  });

  it("hides products when their category is disabled", () => {
    const data = createSeed();
    const disabledData = {
      ...data,
      categories: data.categories.map((c) => (c.id === "kurtis" ? { ...c, enabled: false } : c)),
    };
    expect(publicProducts(disabledData).some((p) => p.categoryId === "kurtis")).toBe(false);
  });

  it("filters products by search query, category, colour, size and variety", () => {
    const data = createSeed();
    const products = publicProducts(data);

    const anarkali = filterProducts(products, data.categories, { variety: "Anarkali" });
    expect(anarkali.length).toBeGreaterThan(0);
    expect(anarkali.every((p) => p.varieties.includes("Anarkali"))).toBe(true);

    const maroonXL = filterProducts(products, data.categories, {
      colour: "Maroon",
      size: "XL",
    });
    expect(maroonXL.length).toBeGreaterThan(0);
    expect(maroonXL.every((p) => p.colours.includes("Maroon") && p.sizes.includes("XL"))).toBe(
      true,
    );
  });

  it("only includes available products inside collections", () => {
    const data = createSeed();
    const party = data.collections.find((c) => c.id === "party-wear-collection");
    expect(party).toBeDefined();
    const items = collectionProducts(party!, data);
    expect(items.some((p) => p.id === "p18")).toBe(false);
  });

  it("generates WhatsApp enquiry URL with product name", () => {
    const url = whatsappUrl("+91 98232 37337", "Embroidered Anarkali Suit");
    expect(url).toContain("https://wa.me/919823237337?text=");
    expect(decodeURIComponent(url)).toContain("Embroidered Anarkali Suit");
  });

  it("recovers safely from invalid localStorage JSON", () => {
    const recovered = parseStoreData("{broken json");
    expect(recovered.products.length).toBeGreaterThanOrEqual(20);
    expect(recovered.admin.username).toBe("admin");
  });
});
