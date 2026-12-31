import { Link } from "@tanstack/react-router";

import { whatsappUrl } from "@/store/catalog";
import { useStore } from "@/store/store";
import type { Product } from "@/store/types";

import { Icon } from "./Icon";
import { SmartImage } from "./SmartImage";

const SWATCHES: Record<string, string> = {
  "rose pink": "#d98a9c",
  cream: "#f3e7d3",
  "sky blue": "#9cc7e6",
  "emerald green": "#1f7a55",
  maroon: "#6d1f2c",
  "navy blue": "#1f2f5c",
  beige: "#d9c7a8",
  olive: "#77794a",
  black: "#1c1a1c",
  "blue floral": "#7fa3d6",
  "pink floral": "#eaa7b8",
  "rust orange": "#b9562a",
  teal: "#1f7f86",
  wine: "#5a1630",
  "rose gold": "#d9a79a",
  magenta: "#b0206f",
  mustard: "#d1a02a",
  "royal blue": "#2747a8",
  "blush pink": "#efc4c8",
  red: "#b3202a",
  "champagne gold": "#c6a15b",
  peach: "#f4b9a0",
  "mint green": "#a8d8c2",
  "bottle green": "#17513c",
  white: "#ffffff",
  lavender: "#bda9dc",
  ivory: "#f6efe0",
  indigo: "#31407f",
  "midnight blue": "#17203f",
  coral: "#f07f6c",
  "royal purple": "#5b2a8a",
  pink: "#e79ab0",
  blue: "#3e6fc0",
  green: "#3d8a55",
  yellow: "#e6c540",
  purple: "#7a4aa6",
  orange: "#e08a3a",
  grey: "#8c8c8c",
  gold: "#c6a15b",
  brown: "#7a5236",
};

export function ColourDots({ colours, limit = 5 }: { colours: string[]; limit?: number }) {
  const shown = colours.slice(0, limit);
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {shown.map((colour) => {
        const hex = SWATCHES[colour.toLowerCase()];
        return hex ? (
          <span
            key={colour}
            title={colour}
            aria-label={colour}
            role="img"
            className="h-4 w-4 rounded-full border border-foreground/15"
            style={{ backgroundColor: hex }}
          />
        ) : (
          <span
            key={colour}
            className="rounded-full border border-border px-2 py-0.5 text-[0.65rem]"
          >
            {colour}
          </span>
        );
      })}
      {colours.length > limit && (
        <span className="text-xs text-muted-foreground">+{colours.length - limit}</span>
      )}
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { data } = useStore();
  const category = data.categories.find((c) => c.id === product.categoryId);

  return (
    <article className="group flex flex-col overflow-hidden rounded-md border border-border bg-card shadow-card transition-shadow duration-500 hover:shadow-soft">
      <Link
        to="/product/$productId"
        params={{ productId: product.id }}
        className="relative block"
        aria-label={`View ${product.name}`}
      >
        <SmartImage
          src={product.image}
          alt={product.name}
          className="aspect-[3/4]"
          imgClassName="transition-transform duration-700 group-hover:scale-105"
        />
        {product.isNew && (
          <span className="absolute left-3 top-3 bg-primary px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.22em] text-primary-foreground">
            New
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.65rem] uppercase tracking-[0.24em] text-gold">
          {category?.name ?? "Fashion"}
        </p>
        <h3 className="mt-1.5 text-2xl leading-tight text-foreground">{product.name}</h3>
        {product.price && <p className="mt-1 text-sm font-medium text-primary">{product.price}</p>}
        <div className="mt-4 space-y-2.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="w-12 shrink-0 uppercase tracking-wider">Colours</span>
            <ColourDots colours={product.colours} />
          </div>
          <div className="flex items-center gap-2">
            <span className="w-12 shrink-0 uppercase tracking-wider">Sizes</span>
            <span className="text-foreground/80">
              {product.sizes.join(" · ") || "Ask in store"}
            </span>
          </div>
        </div>
        <div className="mt-auto pt-4">
          <p className="flex items-center gap-2 text-xs font-medium text-success">
            <span className="h-2 w-2 rounded-full bg-success" />
            Available in store
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link
              to="/product/$productId"
              params={{ productId: product.id }}
              className="btn-outline px-2! py-2.5! text-[0.65rem]! tracking-[0.12em]!"
            >
              View Details
            </Link>
            <a
              href={whatsappUrl(data.content.phone, product.name)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary px-2! py-2.5! text-[0.65rem]! tracking-[0.12em]!"
            >
              <Icon name="whatsapp" className="h-3.5 w-3.5" />
              Enquire
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
