"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/price";
import { site } from "@/lib/site";
import { ORDER_STORAGE_KEY, type CheckoutInfo } from "@/lib/order";

const emptyCustomer: CheckoutInfo = {
  name: "",
  phone: "",
  email: "",
  postalCode: "",
  address: "",
  addressDetail: "",
  memo: "",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal } = useCart();
  const [customer, setCustomer] = useState<CheckoutInfo>(emptyCustomer);
  const [agree, setAgree] = useState(false);

  const shipping = useMemo(
    () =>
      items.length === 0 || subtotal >= site.shipping.freeThreshold
        ? 0
        : site.shipping.fee,
    [items.length, subtotal]
  );
  const total = subtotal + shipping;

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!agree || items.length === 0) return;
    sessionStorage.setItem(
      ORDER_STORAGE_KEY,
      JSON.stringify({ items, customer, subtotal, shipping, total })
    );
    router.push("/checkout/pay");
  };

  return (
    <div className="min-h-full">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <h1 className="font-serif text-[1.8rem] tracking-[0.04em] text-foreground">
          order
        </h1>

        {items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-[0.8rem] text-[color:var(--muted)]">
              주문할 상품이 없습니다.
            </p>
            <Link href="/work" className="mt-8 inline-block text-[0.78rem]">
              [ shop ]
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-10 space-y-8">
            <ul className="space-y-2 text-[0.78rem] text-[color:var(--muted)]">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between gap-4">
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="grid gap-4">
              {(
                [
                  ["name", "받는 분", "text"],
                  ["phone", "연락처", "tel"],
                  ["email", "이메일", "email"],
                  ["postalCode", "우편번호", "text"],
                  ["address", "주소", "text"],
                  ["addressDetail", "상세 주소", "text"],
                  ["memo", "배송 메모", "text"],
                ] as const
              ).map(([key, label, type]) => (
                <label key={key} className="block text-[0.75rem] text-[color:var(--muted)]">
                  {label}
                  <input
                    required={key !== "memo"}
                    type={type}
                    value={customer[key]}
                    onChange={(event) =>
                      setCustomer((current) => ({
                        ...current,
                        [key]: event.target.value,
                      }))
                    }
                    className="mt-1 w-full border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.82rem] text-foreground outline-none"
                  />
                </label>
              ))}
            </div>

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
                <span>결제 금액</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <label className="flex items-start gap-2 text-[0.72rem] leading-[1.7] text-[color:var(--muted)]">
              <input
                type="checkbox"
                checked={agree}
                onChange={(event) => setAgree(event.target.checked)}
                className="mt-1"
              />
              <span>
                <Link href="/terms" className="underline underline-offset-2">
                  이용약관
                </Link>
                ,{" "}
                <Link href="/privacy" className="underline underline-offset-2">
                  개인정보처리방침
                </Link>
                ,{" "}
                <Link href="/shipping" className="underline underline-offset-2">
                  배송·교환·환불 안내
                </Link>
                를 확인했으며 주문에 동의합니다.
              </span>
            </label>

            <button
              type="submit"
              disabled={!agree}
              className="bg-foreground px-5 py-2.5 text-[0.78rem] tracking-[0.04em] text-white disabled:opacity-40"
            >
              결제하기
            </button>
          </form>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
