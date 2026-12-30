import { filterProducts, uniqueValues } from "@/store/catalog";
import type { CatalogPatch, CatalogSearch } from "@/store/catalogSearch";
import { useStore } from "@/store/store";
import type { Product } from "@/store/types";

import { Icon } from "./Icon";
import { PageBanner, SectionHeading } from "./PageBanner";
import { ProductGrid } from "./ProductCard";

interface CatalogPageProps {
  banner: string;
  eyebrow: string;
  title: string;
  intro: string;
  headingEyebrow: string;
  heading: string;
  headingText: string;
  /** What visitors can expect to find on this page. */
  highlights: string[];
  /** Products this page may show: already limited to available stock. */
  products: Product[];
  search: CatalogSearch;
  onSearch: (patch: CatalogPatch) => void;
}

export function CatalogPage(props: CatalogPageProps) {
  const { data } = useStore();
  const { products, search, onSearch } = props;

  const categoryIds = new Set(products.map((p) => p.categoryId));
  const categories = data.categories.filter((c) => categoryIds.has(c.id));
  const colours = uniqueValues(products, "colours").sort();
  const sizes = uniqueValues(products, "sizes");
  const varieties = uniqueValues(products, "varieties").sort();
  const results = filterProducts(products, data.categories, search);
  const hasFilters = Boolean(
    search.q || search.category || search.colour || search.size || search.variety,
  );

  return (
    <>
      <PageBanner
        image={props.banner}
        eyebrow={props.eyebrow}
        title={props.title}
        text={props.intro}
      />

      <section className="border-b border-border bg-secondary/60">
        <div className="container-site flex flex-wrap justify-center gap-x-8 gap-y-3 py-6">
          {props.highlights.map((item) => (
            <span
              key={item}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary"
            >
              <Icon name="sparkle" className="h-3.5 w-3.5 text-gold" />
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="container-site py-16 md:py-20">
        <SectionHeading
          eyebrow={props.headingEyebrow}
          title={props.heading}
          text={props.headingText}
        />

        <div className="mt-12 rounded-md border border-border bg-card p-5 shadow-card md:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
            <label className="relative block sm:col-span-2 lg:col-span-1">
              <span className="sr-only">Search products</span>
              <Icon
                name="search"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                value={search.q ?? ""}
                onChange={(e) => onSearch({ q: e.target.value })}
                placeholder="Search by name, variety or colour"
                className="field pl-9!"
              />
            </label>
            <label>
              <span className="sr-only">Filter by colour</span>
              <select
                value={search.colour ?? ""}
                onChange={(e) => onSearch({ colour: e.target.value })}
                className="field"
              >
                <option value="">All colours</option>
                {colours.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Filter by size</span>
              <select
                value={search.size ?? ""}
                onChange={(e) => onSearch({ size: e.target.value })}
                className="field"
              >
                <option value="">All sizes</option>
                {sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Filter by variety</span>
              <select
                value={search.variety ?? ""}
                onChange={(e) => onSearch({ variety: e.target.value })}
                className="field"
              >
                <option value="">All varieties</option>
                {varieties.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              disabled={!hasFilters}
              onClick={() => onSearch({ q: "", category: "", colour: "", size: "", variety: "" })}
              className="btn-outline py-2.5! disabled:pointer-events-none disabled:opacity-40"
            >
              Clear
            </button>
          </div>
          {categories.length > 1 && (
            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {[{ id: "", name: "All" }, ...categories].map((category) => {
                const active = (search.category ?? "") === category.id;
                return (
                  <button
                    key={category.id || "all"}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSearch({ category: category.id })}
                    className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground/75 hover:border-primary hover:text-primary"
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">
          Showing {results.length} available {results.length === 1 ? "style" : "styles"}
        </p>

        <div className="mt-6">
          {results.length > 0 ? (
            <ProductGrid products={results} />
          ) : (
            <div className="rounded-md border border-dashed border-border bg-secondary/40 px-6 py-16 text-center">
              <h3 className="text-3xl text-primary">No styles match right now</h3>
              <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                {hasFilters
                  ? "Try clearing the filters, or contact the store and we will help you find what you are looking for."
                  : "New stock is being added. Please check back soon or contact the store."}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
