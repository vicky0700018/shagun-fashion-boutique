import { createFileRoute } from "@tanstack/react-router";

import { Icon, type IconName } from "@/components/site/Icon";
import { PageBanner, SectionHeading } from "@/components/site/PageBanner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SmartImage } from "@/components/site/SmartImage";
import { mapsUrl, telHref, whatsappUrl } from "@/store/catalog";
import { pageMeta } from "@/store/meta";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: pageMeta(
      "Contact SHAGUN – Address, Phone & WhatsApp | Ichalkaranji",
      "Visit SHAGUN near Narayan Peth, Ichalkaranji, or reach the store by phone, WhatsApp or Instagram.",
    ),
  }),
  component: ContactPage,
});

function ContactPage() {
  const { data } = useStore();
  const { address, phone, instagram } = data.content;

  const cards: { icon: IconName; title: string; text: string; cta: string; href: string; external: boolean }[] = [
    {
      icon: "pin",
      title: "Store Address",
      text: address,
      cta: "Open in Google Maps",
      href: mapsUrl(address),
      external: true,
    },
    {
      icon: "phone",
      title: "Call Us",
      text: phone,
      cta: "Call Now",
      href: telHref(phone),
      external: false,
    },
    {
      icon: "whatsapp",
      title: "WhatsApp",
      text: "Send us a message to ask about styles, sizes and availability.",
      cta: "Chat on WhatsApp",
      href: whatsappUrl(phone),
      external: true,
    },
    {
      icon: "instagram",
      title: "Instagram",
      text: "Follow @shagunnx for new arrivals and store updates.",
      cta: "Open Instagram",
      href: instagram,
      external: true,
    },
  ];

  return (
    <SiteLayout>
      <PageBanner
        image="/images/banner-store.jpg"
        eyebrow="Get in Touch"
        title="Contact Us"
        text="Call, message or visit SHAGUN. We are happy to help you find your next favourite outfit."
      />

      <section className="container-site py-20 md:py-24">
        <SectionHeading eyebrow="SHAGUN" title="We're Here to Help" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col rounded-md border border-border bg-card p-7 text-center shadow-card transition-shadow hover:shadow-soft"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon name={card.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-2xl text-primary">{card.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
              <a
                href={card.href}
                {...(card.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="btn-outline mt-6 px-3! py-2.5! text-[0.68rem]!"
              >
                {card.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-24">
        <div className="container-site grid items-stretch gap-10 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <SectionHeading eyebrow="Visit Our Store" title="Come See the Collection" align="left" />
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Photos only say so much. Visit SHAGUN to feel the fabrics, try the fits and get
              personal help choosing colours and sizes.
            </p>
            <p className="mt-6 flex gap-3 font-medium text-foreground">
              <Icon name="pin" className="mt-0.5 shrink-0 text-gold" />
              {address}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={mapsUrl(address)} target="_blank" rel="noreferrer" className="btn-primary">
                Get Directions
              </a>
              <a href={telHref(phone)} className="btn-outline">
                Call the Store
              </a>
            </div>
          </div>
          <SmartImage
            src="/images/banner-new-arrivals.jpg"
            alt="Customer browsing outfits on a boutique rail"
            className="aspect-[4/3] rounded-md shadow-soft"
          />
        </div>
      </section>
    </SiteLayout>
  );
}
