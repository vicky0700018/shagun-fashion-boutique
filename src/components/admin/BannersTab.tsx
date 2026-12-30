import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Icon } from "@/components/site/Icon";
import { SITE_PAGES } from "@/components/site/links";
import { SmartImage } from "@/components/site/SmartImage";
import { newId } from "@/store/store";
import type { HeroBanner, PromoBanner, StoreData } from "@/store/types";

import { ConfirmDialog } from "./ConfirmDialog";
import { ImagePickerField } from "./ImagePickerField";

interface BannersTabProps {
  data: StoreData;
  update: (change: (d: StoreData) => StoreData, log?: string) => boolean;
}

const EMPTY_PROMO: Omit<PromoBanner, "id"> = {
  title: "",
  text: "",
  image: "/images/banner-new-arrivals.jpg",
  ctaText: "Explore Now",
  link: "/new-arrivals",
  active: true,
};

export function BannersTab({ data, update }: BannersTabProps) {
  const [hero, setHero] = useState<HeroBanner>(data.hero);
  const [editingPromo, setEditingPromo] = useState<PromoBanner | "new" | null>(null);
  const [deletingPromo, setDeletingPromo] = useState<PromoBanner | null>(null);
  const [promoForm, setPromoForm] = useState<Omit<PromoBanner, "id">>(EMPTY_PROMO);

  useEffect(() => {
    setHero(data.hero);
  }, [data.hero]);

  const saveHero = (e: FormEvent) => {
    e.preventDefault();
    if (!hero.heading.trim()) {
      toast.error("Hero heading cannot be empty.");
      return;
    }
    const ok = update(
      (prev) => ({
        ...prev,
        hero: {
          ...hero,
          heading: hero.heading.trim(),
          description: hero.description.trim(),
          primaryCta: hero.primaryCta.trim() || "Explore Collections",
          secondaryCta: hero.secondaryCta.trim() || "Contact Us",
        },
      }),
      "Updated homepage hero banner",
    );
    if (!ok) {
      toast.error("Browser storage is full.");
      return;
    }
    toast.success("Homepage hero banner saved.");
  };

  const openNewPromo = () => {
    setPromoForm(EMPTY_PROMO);
    setEditingPromo("new");
  };

  const openEditPromo = (promo: PromoBanner) => {
    setPromoForm({
      title: promo.title,
      text: promo.text,
      image: promo.image,
      ctaText: promo.ctaText,
      link: promo.link,
      active: promo.active,
    });
    setEditingPromo(promo);
  };

  const savePromo = (e: FormEvent) => {
    e.preventDefault();
    const title = promoForm.title.trim();
    if (!title) {
      toast.error("Promotional banner title is required.");
      return;
    }
    const item: PromoBanner = {
      id: editingPromo === "new" || !editingPromo ? newId("promo") : editingPromo.id,
      title,
      text: promoForm.text.trim(),
      image: promoForm.image.trim() || "/images/banner-new-arrivals.jpg",
      ctaText: promoForm.ctaText.trim(),
      link: promoForm.link,
      active: promoForm.active,
    };

    const ok = update(
      (prev) => ({
        ...prev,
        promos:
          editingPromo === "new"
            ? [...prev.promos, item]
            : prev.promos.map((p) => (p.id === item.id ? item : p)),
      }),
      editingPromo === "new"
        ? `Added promotional banner "${title}"`
        : `Updated promotional banner "${title}"`,
    );
    if (!ok) {
      toast.error("Browser storage is full.");
      return;
    }
    toast.success("Promotional banner saved.");
    setEditingPromo(null);
  };

  const togglePromo = (promo: PromoBanner) => {
    const next = !promo.active;
    const ok = update(
      (prev) => ({
        ...prev,
        promos: prev.promos.map((p) => (p.id === promo.id ? { ...p, active: next } : p)),
      }),
      `${next ? "Activated" : "Paused"} promotional banner "${promo.title}"`,
    );
    if (ok) toast.success(`Banner ${next ? "activated" : "paused"}.`);
  };

  const confirmDeletePromo = () => {
    if (!deletingPromo) return;
    const target = deletingPromo;
    const ok = update(
      (prev) => ({
        ...prev,
        promos: prev.promos.filter((p) => p.id !== target.id),
      }),
      `Deleted promotional banner "${target.title}"`,
    );
    if (ok) toast.success("Promotional banner deleted.");
    setDeletingPromo(null);
  };

  return (
    <div className="space-y-10">
      <div>
        <p className="eyebrow">Visuals</p>
        <h1 className="mt-1 text-4xl text-primary">Banner Management</h1>
      </div>

      {/* Hero Editor */}
      <form
        onSubmit={saveHero}
        className="space-y-6 rounded-md border border-border bg-card p-6 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <h2 className="text-2xl text-primary">Homepage Hero Banner</h2>
          <button type="submit" className="btn-primary px-5! py-2!">
            Save Hero Banner
          </button>
        </div>

        <ImagePickerField
          label="Hero Banner Image"
          value={hero.image}
          onChange={(image) => setHero({ ...hero, image })}
          aspectClass="aspect-[16/10]"
          maxSide={1400}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1.5 block font-medium">Banner Heading</span>
            <input
              className="field"
              value={hero.heading}
              onChange={(e) => setHero({ ...hero, heading: e.target.value })}
            />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1.5 block font-medium">Banner Description</span>
            <textarea
              rows={2}
              className="field"
              value={hero.description}
              onChange={(e) => setHero({ ...hero, description: e.target.value })}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Primary CTA Button Text</span>
            <input
              className="field"
              value={hero.primaryCta}
              onChange={(e) => setHero({ ...hero, primaryCta: e.target.value })}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Secondary CTA Button Text</span>
            <input
              className="field"
              value={hero.secondaryCta}
              onChange={(e) => setHero({ ...hero, secondaryCta: e.target.value })}
            />
          </label>
        </div>
      </form>

      {/* Promotional Banners */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl text-primary">Promotional Banners</h2>
            <p className="text-sm text-muted-foreground">
              Active promotional banners appear on the homepage between Categories and New Arrivals.
            </p>
          </div>
          <button type="button" onClick={openNewPromo} className="btn-primary px-4! py-2.5!">
            <Icon name="plus" className="h-4 w-4" />
            Add Promo Banner
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {data.promos.map((promo) => (
            <article
              key={promo.id}
              className="overflow-hidden rounded-md border border-border bg-card shadow-card"
            >
              <div className="relative">
                <SmartImage src={promo.image} alt={promo.title} className="aspect-[16/7]" />
                <span
                  className={`absolute right-3 top-3 rounded-full border px-2.5 py-0.5 text-[0.68rem] font-medium ${
                    promo.active
                      ? "border-success/40 bg-card/95 text-success"
                      : "border-border bg-card/95 text-muted-foreground"
                  }`}
                >
                  {promo.active ? "Active" : "Paused"}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-2xl text-primary">{promo.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{promo.text}</p>
                <p className="mt-2 text-xs text-gold">
                  CTA: {promo.ctaText || "None"} → {promo.link}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                  <button
                    type="button"
                    onClick={() => togglePromo(promo)}
                    className="text-xs font-medium uppercase tracking-[0.14em] text-primary hover:text-gold"
                  >
                    {promo.active ? "Pause" : "Activate"}
                  </button>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditPromo(promo)}
                      aria-label={`Edit ${promo.title}`}
                      className="rounded-sm border border-border p-2 text-foreground/80 hover:border-primary hover:text-primary"
                    >
                      <Icon name="pencil" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingPromo(promo)}
                      aria-label={`Delete ${promo.title}`}
                      className="rounded-sm border border-border p-2 text-destructive hover:border-destructive hover:bg-destructive/10"
                    >
                      <Icon name="trash" className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
          {data.promos.length === 0 && (
            <p className="rounded-md border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground md:col-span-2">
              No promotional banners configured.
            </p>
          )}
        </div>
      </section>

      {editingPromo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-deep/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Promotional Banner Form"
        >
          <form
            onSubmit={savePromo}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-md border border-border bg-card p-6 shadow-soft"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="text-3xl text-primary">
                {editingPromo === "new" ? "Add Promotional Banner" : "Edit Promotional Banner"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingPromo(null)}
                aria-label="Close form"
                className="rounded-sm border border-border p-2 text-muted-foreground hover:text-primary"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Title *</span>
                <input
                  className="field"
                  required
                  value={promoForm.title}
                  onChange={(e) => setPromoForm({ ...promoForm, title: e.target.value })}
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Description</span>
                <textarea
                  rows={2}
                  className="field"
                  value={promoForm.text}
                  onChange={(e) => setPromoForm({ ...promoForm, text: e.target.value })}
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">CTA Button Text</span>
                  <input
                    className="field"
                    value={promoForm.ctaText}
                    onChange={(e) => setPromoForm({ ...promoForm, ctaText: e.target.value })}
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Target Page</span>
                  <select
                    className="field"
                    value={promoForm.link}
                    onChange={(e) => setPromoForm({ ...promoForm, link: e.target.value })}
                  >
                    {SITE_PAGES.map((p) => (
                      <option key={p.to} value={p.to}>
                        {p.label} ({p.to})
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <ImagePickerField
                label="Banner Background Image"
                value={promoForm.image}
                onChange={(image) => setPromoForm({ ...promoForm, image })}
                aspectClass="aspect-[16/7]"
                maxSide={1200}
              />
              <label className="flex cursor-pointer items-center gap-2.5 text-sm">
                <input
                  type="checkbox"
                  checked={promoForm.active}
                  onChange={(e) => setPromoForm({ ...promoForm, active: e.target.checked })}
                  className="accent-primary"
                />
                <span>Active on homepage</span>
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => setEditingPromo(null)}
                className="btn-outline px-4! py-2!"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary px-5! py-2!">
                Save Banner
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deletingPromo)}
        title="Delete Promotional Banner"
        description={`Delete "${deletingPromo?.title ?? ""}"?`}
        onCancel={() => setDeletingPromo(null)}
        onConfirm={confirmDeletePromo}
      />
    </div>
  );
}
