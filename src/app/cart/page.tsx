"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/price";
import { site } from "@/lib/site";

export default function CartPage() {
  const { items, subtotal, setQuantity, removeItem } = useCart();
  const shipping =
    items.length === 0 || subtotal >= site.shipping.freeThreshold
      ? 0
      : site.shipping.fee;
  const total = subtotal + shipping;

  return (
    <div className="min-h-full">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <h1 className="font-serif text-[1.8rem] tracking-[0.04em] text-foreground">
          cart
        </h1>

        {items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-[0.8rem] text-[color:var(--muted)]">
              장바구니가 비어 있습니다.
            </p>
            <Link
              href="/work"
              className="mt-8 inline-block text-[0.78rem] tracking-[0.06em] text-foreground transition-opacity hover:opacity-55"
            >
              [ shop ]
            </Link>
          </div>
        ) : (
          <div className="mt-10 space-y-8">
            <ul className="divide-y divide-[color:var(--border)]">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-5">
                  <Link
                    href={`/work/${encodeURIComponent(item.detailSlug)}`}
                    className="relative h-20 w-20 shrink-0 overflow-hidden bg-neutral-50"
                  >
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/work/${encodeURIComponent(item.detailSlug)}`}
                      className="text-[0.85rem] text-foreground"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-1 text-[0.75rem] text-[color:var(--muted)]">
                      {formatPrice(item.price)}
                    </p>
                    <div className="mt-3 flex items-center gap-3 text-[0.75rem]">
                      <button
                        type="button"
                        onClick={() => setQuantity(item.id, item.quantity - 1)}
                        className="h-7 w-7 border border-[color:var(--border)]"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(item.id, item.quantity + 1)}
                        className="h-7 w-7 border border-[color:var(--border)]"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="ml-2 text-[color:var(--faint)] hover:text-foreground"
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-2 border-t border-[color:var(--border)] pt-5 text-[0.78rem] text-[color:var(--muted)]">
              <div className="flex justify-between">
                <span>상품 금액</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>배송비</span>
                <span>{shipping === 0 ? "무료" : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-foreground">
                <span>합계</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="inline-block bg-foreground px-5 py-2.5 text-[0.78rem] tracking-[0.04em] text-white"
            >
              주문하기
            </Link>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
