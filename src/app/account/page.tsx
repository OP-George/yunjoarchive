"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useAuth } from "@/components/auth-provider";
import { formatPrice } from "@/lib/price";
import { type OrderRecord } from "@/lib/order";

function statusLabel(status: OrderRecord["status"]) {
  if (status === "paid") return "결제 완료";
  if (status === "cancelled") return "취소";
  return "결제 대기";
}

export default function AccountPage() {
  const router = useRouter();
  const { user, ready, logout } = useAuth();
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace("/login?next=/account");
      return;
    }
    void fetch("/api/orders")
      .then(async (response) => {
        const data = (await response.json()) as {
          orders?: OrderRecord[];
          error?: string;
        };
        if (!response.ok) {
          setError(data.error ?? "주문 내역을 불러오지 못했습니다.");
          return;
        }
        setOrders(data.orders ?? []);
      })
      .catch(() => setError("주문 내역을 불러오지 못했습니다."));
  }, [ready, user, router]);

  return (
    <div className="min-h-full">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <h1 className="font-serif text-[1.8rem] tracking-[0.04em] text-foreground">
          account
        </h1>

        {!ready || !user ? (
          <p className="mt-10 text-[0.8rem] text-[color:var(--muted)]">
            불러오는 중입니다.
          </p>
        ) : (
          <div className="mt-10 space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="text-[0.8rem] text-[color:var(--muted)]">
                <p className="text-foreground">{user.name}</p>
                <p className="mt-1">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await logout();
                  router.push("/");
                }}
                className="text-[0.75rem] text-[color:var(--muted)] hover:text-foreground"
              >
                로그아웃
              </button>
            </div>

            <section>
              <h2 className="text-[0.82rem] tracking-[0.04em] text-foreground">
                주문 내역
              </h2>
              {error ? (
                <p className="mt-4 text-[0.75rem] text-[color:var(--muted)]">
                  {error}
                </p>
              ) : orders.length === 0 ? (
                <p className="mt-4 text-[0.75rem] text-[color:var(--muted)]">
                  아직 주문 내역이 없습니다.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-[color:var(--border)]">
                  {orders.map((order) => (
                    <li key={order.id} className="py-4">
                      <Link
                        href={`/account/orders/${order.id}`}
                        className="flex flex-wrap items-baseline justify-between gap-3 text-[0.78rem]"
                      >
                        <span className="text-foreground">{order.id}</span>
                        <span className="text-[color:var(--muted)]">
                          {statusLabel(order.status)} · {formatPrice(order.total)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
