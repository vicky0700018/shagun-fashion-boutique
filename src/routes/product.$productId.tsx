import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Icon } from "@/components/site/Icon";
import { CategoryLink } from "@/components/site/links";
import { ColourDots, ProductGrid } from "@/components/site/ProductCard";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SmartImage } from "@/components/site/SmartImage";
import { isPublicProduct, publicProducts, telHref, whatsappUrl } from "@/store/catalog";
import { pageMeta } from "@/store/meta";
import { createSeed } from "@/store/seed";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/product/$productId")({
  head: ({ params }) => {
    const product = createSeed().products.find((p) => p.id === params.productId);
    return {
      meta: product
        ? pageMeta(`${product.name} – SHAGUN`, product.description)
        : [
            ...pageMeta("Product Details – SHAGUN", "Product details at SHAGUN, Ichalkaranji."),
            { name: "robots", content: "noindex" },
          ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { productId } = Route.useParams();
  const { data, hydrated } = useStore();
  const product = data.products.find((p) => p.id === productId);
  const visible = product ? isPublicProduct(product, data.categories) : false;
  const [active, setActive] = useState(0);

  useEffect(() => setActive(0), [productId]);

  if (!product || !visible) {
    return (
      <SiteLayout>
        <section className="container-site py-28 text-center">
          {hydrated ? (
            <>
              <p className="eyebrow">Currently Unavailable</p>
              <h1 className="mt-4 text-5xl text-primary">This style is not available right now</h1>
              <p className="mx-auto mt-4 max-w-md text-muted-foreground">
                It may be out of stock. Explore what is available today or contact the store.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/new-arrivals" className="btn-primary">
                  View New Arrivals
                </Link>
                <Link to="/contact" className="btn-outline">
                  Contact Us
                </Link>
              </div>
            </>
          ) : (
            <p className="text-muted-foreground">Loading…</p>
          )}
        </section>
      </SiteLayout>
    );
  }

  const category = data.categories.find((c) => c.id === product.categoryId);
  const images = [product.image, ...product.gallery].filter(Boolean);
  const current = images[Math.min(active, images.length - 1)] ?? product.image;
  const related = publicProducts(data)
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  return (
    <SiteLayout>
      <section className="container-site py-10 md:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground"
        >
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          {category && (
            <>
              <CategoryLink category={category} className="hover:text-primary">
                {category.name}
              </CategoryLink>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span className="text-primary">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SmartImage
              src={current}
              alt={product.name}
              priority
              className="aspect-[3/4] rounded-md shadow-soft"
            />
            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {images.map((image, index) => (
                  <button
                    key={`${index}-${image.slice(-24)}`}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Show image ${index + 1} of ${images.length}`}
                    aria-pressed={index === active}
                    className={`overflow-hidden rounded-sm border-2 transition-colors ${
                      index === active ? "border-gold" : "border-transparent hover:border-accent"
                    }`}
                  >
                    <SmartImage src={image} alt="" className="aspect-square" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:py-4">
            <p className="eyebrow">{category?.name ?? "Fashion"}</p>
            <h1 className="mt-3 text-5xl leading-tight text-primary md:text-6xl">{product.name}</h1>
            {product.price && (
              <p className="mt-3 text-xl font-medium text-foreground">{product.price}</p>
            )}
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-success/10 px-4 py-1.5 text-sm font-medium text-success">
              <span className="h-2 w-2 rounded-full bg-success" />
              Available in store
            </p>
            <p className="mt-6 leading-relaxed text-foreground/80">{product.description}</p>

            <dl className="mt-8 divide-y divide-border border-y border-border">
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 py-4 sm:grid-cols-[7rem_minmax(0,1fr)]">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Colours
                </dt>
                <dd>
                  <ColourDots colours={product.colours} limit={12} />
                  <p className="mt-2 text-sm text-foreground/80">{product.colours.join(", ")}</p>
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 py-4 sm:grid-cols-[7rem_minmax(0,1fr)]">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Sizes</dt>
                <dd className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <span key={size} className="rounded-sm border border-border px-3 py-1 text-sm">
                      {size}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 py-4 sm:grid-cols-[7rem_minmax(0,1fr)]">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Varieties
                </dt>
                <dd className="flex flex-wrap gap-2">
                  {product.varieties.map((variety) => (
                    <span
                      key={variety}
                      className="rounded-full bg-secondary px-3 py-1 text-sm text-primary"
                    >
                      {variety}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl(data.content.phone, product.name)}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
              <a href={telHref(data.content.phone)} className="btn-outline">
                <Icon name="phone" className="h-4 w-4" />
                Call the Store
              </a>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Purchases are made in store. Message us to confirm colours and sizes before you visit.
            </p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-secondary py-16 md:py-20">
          <div className="container-site">
            <h2 className="text-center text-4xl text-primary">You May Also Like</h2>
            <div className="mt-10">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
