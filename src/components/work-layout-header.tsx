"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { Container } from "@/components/container";
import { WorkCategoryFilter, type FilterValue } from "@/components/work-category-filter";
import { TypedTitle } from "@/components/typed-title";
import { type ShopItem } from "@/lib/products";

const VALID: FilterValue[] = ["All", "Object", "Tableware", "Pot"];

interface WorkLayoutHeaderProps {
  products: ShopItem[];
}

export function WorkLayoutHeader({ products: _products }: WorkLayoutHeaderProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  if (pathname !== "/shop") return null;

  const catParam = searchParams.get("category") ?? "All";
  const active: FilterValue = VALID.includes(catParam as FilterValue)
    ? (catParam as FilterValue)
    : "All";

  const handleChange = (v: FilterValue) => {
    router.push(v === "All" ? "/shop" : `/shop?category=${v}`);
  };

  return (
    <Container>
      <div className="space-y-6 pb-10 pt-10 sm:space-y-8 sm:pb-12 sm:pt-14">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <p className="text-[0.68rem] lowercase tracking-[0.22em] text-[color:var(--faint)]">
              yunjoarchive
            </p>
            <h1 className="text-[2rem] font-semibold tracking-[-0.03em] text-foreground sm:text-[2.6rem]">
              <TypedTitle text="shop" />
            </h1>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[0.7rem] lowercase tracking-[0.2em] text-[color:var(--faint)]">
            category
          </p>
          <WorkCategoryFilter active={active} onChange={handleChange} />
        </div>
      </div>
    </Container>
  );
}
