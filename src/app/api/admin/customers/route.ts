import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { listAllOrders, listUsers } from "@/lib/store";

export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "관리자 로그인이 필요합니다." }, { status: 401 });
  }

  const [users, orders] = await Promise.all([listUsers(), listAllOrders()]);
  const customers = users.map((user) => {
    const userOrders = orders.filter((order) => order.userId === user.id);
    return {
      ...user,
      orderCount: userOrders.length,
      lastOrderAt: userOrders[0]?.createdAt ?? null,
    };
  });

  const guests = orders
    .filter((order) => !order.userId)
    .reduce<
      {
        email: string;
        name: string;
        phone: string;
        orderCount: number;
        lastOrderAt: string;
      }[]
    >((list, order) => {
      const existing = list.find((item) => item.email === order.customer.email);
      if (existing) {
        existing.orderCount += 1;
        if (order.createdAt > existing.lastOrderAt) {
          existing.lastOrderAt = order.createdAt;
          existing.name = order.customer.name;
          existing.phone = order.customer.phone;
        }
        return list;
      }
      list.push({
        email: order.customer.email,
        name: order.customer.name,
        phone: order.customer.phone,
        orderCount: 1,
        lastOrderAt: order.createdAt,
      });
      return list;
    }, []);

  return NextResponse.json({ customers, guests });
}
