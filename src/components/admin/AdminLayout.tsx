import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

import { Icon, type IconName } from "@/components/site/Icon";

import type { AdminTab } from "./adminTypes";

const NAV_ITEMS: { id: AdminTab; label: string; icon: IconName }[] = [
  { id: "overview", label: "Dashboard Overview", icon: "dashboard" },
  { id: "orders", label: "Orders & Enquiries", icon: "clipboard" },
  { id: "products", label: "Products", icon: "box" },
  { id: "stock", label: "Stock Visibility", icon: "eye" },
  { id: "categories", label: "Categories", icon: "tag" },
  { id: "collections", label: "Collections", icon: "layers" },
  { id: "banners", label: "Banners & Hero", icon: "image" },
  { id: "content", label: "Website Content", icon: "file" },
  { id: "settings", label: "Admin Settings", icon: "settings" },
];

interface AdminLayoutProps {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  newOrderCount?: number;
  adminName: string;
  onLogout: () => void;
  children: ReactNode;
}

export function AdminLayout({
  activeTab,
  onSelectTab,
  newOrderCount = 0,
  adminName,
  onLogout,
  children,
}: AdminLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const select = (tab: AdminTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="border-b border-sidebar-border px-5 py-4">
        <p className="font-serif text-2xl font-semibold tracking-[0.22em] text-sidebar-foreground">
          SHAGUN
        </p>
        <p className="mt-0.5 text-[0.6rem] uppercase tracking-[0.28em] text-sidebar-primary">
          Store Admin Panel
        </p>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3">
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => select(item.id)}
              aria-current={active ? "page" : undefined}
              className={`flex w-full items-center justify-between gap-2 rounded-sm px-3 py-2 text-left text-sm transition-colors ${
                active
                  ? "bg-sidebar-accent font-medium text-sidebar-primary"
                  : "text-sidebar-foreground/85 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon name={item.icon} className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {item.id === "orders" && newOrderCount > 0 && (
                <span className="rounded-full bg-sidebar-primary px-2 py-0.5 text-[0.65rem] font-semibold text-sidebar-primary-foreground">
                  {newOrderCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-sidebar-border p-3.5">
        <div className="rounded-sm bg-sidebar-accent/60 px-3 py-2 text-xs">
          <p className="text-sidebar-foreground/70">Signed in as</p>
          <p className="mt-0.5 truncate font-medium text-sidebar-foreground">{adminName}</p>
        </div>
        <Link
          to="/"
          className="flex w-full items-center justify-center gap-2 rounded-sm border border-sidebar-border px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-sidebar-foreground hover:border-sidebar-primary hover:text-sidebar-primary"
        >
          <Icon name="external" className="h-3.5 w-3.5" />
          View Website
        </Link>
        <button type="button" onClick={onLogout} className="btn-gold w-full px-3! py-1.5! text-xs!">
          <Icon name="logout" className="h-3.5 w-3.5" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-secondary/40">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 bg-sidebar text-sidebar-foreground lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-primary-deep/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] bg-sidebar text-sidebar-foreground shadow-soft">
            <button
              type="button"
              aria-label="Close admin menu"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 rounded-sm p-2 text-sidebar-foreground/80 hover:text-sidebar-foreground"
            >
              <Icon name="close" />
            </button>
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/95 px-4 py-3 backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open admin menu"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-primary lg:hidden"
            >
              <Icon name="menu" />
            </button>
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.25em] text-gold">SHAGUN Admin</p>
              <p className="font-serif text-xl text-primary">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label ?? "Dashboard"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              className="btn-outline hidden px-3! py-1.5! text-[0.68rem]! sm:inline-flex"
            >
              <Icon name="external" className="h-3.5 w-3.5" />
              Public Site
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="btn-primary px-3! py-1.5! text-[0.68rem]! lg:hidden"
            >
              Logout
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
