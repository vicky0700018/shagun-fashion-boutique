import { createFileRoute } from "@tanstack/react-router";

import { CatalogPage } from "@/components/site/CatalogPage";
import { SiteLayout } from "@/components/site/SiteLayout";
import { publicProducts } from "@/store/catalog";
import { mergeCatalogSearch, validateCatalogSearch, type CatalogPatch } from "@/store/catalogSearch";
import { pageMeta } from "@/store/meta";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/ethnic-wear")({
  validateSearch: validateCatalogSearch,
  head: () => ({
    meta: pageMeta(
      "Ethnic Wear – Suits, Anarkalis & Kurtis | SHAGUN",
      "Traditional suits, anarkali suits, ethnic sets, festive outfits and designer kurtis available now at SHAGUN, Ichalkaranji.",
    ),
  }),
  component: EthnicWearPage,
});

function EthnicWearPage() {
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
  const groupIds = new Set(data.categories.filter((c) => c.group === "ethnic").map((c) => c.id));
  const products = publicProducts(data).filter((p) => groupIds.has(p.categoryId));

  return (
    <SiteLayout>
      <CatalogPage
        banner="/images/banner-ethnic-wear.jpg"
        eyebrow="Timeless Tradition"
        title="Ethnic Wear"
        intro="Graceful suits, anarkalis, kurtis and festive sets that celebrate tradition with a modern touch."
        headingEyebrow="Ethnic Collection"
        heading="Elegance Rooted in Tradition"
        headingText="From everyday kurtis to rich festive and bridal outfits, explore the ethnic styles currently available in store."
        highlights={["Traditional Suits", "Anarkali Suits", "Ethnic Sets", "Traditional Outfits", "Festive Ethnic Collections", "Designer Kurtis"]}
        products={products}
        search={search}
        onSearch={onSearch}
      />
    </SiteLayout>
  );
}
