import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState, type ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { AdminTab } from "@/components/admin/adminTypes";
import { BannersTab } from "@/components/admin/BannersTab";
import { OrdersTab } from "@/components/admin/OrdersTab";
import { OverviewTab } from "@/components/admin/OverviewTab";
import { ProductsTab } from "@/components/admin/ProductsTab";
import { StockTab } from "@/components/admin/StockTab";
import { StoreProvider, useStore } from "@/store/store";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, className }: { children: ReactNode; to?: string; className?: string }) => (
    <a href={to ?? "#"} className={className}>
      {children}
    </a>
  ),
}));

function AdminHarness() {
  const { data, update, login, loggedIn } = useStore();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [addSignal, setAddSignal] = useState(0);

  return (
    <div>
      <button type="button" onClick={() => login("admin", "Shagun@12")}>
        Do Login
      </button>
      <button type="button" onClick={() => setTab("orders")}>
        Tab Orders
      </button>
      <button type="button" onClick={() => setTab("products")}>
        Tab Products
      </button>
      <button type="button" onClick={() => setTab("stock")}>
        Tab Stock
      </button>
      <button type="button" onClick={() => setTab("banners")}>
        Tab Banners
      </button>
      <span data-testid="logged-in">{String(loggedIn)}</span>
      <span data-testid="product-count">{data.products.length}</span>
      <span data-testid="hero-heading">{data.hero.heading}</span>

      {tab === "overview" && (
        <OverviewTab
          data={data}
          onNavigate={setTab}
          onAddProduct={() => {
            setTab("products");
            setAddSignal((n) => n + 1);
          }}
        />
      )}
      {tab === "orders" && <OrdersTab data={data} update={update} />}
      {tab === "products" && <ProductsTab data={data} update={update} openAddSignal={addSignal} />}
      {tab === "stock" && <StockTab data={data} update={update} />}
      {tab === "banners" && <BannersTab data={data} update={update} />}
    </div>
  );
}

describe("Admin Dashboard modules", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it(
    "logs in, adds/deletes a product, updates stock & hero, and persists to localStorage",
    { timeout: 15000 },
    async () => {
      render(
        <StoreProvider>
          <AdminHarness />
        </StoreProvider>,
      );

      fireEvent.click(screen.getByText("Do Login"));
      expect(screen.getByTestId("logged-in")).toHaveTextContent("true");
      expect(screen.getByTestId("product-count")).toHaveTextContent("20");

      // Switch to Products via Overview Quick Action
      fireEvent.click(screen.getByRole("button", { name: /^Add Product$/i }));
      const nameInput = await screen.findByPlaceholderText(/Embroidered Festive Kurti/i);
      fireEvent.change(nameInput, { target: { value: "Royal Velvet Kurti" } });
      fireEvent.click(screen.getByRole("button", { name: /create product/i }));

      await waitFor(() => {
        expect(screen.getByTestId("product-count")).toHaveTextContent("21");
      });
      expect(window.localStorage.getItem("shagun-store-v1")).toContain("Royal Velvet Kurti");

      // Delete the added product with confirmation dialog
      fireEvent.click(screen.getAllByRole("button", { name: /delete royal velvet kurti/i })[0]!);
      fireEvent.click(screen.getByRole("button", { name: /^delete$/i }));

      await waitFor(() => {
        expect(screen.getByTestId("product-count")).toHaveTextContent("20");
      });

      // Switch to Stock tab and toggle status
      fireEvent.click(screen.getByText("Tab Stock"));
      const group = screen.getByRole("group", {
        name: /Stock status for Designer Printed Kurti/i,
      });
      const outBtn = group.querySelectorAll("button")[1]!;
      fireEvent.click(outBtn);
      expect(window.localStorage.getItem("shagun-store-v1")).toContain('"status":"out-of-stock"');

      // Switch to Banners tab and update hero heading
      fireEvent.click(screen.getByText("Tab Banners"));
      const headingInput = screen.getByLabelText(/Banner Heading/i);
      fireEvent.change(headingInput, { target: { value: "Festive Elegance at SHAGUN" } });
      fireEvent.click(screen.getByRole("button", { name: /save hero banner/i }));

      await waitFor(() => {
        expect(screen.getByTestId("hero-heading")).toHaveTextContent("Festive Elegance at SHAGUN");
      });

      // Switch to Orders & Enquiries tab and add a record
      fireEvent.click(screen.getByText("Tab Orders"));
      fireEvent.click(screen.getByRole("button", { name: /Add Order \/ Enquiry/i }));
      fireEvent.change(screen.getByLabelText(/Customer Name/i), {
        target: { value: "Rutuja Mane" },
      });
      fireEvent.change(screen.getByLabelText(/Phone Number/i), {
        target: { value: "+91 98232 99887" },
      });
      fireEvent.click(screen.getByRole("button", { name: /Save Record/i }));
      expect(window.localStorage.getItem("shagun-store-v1")).toContain("Rutuja Mane");
    },
  );
});
