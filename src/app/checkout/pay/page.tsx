"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { formatPrice } from "@/lib/price";
import { ORDER_STORAGE_KEY, type PendingOrder } from "@/lib/order";

export default function CheckoutPayPage() {
  const [order, setOrder] = useState<PendingOrder | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(ORDER_STORAGE_KEY);
      setOrder(raw ? (JSON.parse(raw) as PendingOrder) : null);
    } catch {
      setOrder(null);
    }
  }, []);

  return (
    <div className="min-h-full">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <h1 className="font-serif text-[1.8rem] tracking-[0.04em] text-foreground">
          payment
        </h1>

        {!order ? (
          <div className="py-16 text-center">
            <p className="text-[0.8rem] text-[color:var(--muted)]">
              결제할 주문이 없습니다.
            </p>
            <Link href="/cart" className="mt-8 inline-block text-[0.78rem]">
              [ cart ]
            </Link>
          </div>
        ) : (
          <div className="mt-10 space-y-6 text-[0.8rem] text-[color:var(--muted)]">
            {order.id ? <p className="text-foreground">{order.id}</p> : null}
            <p>
              {order.customer.name} · {order.customer.phone}
            </p>
            <p>
              {order.customer.address} {order.customer.addressDetail}
            </p>
            <ul className="space-y-2">
              {order.items.map((item) => (
                <li key={item.id} className="flex justify-between gap-4">
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-2 border-t border-[color:var(--border)] pt-5">
              <div className="flex justify-between">
                <span>상품 금액</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>배송비</span>
                <span>
                  {order.shipping === 0 ? "무료" : formatPrice(order.shipping)}
                </span>
              </div>
              <div className="flex justify-between text-foreground">
                <span>결제 금액</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
            <p className="text-[0.75rem] leading-[1.8]">
              결제 수단은 신용카드입니다. 표시된 결제 금액은 상품 금액과 배송비를
              합한 금액과 같습니다.
            </p>
            <button
              type="button"
              className="bg-foreground px-5 py-2.5 text-[0.78rem] tracking-[0.04em] text-white"
            >
              신용카드 결제
            </button>
            <p className="text-[0.72rem] leading-[1.8] text-[color:var(--faint)]">
              전자결제 심사 승인 후 이 버튼에서 카드 결제창이 열립니다. 지금은
              주문 내용과 결제 금액을 확인하는 단계입니다.
            </p>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
