import { createFileRoute, Link } from "@tanstack/react-router";

import { Icon } from "@/components/site/Icon";
import { CategoryLink } from "@/components/site/links";
import { PageBanner, SectionHeading } from "@/components/site/PageBanner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SmartImage } from "@/components/site/SmartImage";
import { mapsUrl } from "@/store/catalog";
import { pageMeta } from "@/store/meta";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "About SHAGUN – Women's Fashion Store in Ichalkaranji",
      "SHAGUN brings together ethnic wear, western styles, festive outfits and dress materials for women in Ichalkaranji.",
    ),
  }),
  component: AboutPage,
});

function AboutPage() {
  const { data } = useStore();
  const { content } = data;
  const categories = data.categories.filter((c) => c.enabled);

  return (
    <SiteLayout>
      <PageBanner
        image="/images/banner-ethnic-wear.jpg"
        eyebrow="Our Story"
        title="About SHAGUN"
        text="A women's fashion destination in the heart of Ichalkaranji."
      />

      <section className="container-site py-20 md:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <SmartImage
              src="/images/collection-exclusive.jpg"
              alt="Model in an embroidered burgundy outfit"
              className="aspect-[4/5] rounded-md shadow-soft"
            />
            <div
              className="absolute -bottom-5 -right-5 -z-10 hidden h-full w-full rounded-md border border-gold md:block"
              aria-hidden="true"
            />
          </div>
          <div>
            <SectionHeading eyebrow="Welcome" title="Style, Chosen With Care" align="left" />
            <p className="mt-7 font-serif text-2xl leading-relaxed text-foreground/90">
              {content.aboutIntro}
            </p>
            <p className="mt-5 leading-relaxed text-muted-foreground">{content.aboutBody}</p>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="What We Offer"
            title="Our Product Categories"
            text="A wide range of women's clothing and dress materials under one roof."
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {categories.map((category) => (
              <CategoryLink
                key={category.id}
                category={category}
                className="group flex items-center gap-4 rounded-md border border-border bg-card p-3 transition-shadow hover:shadow-soft"
              >
                <SmartImage
                  src={category.image}
                  alt=""
                  className="h-16 w-16 shrink-0 rounded-full"
                  imgClassName="object-top"
                />
                <span className="min-w-0">
                  <span className="block font-serif text-xl leading-tight text-primary">
                    {category.name}
                  </span>
                  <span className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
                    {category.description}
                  </span>
                </span>
              </CategoryLink>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-20 md:py-28">
        <SectionHeading eyebrow="Store Highlights" title="What Makes Us Special" />
        <div className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {content.whyChoose.map((item) => (
            <div key={item.id} className="flex gap-4 border-b border-border pb-8">
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Icon name="check" className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-2xl text-primary">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-primary-deep">
        <SmartImage
          src="/images/banner-store.jpg"
          alt=""
          className="absolute! inset-0 -z-10 h-full w-full"
        />
        <div className="absolute inset-0 -z-10 bg-primary-deep/80" />
        <div className="container-site flex flex-col items-center py-20 text-center text-primary-foreground">
          <p className="eyebrow">We'd Love to See You</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Visit Our Store</h2>
          <p className="mt-4 max-w-xl text-primary-foreground/85">{content.address}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={mapsUrl(content.address)}
              target="_blank"
              rel="noreferrer"
              className="btn-gold"
            >
              Get Directions
            </a>
            <Link to="/contact" className="btn-light">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
