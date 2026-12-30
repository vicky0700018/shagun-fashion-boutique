import { createFileRoute } from "@tanstack/react-router";

import { CatalogPage } from "@/components/site/CatalogPage";
import { SiteLayout } from "@/components/site/SiteLayout";
import { newArrivals } from "@/store/catalog";
import { mergeCatalogSearch, validateCatalogSearch, type CatalogPatch } from "@/store/catalogSearch";
import { pageMeta } from "@/store/meta";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/new-arrivals")({
  validateSearch: validateCatalogSearch,
  head: () => ({
    meta: pageMeta(
      "New Arrivals – SHAGUN Women's Fashion, Ichalkaranji",
      "See the newest kurtis, suits, co-ord sets and dress materials now available at SHAGUN.",
    ),
  }),
  component: NewArrivalsPage,
});

function NewArrivalsPage() {
  const { data } = useStore();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const onSearch = (patch: CatalogPatch) =>
    void navigate({
      to: ".",
      search: (prev) => mergeCatalogSearch(prev, patch),
      replace: true,
      resetScroll: false,
    });
  const products = newArrivals(data);

  return (
    <SiteLayout>
      <CatalogPage
        banner="/images/banner-new-arrivals.jpg"
        eyebrow="Just In"
        title="New Arrivals"
        intro="Be the first to see the latest styles to reach SHAGUN, fresh on our shelves and ready for you."
        headingEyebrow="Latest Stock"
        heading="Newly Arrived, Available Now"
        headingText="Every style below has recently arrived and is currently available in store. Search or filter to find your favourite, then message us to enquire."
        highlights={["Fresh Styles", "Available In Store", "New Colours", "Latest Varieties"]}
        products={products}
        search={search}
        onSearch={onSearch}
      />
    </SiteLayout>
  );
}
