import { NextResponse } from "next/server";
import {
  adminCredentialsConfigured,
  setAdminCookie,
  verifyAdminLogin,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    if (!adminCredentialsConfigured()) {
      return NextResponse.json(
        { error: "관리자 계정이 설정되지 않았습니다." },
        { status: 500 }
      );
    }

    const body = (await request.json()) as { email?: string; password?: string };
    const email = body.email ?? "";
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "이메일과 비밀번호를 입력해 주세요." },
        { status: 400 }
      );
    }

    if (!verifyAdminLogin(email, password)) {
      return NextResponse.json(
        { error: "이메일 또는 비밀번호가 올바르지 않습니다." },
        { status: 401 }
      );
    }

    await setAdminCookie();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "로그인을 처리하지 못했습니다." },
      { status: 500 }
    );
  }
}
