import type { Metadata } from "next";
import { Container } from "@/components/container";
import { WorkGrid } from "@/components/work-grid";
import { getCatalog } from "@/lib/catalog";
import { isListedProduct } from "@/lib/products";
import { type FilterValue } from "@/components/work-category-filter";

export const metadata: Metadata = {
  title: "shop",
};

const VALID_CATEGORIES: FilterValue[] = ["All", "Object", "Tableware", "Pot"];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const raw = params.category ?? "";
  const activeCategory: FilterValue = (VALID_CATEGORIES as string[]).includes(raw)
    ? (raw as FilterValue)
    : "All";

  const allItems = (await getCatalog()).filter(isListedProduct);
  const items =
    activeCategory === "All"
      ? allItems
      : allItems.filter((i) => i.category === activeCategory);

  return (
    <Container>
      <div className="pb-20 sm:pb-28">
        <WorkGrid items={items} />
      </div>
    </Container>
  );
}
