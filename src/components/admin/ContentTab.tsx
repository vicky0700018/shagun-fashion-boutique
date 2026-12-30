import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Icon } from "@/components/site/Icon";
import { newId } from "@/store/store";
import type { SiteContent, StoreData, WhyItem } from "@/store/types";

interface ContentTabProps {
  data: StoreData;
  update: (change: (d: StoreData) => StoreData, log?: string) => boolean;
}

export function ContentTab({ data, update }: ContentTabProps) {
  const [content, setContent] = useState<SiteContent>(data.content);

  useEffect(() => {
    setContent(data.content);
  }, [data.content]);

  const updateWhy = (id: string, patch: Partial<WhyItem>) => {
    setContent((prev) => ({
      ...prev,
      whyChoose: prev.whyChoose.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const addWhy = () => {
    setContent((prev) => ({
      ...prev,
      whyChoose: [...prev.whyChoose, { id: newId("w"), title: "New Store Highlight", text: "" }],
    }));
  };

  const removeWhy = (id: string) => {
    setContent((prev) => ({
      ...prev,
      whyChoose: prev.whyChoose.filter((item) => item.id !== id),
    }));
  };

  const saveContent = (e: FormEvent) => {
    e.preventDefault();
    if (!content.address.trim() || !content.phone.trim()) {
      toast.error("Store address and phone number are required.");
      return;
    }
    const cleanedWhy = content.whyChoose
      .map((w) => ({ ...w, title: w.title.trim(), text: w.text.trim() }))
      .filter((w) => w.title);

    const ok = update(
      (prev) => ({
        ...prev,
        content: {
          ...content,
          aboutIntro: content.aboutIntro.trim(),
          aboutBody: content.aboutBody.trim(),
          address: content.address.trim(),
          phone: content.phone.trim(),
          instagram: content.instagram.trim(),
          footerDescription: content.footerDescription.trim(),
          whyChoose: cleanedWhy,
        },
      }),
      "Updated website content & store details",
    );

    if (!ok) {
      toast.error("Browser storage is full.");
      return;
    }
    toast.success("Website content saved and published.");
  };

  return (
    <form onSubmit={saveContent} className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Store Copy</p>
          <h1 className="mt-1 text-4xl text-primary">Website Content Management</h1>
        </div>
        <button type="submit" className="btn-primary px-6! py-2.5!">
          Save All Content
        </button>
      </div>

      {/* Store Contact Info */}
      <section className="space-y-4 rounded-md border border-border bg-card p-6 shadow-card">
        <h2 className="text-2xl text-primary">Store Contact & Footer</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Phone Number *</span>
            <input
              className="field"
              required
              value={content.phone}
              onChange={(e) => setContent({ ...content, phone: e.target.value })}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Instagram URL</span>
            <input
              type="url"
              className="field"
              value={content.instagram}
              onChange={(e) => setContent({ ...content, instagram: e.target.value })}
            />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1.5 block font-medium">Store Address *</span>
            <textarea
              rows={2}
              className="field"
              required
              value={content.address}
              onChange={(e) => setContent({ ...content, address: e.target.value })}
            />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1.5 block font-medium">Footer Description</span>
            <textarea
              rows={2}
              className="field"
              value={content.footerDescription}
              onChange={(e) => setContent({ ...content, footerDescription: e.target.value })}
            />
          </label>
        </div>
      </section>

      {/* About Us */}
      <section className="space-y-4 rounded-md border border-border bg-card p-6 shadow-card">
        <h2 className="text-2xl text-primary">About Us Page Content</h2>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">About Introduction</span>
          <textarea
            rows={3}
            className="field"
            value={content.aboutIntro}
            onChange={(e) => setContent({ ...content, aboutIntro: e.target.value })}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">About Story Details</span>
          <textarea
            rows={3}
            className="field"
            value={content.aboutBody}
            onChange={(e) => setContent({ ...content, aboutBody: e.target.value })}
          />
        </label>
      </section>

      {/* Why Choose SHAGUN */}
      <section className="space-y-4 rounded-md border border-border bg-card p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl text-primary">Why Choose SHAGUN</h2>
            <p className="text-xs text-muted-foreground">
              Displayed on the Homepage and About Us page.
            </p>
          </div>
          <button type="button" onClick={addWhy} className="btn-outline px-3! py-2! text-xs!">
            <Icon name="plus" className="h-3.5 w-3.5" />
            Add Highlight
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {content.whyChoose.map((item, idx) => (
            <div
              key={item.id}
              className="space-y-3 rounded-sm border border-border bg-secondary/30 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-[0.18em] text-gold">
                  Item {idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeWhy(item.id)}
                  aria-label={`Remove highlight ${item.title}`}
                  className="rounded-sm p-1 text-destructive hover:bg-destructive/10"
                >
                  <Icon name="trash" className="h-4 w-4" />
                </button>
              </div>
              <input
                className="field"
                value={item.title}
                onChange={(e) => updateWhy(item.id, { title: e.target.value })}
                placeholder="Highlight title"
              />
              <textarea
                rows={2}
                className="field"
                value={item.text}
                onChange={(e) => updateWhy(item.id, { text: e.target.value })}
                placeholder="Short description"
              />
            </div>
          ))}
        </div>
      </section>
    </form>
  );
}
