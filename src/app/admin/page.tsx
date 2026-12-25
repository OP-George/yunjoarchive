import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { requireAdminPage } from "@/lib/admin-guard";
import { getCatalog } from "@/lib/catalog";
import { listAllOrders, listUsers } from "@/lib/store";

export default async function AdminHomePage() {
  await requireAdminPage();
  const [products, users, orders] = await Promise.all([
    getCatalog(),
    listUsers(),
    listAllOrders(),
  ]);
  const pending = orders.filter((order) => order.status === "pending_payment").length;

  return (
    <AdminShell>
      <div className="grid gap-4 sm:grid-cols-3">
        <Link href="/admin/products" className="border border-[color:var(--border)] p-5">
          <p className="text-[0.72rem] text-[color:var(--muted)]">상품</p>
          <p className="mt-2 text-[1.4rem]">{products.length}</p>
        </Link>
        <Link href="/admin/customers" className="border border-[color:var(--border)] p-5">
          <p className="text-[0.72rem] text-[color:var(--muted)]">회원</p>
          <p className="mt-2 text-[1.4rem]">{users.length}</p>
        </Link>
        <Link href="/admin/orders" className="border border-[color:var(--border)] p-5">
          <p className="text-[0.72rem] text-[color:var(--muted)]">주문 / 결제 대기</p>
          <p className="mt-2 text-[1.4rem]">
            {orders.length} / {pending}
          </p>
        </Link>
      </div>
    </AdminShell>
  );
}
