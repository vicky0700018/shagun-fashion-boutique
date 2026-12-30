import { createFileRoute } from "@tanstack/react-router";

import { CatalogPage } from "@/components/site/CatalogPage";
import { SiteLayout } from "@/components/site/SiteLayout";
import { publicProducts } from "@/store/catalog";
import { mergeCatalogSearch, validateCatalogSearch, type CatalogPatch } from "@/store/catalogSearch";
import { pageMeta } from "@/store/meta";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/western-wear")({
  validateSearch: validateCatalogSearch,
  head: () => ({
    meta: pageMeta(
      "Western Wear – Dresses, Tops & Co-ord Sets | SHAGUN",
      "Western dresses, stylish tops, co-ord sets, indo-western and party wear available now at SHAGUN, Ichalkaranji.",
    ),
  }),
  component: WesternWearPage,
});

function WesternWearPage() {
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
  const groupIds = new Set(data.categories.filter((c) => c.group === "western").map((c) => c.id));
  const products = publicProducts(data).filter((p) => groupIds.has(p.categoryId));

  return (
    <SiteLayout>
      <CatalogPage
        banner="/images/banner-western-wear.jpg"
        eyebrow="Contemporary Style"
        title="Western Wear"
        intro="Dresses, tops, co-ord sets and fusion looks for the woman who loves fresh, modern fashion."
        headingEyebrow="Western Collection"
        heading="Modern Looks, Effortless Style"
        headingText="Filter by variety, colour or size to find western and indo-western styles that are available in store today."
        highlights={["Western Dresses", "Stylish Tops", "Casual Wear", "Co-ord Sets", "Contemporary Outfits", "Indo-Western Fashion", "Party Wear"]}
        products={products}
        search={search}
        onSearch={onSearch}
      />
    </SiteLayout>
  );
}
