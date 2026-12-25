import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { requireAdminPage } from "@/lib/admin-guard";
import { formatPrice } from "@/lib/price";
import { listAllOrders } from "@/lib/store";

function statusLabel(status: string) {
  if (status === "paid") return "결제 완료";
  if (status === "cancelled") return "취소";
  return "결제 대기";
}

export default async function AdminOrdersPage() {
  await requireAdminPage();
  const orders = await listAllOrders();

  return (
    <AdminShell>
      <h2 className="text-[1.05rem]">주문 관리</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-[0.78rem]">
          <thead className="text-[color:var(--muted)]">
            <tr className="border-b border-[color:var(--border)]">
              <th className="py-2 font-normal">주문번호</th>
              <th className="py-2 font-normal">고객</th>
              <th className="py-2 font-normal">금액</th>
              <th className="py-2 font-normal">상태</th>
              <th className="py-2 font-normal">일시</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td className="py-4 text-[color:var(--muted)]" colSpan={5}>
                  아직 주문이 없습니다.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="border-b border-[color:var(--border)]">
                  <td className="py-3">
                    <Link href={`/admin/orders/${order.id}`} className="underline underline-offset-2">
                      {order.id}
                    </Link>
                  </td>
                  <td className="py-3">
                    {order.customer.name}
                    <span className="block text-[color:var(--muted)]">{order.customer.phone}</span>
                  </td>
                  <td className="py-3">{formatPrice(order.total)}</td>
                  <td className="py-3">{statusLabel(order.status)}</td>
                  <td className="py-3">{order.createdAt.slice(0, 16).replace("T", " ")}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
