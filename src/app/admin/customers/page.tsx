import { AdminShell } from "@/components/admin-shell";
import { requireAdminPage } from "@/lib/admin-guard";
import { listAllOrders, listUsers } from "@/lib/store";

export default async function AdminCustomersPage() {
  await requireAdminPage();
  const [users, orders] = await Promise.all([listUsers(), listAllOrders()]);
  const guests = orders.filter((order) => !order.userId);

  return (
    <AdminShell>
      <div className="space-y-10">
        <section>
          <h2 className="text-[1.05rem]">회원</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[0.78rem]">
              <thead className="text-[color:var(--muted)]">
                <tr className="border-b border-[color:var(--border)]">
                  <th className="py-2 font-normal">이름</th>
                  <th className="py-2 font-normal">이메일</th>
                  <th className="py-2 font-normal">가입일</th>
                  <th className="py-2 font-normal">주문</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td className="py-4 text-[color:var(--muted)]" colSpan={4}>
                      아직 회원이 없습니다.
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id} className="border-b border-[color:var(--border)]">
                      <td className="py-3">{user.name}</td>
                      <td className="py-3">{user.email}</td>
                      <td className="py-3">{user.createdAt.slice(0, 10)}</td>
                      <td className="py-3">
                        {orders.filter((order) => order.userId === user.id).length}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-[1.05rem]">비회원 주문 고객</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[0.78rem]">
              <thead className="text-[color:var(--muted)]">
                <tr className="border-b border-[color:var(--border)]">
                  <th className="py-2 font-normal">이름</th>
                  <th className="py-2 font-normal">연락처</th>
                  <th className="py-2 font-normal">이메일</th>
                  <th className="py-2 font-normal">최근 주문</th>
                </tr>
              </thead>
              <tbody>
                {guests.length === 0 ? (
                  <tr>
                    <td className="py-4 text-[color:var(--muted)]" colSpan={4}>
                      비회원 주문이 없습니다.
                    </td>
                  </tr>
                ) : (
                  guests.map((order) => (
                    <tr key={order.id} className="border-b border-[color:var(--border)]">
                      <td className="py-3">{order.customer.name}</td>
                      <td className="py-3">{order.customer.phone}</td>
                      <td className="py-3">{order.customer.email}</td>
                      <td className="py-3">{order.id}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
