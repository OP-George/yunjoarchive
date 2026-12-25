"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart-provider";
import { type ShopItem } from "@/lib/products";
import { formatPrice } from "@/lib/price";
import { site } from "@/lib/site";

export function ProductPurchase({ product }: { product: ShopItem }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const total = useMemo(
    () => (product.price ?? 0) * quantity,
    [product.price, quantity]
  );

  if (product.price == null) return null;

  const cartItem = {
    id: product.id,
    title: product.title,
    detailSlug: product.detailSlug,
    imageSrc: product.imageSrc,
    price: product.price,
  };

  const changeQuantity = (next: number) => {
    setQuantity(Math.max(1, next));
    setAdded(false);
  };

  return (
    <div className="mt-8 w-full max-w-[17.5rem] text-center">
      <p className="text-[0.72rem] tracking-[0.08em] text-[color:var(--faint)]">
        수량
      </p>
      <div className="mt-2 inline-flex items-center border border-[color:var(--border)]">
        <button
          type="button"
          onClick={() => changeQuantity(quantity - 1)}
          className="h-8 w-8 text-[0.9rem] text-[color:var(--muted)] transition-opacity hover:opacity-60"
          aria-label="수량 줄이기"
        >
          −
        </button>
        <span className="min-w-8 text-[0.78rem] text-foreground">{quantity}</span>
        <button
          type="button"
          onClick={() => changeQuantity(quantity + 1)}
          className="h-8 w-8 text-[0.9rem] text-[color:var(--muted)] transition-opacity hover:opacity-60"
          aria-label="수량 늘리기"
        >
          +
        </button>
      </div>

      <div className="mt-5 space-y-2 border-t border-[color:var(--border)] pt-4 text-[0.75rem] text-[color:var(--muted)]">
        <div className="flex items-center justify-between">
          <span>주문 수량</span>
          <span>{quantity}개</span>
        </div>
        <div className="flex items-center justify-between">
          <span>총 상품 금액</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      {product.soldOut ? (
        <p className="mt-5 text-[0.78rem] text-[color:var(--muted)]">
          품절된 상품입니다.
        </p>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              addItem(cartItem, quantity);
              router.push("/checkout");
            }}
            className="bg-foreground px-3 py-2.5 text-[0.75rem] tracking-[0.04em] text-white transition-opacity hover:opacity-70"
          >
            구매
          </button>
          <button
            type="button"
            onClick={() => {
              addItem(cartItem, quantity);
              setAdded(true);
            }}
            className="border border-[color:var(--border)] px-3 py-2.5 text-[0.75rem] tracking-[0.04em] text-foreground transition-opacity hover:opacity-60"
          >
            {added ? "담았습니다" : "장바구니"}
          </button>
        </div>
      )}

      <p className="mt-4 text-[0.68rem] leading-[1.8] text-[color:var(--faint)]">
        {site.shipping.dispatch}
      </p>
    </div>
  );
}
