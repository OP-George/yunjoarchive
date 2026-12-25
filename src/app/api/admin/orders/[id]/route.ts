import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { type OrderStatus } from "@/lib/order";
import { findOrderById, updateOrderStatus } from "@/lib/store";

const STATUSES: OrderStatus[] = ["pending_payment", "paid", "cancelled"];

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "관리자 로그인이 필요합니다." }, { status: 401 });
  }
  const { id } = await params;
  const order = await findOrderById(id);
  if (!order) {
    return NextResponse.json({ error: "주문을 찾을 수 없습니다." }, { status: 404 });
  }
  return NextResponse.json({ order });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "관리자 로그인이 필요합니다." }, { status: 401 });
  }

  const { id } = await params;
  const body = (await request.json()) as { status?: OrderStatus };
  if (!body.status || !STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "주문 상태를 확인해 주세요." }, { status: 400 });
  }

  const order = await updateOrderStatus(id, body.status);
  if (!order) {
    return NextResponse.json({ error: "주문을 찾을 수 없습니다." }, { status: 404 });
  }
  return NextResponse.json({ order });
}
