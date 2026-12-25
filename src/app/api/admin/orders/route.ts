import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { listAllOrders } from "@/lib/store";

export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "관리자 로그인이 필요합니다." }, { status: 401 });
  }
  const orders = await listAllOrders();
  return NextResponse.json({ orders });
}
