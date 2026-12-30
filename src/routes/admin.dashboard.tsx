import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

import { newArrivals } from "@/store/catalog";
import { pageMeta } from "@/store/meta";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({
    meta: [
      ...pageMeta("Admin Dashboard – SHAGUN", "Manage the SHAGUN demo store."),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminDashboardPage,
});

function AdminDashboardPage() {
  const { data, hydrated, loggedIn, logout } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (hydrated && !loggedIn) void navigate({ to: "/admin/login", replace: true });
  }, [hydrated, loggedIn, navigate]);

  if (!hydrated || !loggedIn) {
    return <p className="p-10 text-center text-muted-foreground">Loading…</p>;
  }

  const count = (status: string) => data.products.filter((p) => p.status === status).length;
  const stats = [
    { label: "Total Products", value: data.products.length },
    { label: "Available Products", value: count("available") },
    { label: "Out of Stock Products", value: count("out-of-stock") },
    { label: "Hidden Products", value: count("hidden") },
    { label: "Total Categories", value: data.categories.length },
    { label: "New Arrivals", value: newArrivals(data).length },
  ];

  return (
    <div className="min-h-screen bg-secondary/50">
      <header className="bg-sidebar text-sidebar-foreground">
        <div className="container-site flex items-center justify-between py-4">
          <p className="font-serif text-2xl tracking-[0.2em]">SHAGUN Admin</p>
          <div className="flex items-center gap-4 text-sm">
            <Link to="/" className="hover:text-sidebar-primary">
              View website
            </Link>
            <button
              type="button"
              className="btn-gold px-4! py-2!"
              onClick={() => {
                logout();
                void navigate({ to: "/admin/login" });
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="container-site py-10">
        <h1 className="text-4xl text-primary">Dashboard Overview</h1>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-md border border-border bg-card p-6 shadow-card">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
              <p className="mt-2 font-serif text-5xl text-primary">{stat.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 rounded-md border border-dashed border-border bg-card p-6 text-muted-foreground">
          Product, stock, category, collection, banner and content management screens are still to
          be added here.
        </p>
      </main>
    </div>
  );
}
