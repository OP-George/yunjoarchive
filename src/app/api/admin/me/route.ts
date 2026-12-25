import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";

export async function GET() {
  const admin = await isAdminRequest();
  if (!admin) {
    return NextResponse.json({ error: "관리자 로그인이 필요합니다." }, { status: 401 });
  }
  return NextResponse.json({ admin: true });
}
