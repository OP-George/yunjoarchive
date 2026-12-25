"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useAuth } from "@/components/auth-provider";
import { formatPrice } from "@/lib/price";
import { type OrderRecord } from "@/lib/order";

export default function AccountOrderPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user, ready } = useAuth();
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace(`/login?next=/account/orders/${params.id}`);
      return;
    }
    void fetch(`/api/orders/${params.id}`)
      .then(async (response) => {
        const data = (await response.json()) as {
          order?: OrderRecord;
          error?: string;
        };
        if (!response.ok) {
          setError(data.error ?? "주문을 불러오지 못했습니다.");
          return;
        }
        setOrder(data.order ?? null);
      })
      .catch(() => setError("주문을 불러오지 못했습니다."));
  }, [ready, user, router, params.id]);

  return (
    <div className="min-h-full">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <h1 className="font-serif text-[1.8rem] tracking-[0.04em] text-foreground">
          order
        </h1>

        {error ? (
          <p className="mt-10 text-[0.8rem] text-[color:var(--muted)]">{error}</p>
        ) : !order ? (
          <p className="mt-10 text-[0.8rem] text-[color:var(--muted)]">
            불러오는 중입니다.
          </p>
        ) : (
          <div className="mt-10 space-y-6 text-[0.8rem] text-[color:var(--muted)]">
            <p className="text-foreground">{order.id}</p>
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
            <Link href="/account" className="inline-block text-foreground">
              [ account ]
            </Link>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
