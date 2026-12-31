import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { AdminLayout } from "@/components/admin/AdminLayout";
import type { AdminTab } from "@/components/admin/adminTypes";
import { BannersTab } from "@/components/admin/BannersTab";
import { CategoriesTab } from "@/components/admin/CategoriesTab";
import { CollectionsTab } from "@/components/admin/CollectionsTab";
import { ContentTab } from "@/components/admin/ContentTab";
import { OrdersTab } from "@/components/admin/OrdersTab";
import { OverviewTab } from "@/components/admin/OverviewTab";
import { ProductsTab } from "@/components/admin/ProductsTab";
import { SettingsTab } from "@/components/admin/SettingsTab";
import { StockTab } from "@/components/admin/StockTab";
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
  const { data, hydrated, loggedIn, logout, update, resetDemo } = useStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [openAddSignal, setOpenAddSignal] = useState(0);

  useEffect(() => {
    if (hydrated && !loggedIn) void navigate({ to: "/admin/login", replace: true });
  }, [hydrated, loggedIn, navigate]);

  if (!hydrated || !loggedIn) {
    return <p className="p-10 text-center text-muted-foreground">Loading…</p>;
  }

  const handleLogout = () => {
    logout();
    void navigate({ to: "/admin/login" });
  };

  const handleQuickAddProduct = () => {
    setActiveTab("products");
    setOpenAddSignal((n) => n + 1);
  };

  const newOrderCount = data.enquiries.filter((e) => e.status === "new").length;

  return (
    <AdminLayout
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      newOrderCount={newOrderCount}
      adminName={data.admin.name || data.admin.username}
      onLogout={handleLogout}
    >
      {activeTab === "overview" && (
        <OverviewTab data={data} onNavigate={setActiveTab} onAddProduct={handleQuickAddProduct} />
      )}
      {activeTab === "orders" && <OrdersTab data={data} update={update} />}
      {activeTab === "products" && (
        <ProductsTab data={data} update={update} openAddSignal={openAddSignal} />
      )}
      {activeTab === "stock" && <StockTab data={data} update={update} />}
      {activeTab === "categories" && <CategoriesTab data={data} update={update} />}
      {activeTab === "collections" && <CollectionsTab data={data} update={update} />}
      {activeTab === "banners" && <BannersTab data={data} update={update} />}
      {activeTab === "content" && <ContentTab data={data} update={update} />}
      {activeTab === "settings" && (
        <SettingsTab data={data} update={update} resetDemo={resetDemo} onLogout={handleLogout} />
      )}
    </AdminLayout>
  );
}
