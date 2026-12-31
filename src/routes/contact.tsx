import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Icon, type IconName } from "@/components/site/Icon";
import { PageBanner, SectionHeading } from "@/components/site/PageBanner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SmartImage } from "@/components/site/SmartImage";
import { mapsUrl, publicProducts, telHref, whatsappUrl } from "@/store/catalog";
import { pageMeta } from "@/store/meta";
import { newId, useStore } from "@/store/store";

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
  const { data, update } = useStore();
  const { address, phone, instagram } = data.content;
  const availableProducts = publicProducts(data);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [productId, setProductId] = useState("");
  const [preferredColour, setPreferredColour] = useState("");
  const [preferredSize, setPreferredSize] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedProduct, setSubmittedProduct] = useState<string | null>(null);

  const cards: {
    icon: IconName;
    title: string;
    text: string;
    cta: string;
    href: string;
    external: boolean;
  }[] = [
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = customerName.trim();
    const phoneInput = customerPhone.trim();
    if (!name || !phoneInput) {
      toast.error("Please enter your name and phone number.");
      return;
    }
    const chosen = availableProducts.find((p) => p.id === productId);
    const productName = chosen?.name ?? "General Store Enquiry";
    const colour = preferredColour.trim();
    const size = preferredSize.trim();

    const ok = update(
      (prev) => ({
        ...prev,
        enquiries: [
          {
            id: newId("e"),
            customerName: name,
            phone: phoneInput,
            productName,
            channel: "website",
            status: "new",
            notes: notes.trim(),
            createdAt: Date.now(),
            ...(chosen ? { productId: chosen.id } : {}),
            ...(colour ? { preferredColour: colour } : {}),
            ...(size ? { preferredSize: size } : {}),
          },
          ...prev.enquiries,
        ],
      }),
      `Website enquiry from "${name}" for "${productName}"`,
    );

    if (!ok) {
      toast.error("Could not save enquiry right now. Please message us on WhatsApp.");
      return;
    }

    setSubmittedProduct(productName);
    setCustomerName("");
    setCustomerPhone("");
    setProductId("");
    setPreferredColour("");
    setPreferredSize("");
    setNotes("");
    toast.success("Enquiry sent! Our store team will reach out shortly.");
  };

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
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {card.text}
              </p>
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

      {/* Store Enquiry / Callback Request */}
      <section className="container-site pb-20 md:pb-24">
        <div className="grid gap-10 rounded-md border border-border bg-card p-6 shadow-soft sm:p-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Direct Store Enquiry"
              title="Request Availability or a Callback"
              text="Interested in a particular outfit, size or colour? Leave your details and our store team will confirm stock for you."
              align="left"
            />
            {submittedProduct && (
              <div className="mt-6 rounded-sm border border-gold/60 bg-secondary/70 p-4 text-sm">
                <p className="font-medium text-primary">
                  Thank you! Your enquiry for {submittedProduct} has been recorded.
                </p>
                <a
                  href={whatsappUrl(phone, submittedProduct)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-primary hover:text-gold"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                  Continue on WhatsApp →
                </a>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Your Name *</span>
                <input
                  className="field"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Snehal Patil"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Phone / WhatsApp *</span>
                <input
                  className="field"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98..."
                />
              </label>
            </div>

            <label className="block text-sm">
              <span className="mb-1.5 block font-medium">Style / Product of Interest</span>
              <select
                className="field"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              >
                <option value="">General Enquiry / Store Visit</option>
                {availableProducts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Preferred Colour</span>
                <input
                  className="field"
                  value={preferredColour}
                  onChange={(e) => setPreferredColour(e.target.value)}
                  placeholder="Optional"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Preferred Size</span>
                <input
                  className="field"
                  value={preferredSize}
                  onChange={(e) => setPreferredSize(e.target.value)}
                  placeholder="Optional (e.g., M, L, XL)"
                />
              </label>
            </div>

            <label className="block text-sm">
              <span className="mb-1.5 block font-medium">Message</span>
              <textarea
                rows={3}
                className="field"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ask about available colours, sizes, or preferred visit timing..."
              />
            </label>

            <button type="submit" className="btn-primary w-full sm:w-auto">
              Send Store Enquiry
            </button>
          </form>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-24">
        <div className="container-site grid items-stretch gap-10 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <SectionHeading
              eyebrow="Visit Our Store"
              title="Come See the Collection"
              align="left"
            />
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Photos only say so much. Visit SHAGUN to feel the fabrics, try the fits and get
              personal help choosing colours and sizes.
            </p>
            <p className="mt-6 flex items-start gap-3 font-medium text-foreground">
              <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <span>{address}</span>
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
