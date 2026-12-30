import { createFileRoute } from "@tanstack/react-router";

import { CatalogPage } from "@/components/site/CatalogPage";
import { SiteLayout } from "@/components/site/SiteLayout";
import { publicProducts } from "@/store/catalog";
import { mergeCatalogSearch, validateCatalogSearch, type CatalogPatch } from "@/store/catalogSearch";
import { pageMeta } from "@/store/meta";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/dress-materials")({
  validateSearch: validateCatalogSearch,
  head: () => ({
    meta: pageMeta(
      "Dress Materials – Unstitched Suits & Fabrics | SHAGUN",
      "Unstitched dress materials, printed fabrics, designer and premium suit materials available now at SHAGUN, Ichalkaranji.",
    ),
  }),
  component: DressMaterialsPage,
});

function DressMaterialsPage() {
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
  const groupIds = new Set(data.categories.filter((c) => c.group === "materials").map((c) => c.id));
  const products = publicProducts(data).filter((p) => groupIds.has(p.categoryId));

  return (
    <SiteLayout>
      <CatalogPage
        banner="/images/banner-dress-materials.jpg"
        eyebrow="Fabric Studio"
        title="Dress Materials"
        intro="Unstitched suits and fabrics in beautiful prints, weaves and embroidery, ready to be tailored just for you."
        headingEyebrow="Fabric Varieties"
        heading="Choose Your Fabric, Create Your Fit"
        headingText="Each set below lists what is included, the fabric and the colours available, so you can plan your perfect outfit."
        highlights={["Unstitched Dress Materials", "Printed Fabrics", "Designer Dress Materials", "Traditional Fabric Varieties", "Premium Suit Materials"]}
        products={products}
        search={search}
        onSearch={onSearch}
      />
    </SiteLayout>
  );
}
