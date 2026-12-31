import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Icon } from "@/components/site/Icon";
import { telHref, whatsappUrl } from "@/store/catalog";
import { newId } from "@/store/store";
import type { EnquiryChannel, EnquiryStatus, StoreData, StoreEnquiry } from "@/store/types";

import { ENQUIRY_CHANNEL_LABEL, ENQUIRY_STATUS_META, formatTimeAgo } from "./adminTypes";
import { ConfirmDialog } from "./ConfirmDialog";

interface OrdersTabProps {
  data: StoreData;
  update: (change: (d: StoreData) => StoreData, log?: string) => boolean;
}

const STATUSES: EnquiryStatus[] = ["new", "contacted", "confirmed", "completed", "cancelled"];
const CHANNELS: EnquiryChannel[] = ["whatsapp", "walk-in", "call", "website"];

interface OrderFormState {
  customerName: string;
  phone: string;
  productId: string;
  productName: string;
  preferredColour: string;
  preferredSize: string;
  channel: EnquiryChannel;
  status: EnquiryStatus;
  notes: string;
}

function toFormState(enquiry: StoreEnquiry | null, firstProductName: string): OrderFormState {
  if (!enquiry) {
    return {
      customerName: "",
      phone: "",
      productId: "",
      productName: firstProductName,
      preferredColour: "",
      preferredSize: "",
      channel: "whatsapp",
      status: "new",
      notes: "",
    };
  }
  return {
    customerName: enquiry.customerName,
    phone: enquiry.phone,
    productId: enquiry.productId ?? "",
    productName: enquiry.productName,
    preferredColour: enquiry.preferredColour ?? "",
    preferredSize: enquiry.preferredSize ?? "",
    channel: enquiry.channel,
    status: enquiry.status,
    notes: enquiry.notes,
  };
}

