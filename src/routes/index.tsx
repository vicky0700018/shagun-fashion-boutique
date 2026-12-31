import { createFileRoute, Link } from "@tanstack/react-router";

import { Icon, type IconName } from "@/components/site/Icon";
import { CategoryLink, PageLink } from "@/components/site/links";
import { SectionHeading } from "@/components/site/PageBanner";
import { ProductGrid } from "@/components/site/ProductCard";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SmartImage } from "@/components/site/SmartImage";
import { mapsUrl, newArrivals, publicProducts, telHref, whatsappUrl } from "@/store/catalog";
import { pageMeta } from "@/store/meta";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "SHAGUN – Premium Women's Fashion Store in Ichalkaranji",
      "Explore ethnic wear, kurtis, western wear, festive outfits and dress materials available now at SHAGUN, Ichalkaranji.",
    ),
  }),
  component: HomePage,
});

const WHY_ICONS: IconName[] = ["sparkle", "heart", "layers", "clock", "user", "hanger"];

function HomePage() {
  const { data } = useStore();
  const { hero, content } = data;
  const categories = data.categories.filter((c) => c.enabled);
  const arrivals = newArrivals(data).slice(0, 8);
  const collections = data.collections.filter((c) => c.active).slice(0, 5);
  const promos = data.promos.filter((p) => p.active);
  const gallery = publicProducts(data).slice(0, 6);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-secondary md:flex md:min-h-[560px] md:items-center lg:min-h-[640px]">
        <div className="md:absolute md:inset-0 md:-z-10">
          <SmartImage
            src={hero.image}
            alt="Model in an embroidered burgundy anarkali from SHAGUN"
            priority
            className="aspect-[4/3] w-full md:aspect-auto md:h-full"
            imgClassName="object-[80%_center] md:object-center"
          />
        </div>
        <div className="absolute inset-0 -z-10 hidden bg-linear-to-r from-background via-background/88 via-48% to-transparent md:block" />
        <div className="container-site py-12 md:py-28 lg:py-36">
          <div className="max-w-xl animate-fade-up">
            <p className="eyebrow">SHAGUN · Ichalkaranji</p>
            <h1 className="mt-4 text-5xl leading-[1.04] text-primary sm:text-6xl lg:text-7xl">
              {hero.heading}
            </h1>
            <span className="mt-6 block h-px w-20 bg-gold" aria-hidden="true" />
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
              {hero.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/collections" className="btn-primary">
                {hero.primaryCta}
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-outline">
                {hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Boutique Strip */}
      <section className="border-y border-border bg-card">
        <div className="container-site grid grid-cols-2 gap-4 py-5 text-center md:grid-cols-4 md:gap-6">
          {[
            { icon: "sparkle" as IconName, label: "Available In Store Now" },
            { icon: "hanger" as IconName, label: "Ethnic, Western & Fabrics" },
            { icon: "heart" as IconName, label: "Personalised Styling Help" },
            { icon: "whatsapp" as IconName, label: "Direct Store Enquiry" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-center gap-2.5 text-xs uppercase tracking-[0.16em] text-primary"
            >
              <Icon name={item.icon} className="h-4 w-4 shrink-0 text-gold" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-site py-20 md:py-28">
        <SectionHeading
          eyebrow="Shop by Category"
          title="Fashion for Every Mood"
          text="Browse the varieties currently available in store, from everyday kurtis to bridal and festive wear."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryLink
              key={category.id}
              category={category}
              className="group relative block overflow-hidden rounded-md shadow-card"
            >
              <SmartImage
                src={category.image}
                alt={category.name}
                className="aspect-[4/5]"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary-deep/90 via-primary-deep/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground">
                <h3 className="text-3xl">{category.name}</h3>
                <p className="mt-1.5 text-sm text-primary-foreground/85">{category.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 border-b border-gold pb-1 text-[0.7rem] uppercase tracking-[0.22em] text-gold">
                  Explore
                  <Icon
                    name="arrow"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </CategoryLink>
          ))}
        </div>
      </section>

      {/* Promotional banners */}
      {promos.map((promo) => (
        <section key={promo.id} className="relative isolate overflow-hidden bg-primary-deep">
          <SmartImage src={promo.image} alt="" className="absolute! inset-0 -z-10 h-full w-full" />
          <div className="absolute inset-0 -z-10 bg-primary-deep/75" />
          <div className="container-site flex flex-col items-center py-20 text-center text-primary-foreground">
            <p className="eyebrow">In Store Now</p>
            <h2 className="mt-4 max-w-2xl text-4xl md:text-5xl">{promo.title}</h2>
            <p className="mt-4 max-w-xl text-primary-foreground/85">{promo.text}</p>
            {promo.ctaText && (
              <PageLink path={promo.link} className="btn-gold mt-8">
                {promo.ctaText}
              </PageLink>
            )}
          </div>
        </section>
      ))}

      {/* New arrivals */}
      {arrivals.length > 0 && (
        <section className="container-site py-20 md:py-28">
          <SectionHeading
            eyebrow="Just In"
            title="New Arrivals"
            text="The latest styles to reach our shelves. Everything shown here is available in store right now."
          />
          <div className="mt-14">
            <ProductGrid products={arrivals} />
          </div>
          <div className="mt-12 text-center">
            <Link to="/new-arrivals" className="btn-outline">
              View All New Arrivals
            </Link>
          </div>
        </section>
      )}

      {/* Featured collections */}
      {collections.length > 0 && (
        <section className="bg-secondary py-20 md:py-28">
          <div className="container-site">
            <SectionHeading
              eyebrow="Curated Edits"
              title="Featured Collections"
              text="Thoughtfully grouped looks to help you find the right outfit for the occasion."
            />
            <div className="mt-14 grid gap-6 md:grid-cols-6">
              {collections.map((collection, index) => (
                <Link
                  key={collection.id}
                  to="/collections"
                  hash={collection.id}
                  className={`group relative block overflow-hidden rounded-md shadow-card ${
                    index < 2 ? "md:col-span-3" : "md:col-span-2"
                  }`}
                >
                  <SmartImage
                    src={collection.image}
                    alt={collection.title}
                    className={index < 2 ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-[4/5]"}
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-primary-deep/90 via-primary-deep/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground">
                    <p className="text-[0.65rem] uppercase tracking-[0.28em] text-gold">
                      Collection
                    </p>
                    <h3 className="mt-1 text-3xl">{collection.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-primary-foreground/80">
                      {collection.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[0.68rem] uppercase tracking-[0.2em] text-gold">
                      Explore
                      <Icon
                        name="arrow"
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why choose */}
      <section className="container-site py-20 md:py-28">
        <SectionHeading eyebrow="The SHAGUN Promise" title="Why Choose SHAGUN" />
        <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {content.whyChoose.map((item, index) => (
            <div
              key={item.id}
              className="bg-card p-8 transition-colors duration-300 hover:bg-secondary/60"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 text-primary">
                <Icon name={WHY_ICONS[index % WHY_ICONS.length] ?? "sparkle"} />
              </span>
              <h3 className="mt-5 text-2xl text-primary">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram */}
      {gallery.length > 0 && (
        <section className="bg-secondary py-20 md:py-24">
          <div className="container-site">
            <SectionHeading
              eyebrow="@shagunnx"
              title="Follow Our Style Diary"
              text="See new stock, styling ideas and store updates on Instagram."
            />
            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {gallery.map((product) => (
                <a
                  key={product.id}
                  href={content.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${product.name} on Instagram`}
                  className="group relative block overflow-hidden rounded-sm"
                >
                  <SmartImage
                    src={product.image}
                    alt={product.name}
                    className="aspect-square"
                    imgClassName="object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-primary-deep/0 text-primary-foreground opacity-0 transition-all duration-300 group-hover:bg-primary-deep/55 group-hover:opacity-100">
                    <Icon name="instagram" className="h-7 w-7" />
                  </span>
                </a>
              ))}
            </div>
            <div className="mt-10 text-center">
              <a href={content.instagram} target="_blank" rel="noreferrer" className="btn-primary">
                <Icon name="instagram" className="h-4 w-4" />
                Follow Us on Instagram
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Store information */}
      <section className="container-site py-20 md:py-28">
        <div className="grid items-center gap-10 rounded-md border border-border bg-card p-6 shadow-soft sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="relative overflow-hidden rounded-md">
            <SmartImage
              src="/images/banner-store.jpg"
              alt="Inside SHAGUN women's fashion boutique"
              className="aspect-[4/3] rounded-md"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Visit Our Store"
              title="SHAGUN"
              text="Experience fabrics, colours and personalised fitting assistance at our Ichalkaranji store."
              align="left"
            />
            <ul className="mt-7 space-y-4">
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon name="pin" className="h-5 w-5 text-gold" />
                </span>
                <span className="pt-1.5 text-sm leading-relaxed text-foreground/90">
                  {content.address}
                </span>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon name="phone" className="h-5 w-5 text-gold" />
                </span>
                <a href={telHref(content.phone)} className="text-sm font-medium hover:text-primary">
                  {content.phone}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon name="instagram" className="h-5 w-5 text-gold" />
                </span>
                <a
                  href={content.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium hover:text-primary"
                >
                  @shagunnx on Instagram
                </a>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={mapsUrl(content.address)}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Visit Our Store
              </a>
              <a
                href={whatsappUrl(content.phone)}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                WhatsApp
              </a>
              <Link to="/contact" className="btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
