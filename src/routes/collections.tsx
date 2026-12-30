import { createFileRoute, Link } from "@tanstack/react-router";

import { Icon } from "@/components/site/Icon";
import { PageBanner, SectionHeading } from "@/components/site/PageBanner";
import { ProductGrid } from "@/components/site/ProductCard";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SmartImage } from "@/components/site/SmartImage";
import { collectionProducts } from "@/store/catalog";
import { pageMeta } from "@/store/meta";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: pageMeta(
      "Collections – Curated Women's Fashion Edits | SHAGUN",
      "Everyday elegance, festive glamour, party wear, traditional, contemporary and exclusive collections at SHAGUN, Ichalkaranji.",
    ),
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  const { data } = useStore();
  const collections = data.collections.filter((c) => c.active);

  return (
    <SiteLayout>
      <PageBanner
        image="/images/banner-collections.jpg"
        eyebrow="Curated Edits"
        title="Our Collections"
        text="Looks brought together by mood and occasion, so finding the right outfit feels effortless."
      />

      <section className="container-site py-16 md:py-20">
        <SectionHeading
          eyebrow="Explore"
          title="A Collection for Every Occasion"
          text="Choose a collection to see the styles in it that are available in store today."
        />
        {collections.length === 0 ? (
          <p className="mt-12 text-center text-muted-foreground">
            New collections are being prepared. Please check back soon.
          </p>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection) => (
              <article
                key={collection.id}
                className="group overflow-hidden rounded-md border border-border bg-card shadow-card"
              >
                <SmartImage
                  src={collection.image}
                  alt={collection.title}
                  className="aspect-[4/3]"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="p-6">
                  <h3 className="text-3xl text-primary">{collection.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {collection.description}
                  </p>
                  <Link
                    to="/collections"
                    hash={collection.id}
                    className="mt-5 inline-flex items-center gap-2 border-b border-gold pb-1 text-[0.7rem] uppercase tracking-[0.22em] text-primary"
                  >
                    Explore Collection
                    <Icon name="arrow" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {collections.map((collection, index) => {
        const products = collectionProducts(collection, data);
        return (
          <section
            key={collection.id}
            id={collection.id}
            className={`scroll-mt-28 py-16 md:py-20 ${index % 2 === 0 ? "bg-secondary" : ""}`}
          >
            <div className="container-site">
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <SmartImage
                  src={collection.image}
                  alt={collection.title}
                  className={`aspect-[16/10] rounded-md shadow-soft ${index % 2 === 1 ? "lg:order-2" : ""}`}
                />
                <div>
                  <p className="eyebrow">Collection {String(index + 1).padStart(2, "0")}</p>
                  <h2 className="mt-3 text-4xl text-primary md:text-5xl">{collection.title}</h2>
                  <span className="mt-5 block h-px w-16 bg-gold" aria-hidden="true" />
                  <p className="mt-5 leading-relaxed text-muted-foreground">
                    {collection.description}
                  </p>
                  <p className="mt-4 text-sm text-foreground/70">
                    {products.length} {products.length === 1 ? "style" : "styles"} available now
                  </p>
                </div>
              </div>
              <div className="mt-12">
                {products.length > 0 ? (
                  <ProductGrid products={products} />
                ) : (
                  <p className="rounded-md border border-dashed border-border px-6 py-10 text-center text-muted-foreground">
                    Styles from this collection are being restocked. Contact the store for details.
                  </p>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </SiteLayout>
  );
}