export function OrdersTab({ data, update }: OrdersTabProps) {
  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<StoreEnquiry | "new" | null>(null);
  const [deleting, setDeleting] = useState<StoreEnquiry | null>(null);
  const [form, setForm] = useState<OrderFormState>(() =>
    toFormState(null, data.products[0]?.name ?? ""),
  );

  const counts = {
    all: data.enquiries.length,
    new: data.enquiries.filter((e) => e.status === "new").length,
    contacted: data.enquiries.filter((e) => e.status === "contacted").length,
    confirmed: data.enquiries.filter((e) => e.status === "confirmed").length,
    completed: data.enquiries.filter((e) => e.status === "completed").length,
    cancelled: data.enquiries.filter((e) => e.status === "cancelled").length,
  };

  const filtered = data.enquiries
    .filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      const q = query.trim().toLowerCase();
      if (q) {
        const hay = [
          item.customerName,
          item.phone,
          item.productName,
          item.preferredColour ?? "",
          item.preferredSize ?? "",
          item.notes,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  const openNew = () => {
    setForm(toFormState(null, data.products[0]?.name ?? ""));
    setEditing("new");
  };

  const openEdit = (item: StoreEnquiry) => {
    setForm(toFormState(item, data.products[0]?.name ?? ""));
    setEditing(item);
  };

  const updateStatus = (item: StoreEnquiry, status: EnquiryStatus) => {
    if (item.status === status) return;
    const ok = update(
      (prev) => ({
        ...prev,
        enquiries: prev.enquiries.map((e) => (e.id === item.id ? { ...e, status } : e)),
      }),
      `Updated order/enquiry for "${item.customerName}" to ${ENQUIRY_STATUS_META[status].label}`,
    );
    if (ok) toast.success(`${item.customerName} → ${ENQUIRY_STATUS_META[status].label}`);
  };

  const saveEnquiry = (e: FormEvent) => {
    e.preventDefault();
    const customerName = form.customerName.trim();
    const phone = form.phone.trim();
    const productName = form.productName.trim();
    if (!customerName || !phone || !productName) {
      toast.error("Customer name, phone number, and product/variety are required.");
      return;
    }

    const colour = form.preferredColour.trim();
    const size = form.preferredSize.trim();
    const productId = form.productId.trim();

    const record: StoreEnquiry = {
      id: editing === "new" || !editing ? newId("e") : editing.id,
      customerName,
      phone,
      productName,
      channel: form.channel,
      status: form.status,
      notes: form.notes.trim(),
      createdAt: editing === "new" || !editing ? Date.now() : editing.createdAt,
      ...(productId ? { productId } : {}),
      ...(colour ? { preferredColour: colour } : {}),
      ...(size ? { preferredSize: size } : {}),
    };

    const ok = update(
      (prev) => ({
        ...prev,
        enquiries:
          editing === "new"
            ? [record, ...prev.enquiries]
            : prev.enquiries.map((x) => (x.id === record.id ? record : x)),
      }),
      editing === "new"
        ? `Added order/enquiry from "${customerName}"`
        : `Updated order/enquiry for "${customerName}"`,
    );

    if (!ok) {
      toast.error("Browser storage is full.");
      return;
    }
    toast.success(editing === "new" ? "Order / enquiry added." : "Order / enquiry updated.");
    setEditing(null);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    const target = deleting;
    const ok = update(
      (prev) => ({
        ...prev,
        enquiries: prev.enquiries.filter((e) => e.id !== target.id),
      }),
      `Deleted order/enquiry for "${target.customerName}"`,
    );
    if (ok) toast.success("Record deleted.");
    setDeleting(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Customer Requests</p>
          <h1 className="mt-1 text-4xl text-primary">Orders &amp; Enquiries</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Track in-store orders, WhatsApp enquiries, phone callbacks, and website enquiry
            requests.
          </p>
        </div>
        <button type="button" onClick={openNew} className="btn-primary px-4! py-2.5!">
          <Icon name="plus" className="h-4 w-4" />
          Add Order / Enquiry
        </button>
      </div>

      {/* Filter pills & search */}
      <div className="flex flex-col gap-3 rounded-md border border-border bg-card p-4 shadow-card lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: `All (${counts.all})` },
              ...STATUSES.map((s) => ({
                id: s,
                label: `${ENQUIRY_STATUS_META[s].label} (${counts[s]})`,
              })),
            ] as const
          ).map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setStatusFilter(pill.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                statusFilter === pill.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground/80 hover:border-primary"
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        <label className="relative w-full lg:w-72">
          <span className="sr-only">Search orders and enquiries</span>
          <Icon
            name="search"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            className="field pl-9!"
            placeholder="Search customer, phone, product..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="rounded-md border border-border bg-card p-4 shadow-card"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-medium text-foreground">{item.customerName}</p>
                <a href={telHref(item.phone)} className="text-xs text-primary hover:underline">
                  {item.phone}
                </a>
              </div>
              <span className="rounded-full border border-border bg-secondary/50 px-2.5 py-0.5 text-[0.65rem] uppercase tracking-wider text-primary">
                {ENQUIRY_CHANNEL_LABEL[item.channel]}
              </span>
            </div>

            <p className="mt-3 text-sm font-medium text-primary">{item.productName}</p>
            {(item.preferredColour || item.preferredSize) && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {[item.preferredColour, item.preferredSize].filter(Boolean).join(" · ")}
              </p>
            )}
            {item.notes && (
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.notes}</p>
            )}

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
              <select
                aria-label={`Status for ${item.customerName}`}
                value={item.status}
                onChange={(e) => updateStatus(item, e.target.value as EnquiryStatus)}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${ENQUIRY_STATUS_META[item.status].badgeClass}`}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {ENQUIRY_STATUS_META[s].label}
                  </option>
                ))}
              </select>
              <div className="flex gap-1.5">
                <a
                  href={whatsappUrl(item.phone, item.productName)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`WhatsApp ${item.customerName}`}
                  className="rounded-sm border border-border p-2 text-success hover:border-success"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  aria-label={`Edit ${item.customerName}`}
                  className="rounded-sm border border-border p-2 text-foreground/80 hover:border-primary hover:text-primary"
                >
                  <Icon name="pencil" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleting(item)}
                  aria-label={`Delete ${item.customerName}`}
                  className="rounded-sm border border-border p-2 text-destructive hover:border-destructive hover:bg-destructive/10"
                >
                  <Icon name="trash" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
        {filtered.length === 0 && (
          <p className="rounded-md border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            No orders or enquiries match right now.
          </p>
        )}
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-md border border-border bg-card shadow-card md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-border bg-secondary/60 text-xs uppercase tracking-[0.16em] text-primary">
              <tr>
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Product &amp; Preferences</th>
                <th className="px-4 py-3.5">Channel</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Updated</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-secondary/25">
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-foreground">{item.customerName}</p>
                    <a href={telHref(item.phone)} className="text-xs text-primary hover:underline">
                      {item.phone}
                    </a>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-foreground">{item.productName}</p>
                    {(item.preferredColour || item.preferredSize) && (
                      <p className="text-xs text-muted-foreground">
                        {[item.preferredColour, item.preferredSize].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    {item.notes && (
                      <p className="mt-0.5 max-w-xs truncate text-xs text-muted-foreground">
                        {item.notes}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-full border border-border bg-secondary/40 px-2.5 py-0.5 text-xs text-primary">
                      {ENQUIRY_CHANNEL_LABEL[item.channel]}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <select
                      aria-label={`Change status for ${item.customerName}`}
                      value={item.status}
                      onChange={(e) => updateStatus(item, e.target.value as EnquiryStatus)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${ENQUIRY_STATUS_META[item.status].badgeClass}`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {ENQUIRY_STATUS_META[s].label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-muted-foreground">
                    {formatTimeAgo(item.createdAt)}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex justify-end gap-1.5">
                      <a
                        href={whatsappUrl(item.phone, item.productName)}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`WhatsApp ${item.customerName}`}
                        title="Reply on WhatsApp"
                        className="rounded-sm border border-border p-2 text-success hover:border-success"
                      >
                        <Icon name="whatsapp" className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        aria-label={`Edit ${item.customerName}`}
                        title="Edit record"
                        className="rounded-sm border border-border p-2 text-foreground/80 hover:border-primary hover:text-primary"
                      >
                        <Icon name="pencil" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleting(item)}
                        aria-label={`Delete ${item.customerName}`}
                        title="Delete record"
                        className="rounded-sm border border-border p-2 text-destructive hover:border-destructive hover:bg-destructive/10"
                      >
                        <Icon name="trash" className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                    No orders or enquiries match your search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-deep/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={editing === "new" ? "Add Order or Enquiry" : `Edit ${editing.customerName}`}
        >
          <form
            onSubmit={saveEnquiry}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-md border border-border bg-card p-6 shadow-soft"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="text-3xl text-primary">
                {editing === "new" ? "Add Order / Enquiry" : `Edit: ${editing.customerName}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close form"
                className="rounded-sm border border-border p-2 text-muted-foreground hover:text-primary"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Customer Name *</span>
                  <input
                    className="field"
                    required
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Phone Number *</span>
                  <input
                    className="field"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98..."
                  />
                </label>
              </div>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Select Catalog Product (Optional)</span>
                <select
                  className="field"
                  value={form.productId}
                  onChange={(e) => {
                    const pid = e.target.value;
                    const found = data.products.find((p) => p.id === pid);
                    setForm({
                      ...form,
                      productId: pid,
                      productName: found ? found.name : form.productName,
                    });
                  }}
                >
                  <option value="">Custom / General Enquiry</option>
                  {data.products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Product / Style Name *</span>
                <input
                  className="field"
                  required
                  value={form.productName}
                  onChange={(e) => setForm({ ...form, productName: e.target.value })}
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Preferred Colour</span>
                  <input
                    className="field"
                    value={form.preferredColour}
                    onChange={(e) => setForm({ ...form, preferredColour: e.target.value })}
                    placeholder="e.g., Maroon"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Preferred Size</span>
                  <input
                    className="field"
                    value={form.preferredSize}
                    onChange={(e) => setForm({ ...form, preferredSize: e.target.value })}
                    placeholder="e.g., L, Unstitched"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Channel</span>
                  <select
                    className="field"
                    value={form.channel}
                    onChange={(e) =>
                      setForm({ ...form, channel: e.target.value as EnquiryChannel })
                    }
                  >
                    {CHANNELS.map((c) => (
                      <option key={c} value={c}>
                        {ENQUIRY_CHANNEL_LABEL[c]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Status</span>
                  <select
                    className="field"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value as EnquiryStatus })}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {ENQUIRY_STATUS_META[s].label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Notes / Requirements</span>
                <textarea
                  rows={3}
                  className="field"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Trial date, fitting notes, pickup details..."
                />
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="btn-outline px-4! py-2!"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary px-5! py-2!">
                Save Record
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete Order / Enquiry"
        description={`Delete record for "${deleting?.customerName ?? ""}"?`}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
