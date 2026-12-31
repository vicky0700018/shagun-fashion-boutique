import type { EnquiryChannel, EnquiryStatus, ProductStatus } from "@/store/types";

export type AdminTab =
  | "overview"
  | "orders"
  | "products"
  | "stock"
  | "categories"
  | "collections"
  | "banners"
  | "content"
  | "settings";

export const ENQUIRY_STATUS_META: Record<EnquiryStatus, { label: string; badgeClass: string }> = {
  new: {
    label: "New",
    badgeClass: "bg-primary/10 text-primary border-primary/30",
  },
  contacted: {
    label: "Contacted",
    badgeClass: "bg-gold/15 text-primary border-gold/40",
  },
  confirmed: {
    label: "Confirmed",
    badgeClass: "bg-secondary text-primary border-accent/60",
  },
  completed: {
    label: "Completed",
    badgeClass: "bg-success/12 text-success border-success/30",
  },
  cancelled: {
    label: "Cancelled",
    badgeClass: "bg-muted text-muted-foreground border-border",
  },
};

export const ENQUIRY_CHANNEL_LABEL: Record<EnquiryChannel, string> = {
  whatsapp: "WhatsApp",
  "walk-in": "Walk-in",
  call: "Phone Call",
  website: "Website",
};

export const STATUS_META: Record<
  ProductStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  available: {
    label: "Available",
    badgeClass: "bg-success/12 text-success border-success/30",
    dotClass: "bg-success",
  },
  "out-of-stock": {
    label: "Out of Stock",
    badgeClass: "bg-warning/15 text-warning border-warning/30",
    dotClass: "bg-warning",
  },
  hidden: {
    label: "Hidden",
    badgeClass: "bg-muted text-muted-foreground border-border",
    dotClass: "bg-muted-foreground",
  },
};

export const COMMON_SIZES = ["S", "M", "L", "XL", "XXL", "3XL", "4XL", "5XL", "Unstitched"];

export const PRESET_IMAGES: { label: string; path: string }[] = [
  { label: "Hero Banner", path: "/images/shagun-hero.jpg" },
  { label: "Store Banner", path: "/images/banner-store.jpg" },
  { label: "New Arrivals Banner", path: "/images/banner-new-arrivals.jpg" },
  { label: "Ethnic Wear Banner", path: "/images/banner-ethnic-wear.jpg" },
  { label: "Western Wear Banner", path: "/images/banner-western-wear.jpg" },
  { label: "Dress Materials Banner", path: "/images/banner-dress-materials.jpg" },
  { label: "Collections Banner", path: "/images/banner-collections.jpg" },
  { label: "Category: Ethnic Wear", path: "/images/category-ethnic-wear.jpg" },
  { label: "Category: Kurtis", path: "/images/category-kurtis.jpg" },
  { label: "Category: Western Wear", path: "/images/category-western-wear.jpg" },
  { label: "Category: Co-ord Sets", path: "/images/category-co-ord-sets.jpg" },
  { label: "Category: Indo-Western", path: "/images/category-indo-western.jpg" },
  { label: "Category: Party Wear", path: "/images/category-party-wear.jpg" },
  { label: "Category: Bridal & Festive", path: "/images/category-bridal-festive.jpg" },
  { label: "Category: Dress Materials", path: "/images/category-dress-materials.jpg" },
  { label: "Category: Plus Size", path: "/images/category-plus-size.jpg" },
  { label: "Collection: Everyday Elegance", path: "/images/collection-everyday-elegance.jpg" },
  { label: "Collection: Festive Glamour", path: "/images/collection-festive-glamour.jpg" },
  { label: "Collection: Contemporary", path: "/images/collection-contemporary.jpg" },
  { label: "Collection: Party Wear", path: "/images/collection-party-wear.jpg" },
  { label: "Collection: Traditional", path: "/images/collection-traditional.jpg" },
  { label: "Collection: Exclusive", path: "/images/collection-exclusive.jpg" },
  { label: "Printed Kurti", path: "/images/product-01-printed-kurti.jpg" },
  { label: "Anarkali Suit", path: "/images/product-02-anarkali-suit.jpg" },
  { label: "Co-ord Set", path: "/images/product-03-coord-set.jpg" },
  { label: "Floral Dress", path: "/images/product-04-floral-dress.jpg" },
  { label: "Indo-Western Set", path: "/images/product-05-indo-western.jpg" },
  { label: "Party Dress", path: "/images/product-06-party-dress.jpg" },
  { label: "Festive Suit Set", path: "/images/product-07-festive-suit-set.jpg" },
  { label: "Bridal Lehenga", path: "/images/product-08-bridal-lehenga.jpg" },
  { label: "Cotton Dress Material", path: "/images/product-09-cotton-dress-material.jpg" },
  { label: "Unstitched Suit", path: "/images/product-10-unstitched-suit.jpg" },
  { label: "Plus Size Kurti", path: "/images/product-11-plus-size-kurti.jpg" },
  { label: "Casual Top", path: "/images/product-12-casual-top.jpg" },
  { label: "Traditional Set", path: "/images/product-13-traditional-set.jpg" },
  { label: "Festive Sharara", path: "/images/product-14-festive-sharara.jpg" },
  { label: "Casual Kurti", path: "/images/product-15-casual-kurti.jpg" },
  { label: "Palazzo Set", path: "/images/product-16-palazzo-set.jpg" },
  {
    label: "Embroidered Dress Material",
    path: "/images/product-17-embroidered-dress-material.jpg",
  },
  { label: "Premium Party Outfit", path: "/images/product-18-premium-party-outfit.jpg" },
  { label: "Floral Co-ord Set", path: "/images/product-19-floral-coord-set.jpg" },
  { label: "Traditional Festive Suit", path: "/images/product-20-traditional-festive-suit.jpg" },
  { label: "Detail: Print", path: "/images/detail-print.jpg" },
  { label: "Detail: Embroidery", path: "/images/detail-embroidery.jpg" },
  { label: "Detail: Drape", path: "/images/detail-drape.jpg" },
  { label: "Detail: Festive", path: "/images/detail-festive.jpg" },
];

export function formatTimeAgo(timestamp: number): string {
  if (!timestamp) return "Recently";
  const diffMs = Date.now() - timestamp;
  if (diffMs < 60_000) return "Just now";
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return new Date(timestamp).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
