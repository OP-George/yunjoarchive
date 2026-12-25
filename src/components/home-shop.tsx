"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type ShopItem } from "@/lib/products";
import { formatPrice } from "@/lib/price";

const FILTERS = ["all", "object", "tableware", "pot"] as const;
type Filter = (typeof FILTERS)[number];

const MOBILE_PAGE_SIZE = 8;
const DESKTOP_PAGE_SIZE = 16;

export function HomeShop({ items }: { items: ShopItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DESKTOP_PAGE_SIZE);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const update = () => {
      setPageSize(media.matches ? DESKTOP_PAGE_SIZE : MOBILE_PAGE_SIZE);
      setPage(1);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => item.category.toLowerCase() === filter);
  }, [filter, items]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pageCount);
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize);

  const changeFilter = (next: Filter) => {
    setFilter(next);
    setPage(1);
  };

  return (
    <section className="px-5 pb-16 pt-2 sm:px-8 sm:pb-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => changeFilter(name)}
              className={`text-[0.78rem] lowercase tracking-[0.04em] transition-opacity ${
                filter === name
                  ? "text-foreground"
                  : "text-[color:var(--faint)] hover:text-foreground"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6 md:gap-y-12">
          {visible.map((item) => (
            <Link
              key={item.id}
              href={`/shop/${encodeURIComponent(item.detailSlug)}`}
              className="group block"
            >
              <div className="relative aspect-square overflow-hidden bg-neutral-50">
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <p className="mt-3 text-center text-[0.78rem] text-foreground">
                {item.title}
              </p>
              {formatPrice(item.price) && (
                <p className="mt-1 text-center text-[0.72rem] text-[color:var(--muted)]">
                  {formatPrice(item.price)}
                </p>
              )}
              {item.soldOut && (
                <p className="mt-0.5 text-center text-[0.68rem] lowercase tracking-wide text-[color:var(--faint)]">
                  sold out
                </p>
              )}
            </Link>
          ))}
        </div>

        {pageCount > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2.5 text-[0.75rem] text-[color:var(--muted)]">
            {current > 1 && (
              <button
                type="button"
                onClick={() => setPage(current - 1)}
                className="hover:text-foreground"
                aria-label="이전 페이지"
              >
                {"<"}
              </button>
            )}
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={n === current ? "text-[color:var(--accent)]" : "hover:text-foreground"}
              >
                {n}
              </button>
            ))}
            {current < pageCount && (
              <button
                type="button"
                onClick={() => setPage(current + 1)}
                className="hover:text-foreground"
                aria-label="다음 페이지"
              >
                {">"}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
