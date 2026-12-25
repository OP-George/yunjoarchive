import { notFound } from "next/navigation";
import { AdminOrderStatus } from "@/components/admin-order-status";
import { AdminShell } from "@/components/admin-shell";
import { requireAdminPage } from "@/lib/admin-guard";
import { formatPrice } from "@/lib/price";
import { findOrderById } from "@/lib/store";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminPage();
  const { id } = await params;
  const order = await findOrderById(id);
  if (!order) notFound();

  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <p className="text-[0.72rem] text-[color:var(--muted)]">주문번호</p>
          <h2 className="mt-1 text-[1.15rem]">{order.id}</h2>
        </div>
        <AdminOrderStatus order={order} />
        <section className="space-y-2 text-[0.8rem]">
          <h3 className="text-[0.9rem]">고객 정보</h3>
          <p>{order.customer.name}</p>
          <p>{order.customer.phone}</p>
          <p>{order.customer.email}</p>
          <p>
            {order.customer.postalCode} {order.customer.address} {order.customer.addressDetail}
          </p>
          {order.customer.memo ? <p>메모: {order.customer.memo}</p> : null}
          <p>{order.userId ? "회원 주문" : "비회원 주문"}</p>
        </section>
        <section className="space-y-3 text-[0.8rem]">
          <h3 className="text-[0.9rem]">주문 상품</h3>
          {order.items.map((item) => (
            <p key={`${item.id}-${item.title}`}>
              {item.title} × {item.quantity} · {formatPrice(item.price * item.quantity)}
            </p>
          ))}
          <p>상품 합계 {formatPrice(order.subtotal)}</p>
          <p>배송비 {formatPrice(order.shipping)}</p>
          <p>총액 {formatPrice(order.total)}</p>
        </section>
      </div>
    </AdminShell>
  );
}
